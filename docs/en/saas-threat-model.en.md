# Threat Modeling a Hosted AGPL Service

> Chinese original: [../saas-threat-model.md](../saas-threat-model.md).

Turning an AGPL project into a SaaS exposes three faces: **the license face** (the source-offer duty), **the technical face** (multi-tenant isolation) and **the data face** (personal data processing). They fail differently and are controlled differently; one risk register will miss items.

What follows drops into an architecture review: draw the trust boundaries, map STRIDE onto this scenario, list threats and controls per face, and finish with one executable monitoring idea. Readers: architects, SREs and security leads owning the hosted offering.

A threat model is not a one-off: every new subprocessor, log pipeline or object store means revisiting this table.

## Why model this separately

A generic web application threat model misses three AGPL-specific risks.

First, **a license obligation is an availability goal.** Most compliance items are done once; the source offer is continuous: while the service runs, the offer channel must be reachable and versions must match. Traditional models have no slot for a standing obligation, yet that is what an incident magnifies.

Second, **multi-tenancy multiplies the blast radius.** In a single-tenant deployment an authorization bug affects one customer; one missing `WHERE tenant_id` in a shared schema affects all of them, and is usually discovered when a customer complains.

Third, **maintainers and operators are usually different people.** Whether your instance is patched and whether you published matching source are two timelines, and one often finishes while the other stalls.

## Trust boundaries and data flow

Every arrow is a trust boundary; each is annotated with what crosses it and who can see it.

```text
[browser]
   │ credentials (cookie/JWT), form content, IP, UA
   ▼
[CDN / WAF]           sees: full request, IP, UA, path; plaintext after TLS termination
   │ request + client IP (X-Forwarded-For)
   ▼
[app / API]           sees: session, business data, tenant id; writes logs
   │ SQL (personal data), object keys
   ▼
[database]            sees: all structured personal data at rest
   │ logical backups / snapshots / read replicas
   ▼
[backup store]        sees: historical full data; rarely accessed, weakest monitoring
```

Three bypasses get overlooked:

- **Log pipeline**: app → aggregator → support search UI. The data face breaks here most often: "to debug" needs no ticket.
- **Analytics copy**: database → warehouse or BI. No retention period, not in the deletion path.
- **Source publishing channel**: CI → tarball → public page. No customer data, but the license obligation, and the only delivery point for the license face.

A boundary is real if data changes shape crossing it (redaction, aggregation, dropped fields) and if you can say who sees it afterwards. Doing only the first moves data elsewhere unclothed.

## STRIDE mapping

| Category | Threat here | How you would find it |
|---|---|---|
| Spoofing | Tenant A impersonates B with a guessed object key or a shared cookie domain | Authorization tests, session-to-tenant binding checks |
| Tampering | Image tag overwritten, artifact replaced; production runs an unaudited build | Digest pinning plus verification at deploy |
| Repudiation | Ops export data with no audit trail; nobody can prove who did what | Audit-log coverage review |
| Information disclosure | Cache key without tenant, enumerable object paths, unencrypted backups | Cache-key review, storage listing tests |
| Denial of service | Source page knocked out, so §13 cannot be met during an incident | External synthetic monitoring |
| Elevation of privilege | Support staff keep production read access after a temporary escalation | Periodic access review, expiring credentials |

STRIDE supplies categories only. The value is that every row names a detection method; a threat without one was never modelled.

## License-face threats

This is what separates a hosted AGPL service from ordinary SaaS: the source offer is not a one-time delivery but a standing commitment.

| Threat | Detection | Mitigation |
|---|---|---|
| Source page unavailable | External synthetic check every 5 minutes; assert 200 plus the current version and a download link | Static hosting on object storage plus CDN, decoupled from the app; keep a mirror |
| Only a minified bundle published | Sample-download the source package; check for build scripts, lockfiles and readable source, not just a bundle | Generate the package with `git archive` from a clean repo; verify reproducibility |
| Version mismatch | Read the running version or commit (say `/version`) and compare with the tag on the source page | Write the commit SHA into both the image tag and the source page; alert on mismatch |
| Customer data inside the source | Scan the package for secrets and personal data; diff against upstream | Package only from a clean repo; builds never read production data; scan as a release gate |

### Why a minified bundle is a breach

"Corresponding source" means the form preferred for modifying and regenerating the program, including build scripts and installation materials. A minified bundle, or a tarball without build configuration, cannot be rebuilt by users — the same as not providing it. That is not a formatting preference; it decides whether the obligation was met. See [source release hardening](source-release-hardening.en.md).

### Version drift is the commonest failure

Hosted services deploy continuously while the source page is often updated only for major versions: production runs `v2.7.3-hotfix`, the page advertises `v2.6.0`, and nobody notices by hand. Expose the commit SHA as read-only runtime metadata and compare it for equality with the page.

### Embedded customer data is a second incident

Package from a production branch and test exports, `.env` files or customer domain configuration ride along: the package satisfies the license and violates the data rules at once. Scan before release, covering customer domains and internal hostnames, not just generic secret patterns.

## Technical and data faces

**Tenant isolation failure.** The classic is a missing tenant filter on a shared schema. Defend structurally with row-level security or a schema per tenant, the application role unable to bypass RLS. Detect with cross-tenant tests in CI, not code review.

**Cache leaking across tenants.** Keys must include the tenant and the authorization context. Keying by URL or object ID alone leaks intermittently and is hard to reproduce; by the time it shows, it is a cross-customer breach.

**Enumerable object paths.** Sequential IDs or predictable prefixes let attackers walk the bucket. Use random unguessable keys, short-lived signed URLs, bucket listing disabled, and downloads authorized in the application layer.

**Logs visible beyond their scope.** Once centralised, one support agent can search every tenant's requests. Redact before ingest, index per tenant with access control, audit the queries.

Three recurring data-face failures:

- **Unencrypted backups.** Copies land on cheaper storage where encryption and access control degrade. Require encryption at rest, separate keys, approval to restore.
- **Analytics copies with no retention.** The copy exported for reporting has no lifecycle policy, and nobody remembers it when a deletion request arrives. Register copies; put them in the deletion path.
- **Support staff querying production.** No ticket, no redaction, no session record. Require temporary credentials, time limits, audit trails, and prefer redacted views. See [audit rights and privacy](audit-vs-privacy.en.md).

## Control points

| # | Threat | Impact | Control | Residual risk |
|---|---|---|---|---|
| 1 | Source page unreachable | §13 unmet; customers and downstream cannot obtain source | Separate static hosting, 5-minute synthetic checks, mirror | Prolonged regional network failure |
| 2 | Source version drift | Published source does not match what runs | Pipeline writes the commit SHA; automatic comparison | Hotfixes bypassing the pipeline |
| 3 | Customer data in the source | Breach plus second incident | Clean-repo packaging, pre-release scan gate | Custom formats the scanner misses |
| 4 | Cross-tenant read | Bulk customer data exposure | RLS, per-request tenant context, CI abuse cases | New tables without RLS |
| 5 | Cache crossing tenants | Intermittent cross-customer exposure | Tenant and authorization in the cache key | Third-party cache defaults |
| 6 | Object path enumeration | Unauthorized bulk download | Random keys, short-lived signed URLs, no listing | Keys leaked in logs |
| 7 | Log search overreach | Staff viewing personal data in bulk | Redaction at ingest, per-tenant indexes, query audit | Temporary exceptions during debugging |
| 8 | Unencrypted backup | Media loss becomes full disclosure | Encryption at rest, separate KMS key, restore approval | Legacy unencrypted snapshots |
| 9 | Runaway analytics copies | Deletion requests do not reach them | Copy registry, lifecycle policy, deletion linkage | Hand-exported spreadsheets |
| 10 | Support querying production | Insider misuse, no audit | Temporary credentials, time limits, session logs, redacted views | Exceptions during outages |
| 11 | Image tag overwritten | Unaudited build in production | Digest-pinned deploys, signature verification | Manual rollback bypassing checks |
| 12 | Unrevoked escalation | Long-lived excess privilege | Auto-expiring temporary rights, quarterly review | Approver oversight |

## Wiring §13 to availability

If the source offer is continuous it deserves an SLO and alerts, not a static page.

Minimal monitoring: an external probe requests the source page every five minutes, checks the status code and that the declared version matches the running one, then samples a download for reachability and checksum.

```bash
#!/usr/bin/env bash
# Source-offer health: page reachable, version matches, download works
set -euo pipefail
BASE="https://example.com/source"
RUNNING="$(cat /etc/app/VERSION)"          # read-only, written by the deploy pipeline
curl -fsS --max-time 10 "$BASE/" | grep -q "v${RUNNING}" \
  || { echo "CRIT: source page does not declare ${RUNNING}"; exit 2; }
TARBALL="$(curl -fsS --max-time 10 "$BASE/" | grep -oE 'href="[^"]+\.tar\.gz"' | head -1 | cut -d'"' -f2)"
curl -fsS --max-time 30 -o /tmp/src.tgz "${BASE}/${TARBALL}"
sha256sum /tmp/src.tgz
```

Alert grading: an unreachable page is Sev-2 (a clear duty, but a short outage is not automatically a breach); a version mismatch is Sev-1, because a published statement diverging from reality gets harder to explain the longer it lasts. See [incident notification](incident-notification.en.md).

## Checklist

- [ ] License, technical and data faces each have their own risk entries, not one merged table
- [ ] The boundary diagram covers log pipelines, analytics copies, source publishing
- [ ] Every STRIDE row points at a concrete detection method
- [ ] The source page has synthetic monitoring checking version consistency, not just 200
- [ ] Source packages come from a clean repo, include build scripts and lockfiles, reproducible
- [ ] Pre-release scans cover secrets and customer identifiers as a pipeline gate
- [ ] Tenant isolation has a structural defence (RLS or separate schemas) and CI abuse cases
- [ ] Cache keys include tenant and authorization; storage forbids listing, uses short-lived signed URLs
- [ ] Logs are redacted before ingest; staff search is access-controlled and audited
- [ ] Backups encrypted with separate keys and restore approval; analytics copies registered, in the deletion path
- [ ] Every control row has a residual risk with a named owner

Run the output with the [security and privacy launch checklist](security-privacy-checklist.en.md); supply-chain threats: [supply chain security](supply-chain-security.en.md).
