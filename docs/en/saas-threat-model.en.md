# Threat Modeling a Hosted AGPL Service

> Chinese original: [../saas-threat-model.md](../saas-threat-model.md).

Turning an AGPL project into a SaaS exposes three faces: **the license face** (the source-offer duty), **the technical face** (multi-tenant isolation) and **the data face** (personal data processing). They fail differently and are controlled differently; a single risk register will omit items.

The material below is intended for insertion into an architecture review: trust boundaries are drawn, STRIDE is mapped onto this scenario, threats and controls are listed per face, and one executable monitoring measure is given at the end. The intended readers are architects, SREs and security leads responsible for the hosted offering.

A threat model is not a one-off exercise: every new subprocessor, log pipeline or object store requires this table to be revisited.

## Rationale for Separate Modelling

A generic web application threat model misses three AGPL-specific risks.

First, **a license obligation is an availability goal.** Most compliance items are performed once; the source offer is continuous: while the service runs, the offer channel must remain reachable and the versions must match. Traditional models provide no slot for a standing obligation, yet a standing obligation is what an incident magnifies.

Second, **multi-tenancy multiplies the blast radius.** In a single-tenant deployment an authorization defect affects one customer; a single missing `WHERE tenant_id` in a shared schema affects all of them, and is usually discovered when a customer complains.

Third, **maintainers and operators are usually different parties.** Whether a given instance is patched and whether matching source has been published are two separate timelines, and one often completes while the other stalls.

## Trust Boundaries and Data Flow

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

Three bypasses are commonly overlooked:

- **Log pipeline**: app → aggregator → support search UI. The data face fails here most often: "to debug" requires no ticket.
- **Analytics copy**: database → warehouse or BI. No retention period, not in the deletion path.
- **Source publishing channel**: CI → tarball → public page. No customer data, but the license obligation, and the only delivery point for the license face.

A boundary is genuine if data changes shape in crossing it (redaction, aggregation, dropped fields) and if it can be stated who sees the data afterwards. Meeting only the first condition relocates data without protection.

## STRIDE Mapping

| Category | Threat here | Detection method |
|---|---|---|
| Spoofing | Tenant A impersonates B with a guessed object key or a shared cookie domain | Authorization tests, session-to-tenant binding checks |
| Tampering | Image tag overwritten, artifact replaced; production runs an unaudited build | Digest pinning plus verification at deploy |
| Repudiation | Operations export data with no audit trail; no proof of who did what | Audit-log coverage review |
| Information disclosure | Cache key without tenant, enumerable object paths, unencrypted backups | Cache-key review, storage listing tests |
| Denial of service | Source page made unavailable, so §13 cannot be met during an incident | External synthetic monitoring |
| Elevation of privilege | Support staff keep production read access after a temporary escalation | Periodic access review, expiring credentials |

STRIDE supplies categories only. Its value lies in the fact that every row names a detection method; a threat without one has not been modelled.

## License-Face Threats

This is what distinguishes a hosted AGPL service from ordinary SaaS: the source offer is not a one-time delivery but a standing commitment.

| Threat | Detection | Mitigation |
|---|---|---|
| Source page unavailable | External synthetic check every 5 minutes; assert 200 plus the current version and a download link | Static hosting on object storage plus CDN, decoupled from the application; maintain a mirror |
| Only a minified bundle published | Sample-download the source package; check for build scripts, lockfiles and readable source, not only a bundle | Generate the package with `git archive` from a clean repository; verify reproducibility |
| Version mismatch | Read the running version or commit (for example `/version`) and compare it with the tag on the source page | Write the commit SHA into both the image tag and the source page; alert on mismatch |
| Customer data inside the source | Scan the package for secrets and personal data; diff against upstream | Package only from a clean repository; builds never read production data; scan as a release gate |

### The Minified Bundle as a Breach

"Corresponding source" means the form preferred for modifying and regenerating the program, including build scripts and installation materials. A minified bundle, or a tarball without build configuration, cannot be rebuilt by users and is therefore equivalent to not providing it. This is not a formatting preference; it determines whether the obligation has been met. See [source release hardening](source-release-hardening.en.md).

### Version Drift as the Commonest Failure

Hosted services deploy continuously, while the source page is often updated only for major versions: production runs `v2.7.3-hotfix`, the page advertises `v2.6.0`, and manual inspection does not detect the difference. The commit SHA is exposed as read-only runtime metadata and compared for equality with the page.

### Embedded Customer Data as a Second Incident

Where packaging is performed from a production branch, test exports, `.env` files or customer domain configuration are carried along: the package satisfies the license and violates the data rules simultaneously. Scanning precedes release and covers customer domains and internal hostnames, not merely generic secret patterns.

## Technical and Data Faces

**Tenant isolation failure.** The classic case is a missing tenant filter on a shared schema. The structural defence is row-level security or a schema per tenant, with the application role unable to bypass RLS. Detection relies on cross-tenant tests in CI, not code review.

**Cache leaking across tenants.** Keys must include the tenant and the authorization context. Keying by URL or object ID alone leaks intermittently and is difficult to reproduce; by the time the leak becomes visible, it is a cross-customer breach.

**Enumerable object paths.** Sequential IDs or predictable prefixes allow attackers to walk the bucket. The controls are random unguessable keys, short-lived signed URLs, disabled bucket listing, and download authorization in the application layer.

**Logs visible beyond their scope.** Once logs are centralised, a single support agent can search every tenant's requests. Redaction precedes ingest, indexing is per tenant with access control, and queries are audited.

Three data-face failures recur:

- **Unencrypted backups.** Copies are placed on cheaper storage where encryption and access control degrade. Encryption at rest, separate keys and approval to restore are required.
- **Analytics copies with no retention.** The copy exported for reporting has no lifecycle policy and is not recalled when a deletion request arrives. Copies are registered and included in the deletion path.
- **Support staff querying production.** No ticket, no redaction, no session record. Temporary credentials, time limits and audit trails are required, and redacted views are preferred. See [audit rights and privacy](audit-vs-privacy.en.md).

## Control Points

| # | Threat | Impact | Control | Residual risk |
|---|---|---|---|---|
| 1 | Source page unreachable | §13 unmet; customers and downstream cannot obtain source | Separate static hosting, 5-minute synthetic checks, mirror | Prolonged regional network failure |
| 2 | Source version drift | Published source does not match what is running | Pipeline writes the commit SHA; automatic comparison | Hotfixes bypassing the pipeline |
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

## Linking §13 to Availability

Because the source offer is continuous, it warrants an SLO and alerts rather than a static page.

Minimal monitoring consists of an external probe that requests the source page every five minutes, checks the status code and that the declared version matches the running version, then samples a download for reachability and checksum.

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

Alert grading: an unreachable page is Sev-2 (a clear duty, although a short outage is not automatically a breach); a version mismatch is Sev-1, because a published statement that diverges from reality becomes harder to explain the longer it persists. See [incident notification](incident-notification.en.md).

## Checklist

- [ ] License, technical and data faces each have their own risk entries, not one merged table
- [ ] The boundary diagram covers log pipelines, analytics copies, source publishing
- [ ] Every STRIDE row points at a concrete detection method
- [ ] The source page has synthetic monitoring that checks version consistency, not only a 200 response
- [ ] Source packages come from a clean repository, include build scripts and lockfiles, and are reproducible
- [ ] Pre-release scans cover secrets and customer identifiers as a pipeline gate
- [ ] Tenant isolation has a structural defence (RLS or separate schemas) and CI abuse cases
- [ ] Cache keys include tenant and authorization; storage forbids listing and uses short-lived signed URLs
- [ ] Logs are redacted before ingest; staff search is access-controlled and audited
- [ ] Backups encrypted with separate keys and restore approval; analytics copies registered and included in the deletion path
- [ ] Every control row has a residual risk with a named owner

The output is applied together with the [security and privacy launch checklist](security-privacy-checklist.en.md); supply-chain threats are covered in [supply chain security](supply-chain-security.en.md).
