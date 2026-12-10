# Security and Privacy Launch Checklist

> Chinese original: [../security-privacy-checklist.md](../security-privacy-checklist.md).

This checklist addresses two questions: whether the product is secure, and whether personal data is handled lawfully. It is organised by delivery phase, from kickoff to decommissioning, and every line is marked `[MUST]` or `[SHOULD]` so that it can be transferred directly into a ticket or a release gate.

It is a distinct exercise from the [open-source audit checklist](audit-checklist.en.md), which covers license obligations: source offers, SBOMs, third-party notices, and distribution model. This page covers security and data. Both must pass, and neither substitutes for the other: a project may be license-clean and still write customer data into logs, or be hardened and still breach the AGPL. The framing is set out in [security and privacy overview](security-privacy-overview.en.md).

The intended readers are maintainers, delivery engineers, operations staff, and counsel. A release should not ship with an open `[MUST]`. A `[SHOULD]` may ship with a recorded risk acceptance that names the person accepting the risk.

## Design and kickoff

The characteristic gap at this stage is the absence of a map showing where data originates and where it goes, which leaves minimisation, retention, and deletion without an object to attach to.

- [ ] Data flow diagram drawn, with personal data and its viewers marked at every boundary ([MUST])
- [ ] Personal data categories listed with a purpose for each; fields without a purpose deleted ([MUST])
- [ ] Own role determined — controller, processor, or joint controller — and the reasoning recorded ([MUST])
- [ ] Cases needing a DPA identified, and the customer contract template carries the matching annex ([MUST])
- [ ] Deployment model fixed (self-hosted, hosted SaaS, embedded distribution), with license duties derived from it ([MUST])
- [ ] Cross-border transfers identified, with a transfer mechanism and storage region chosen ([MUST])
- [ ] Personal information protection impact assessment scheduled where sensitive data or automated decisions are involved ([MUST])
- [ ] Retention periods and deletion triggers written into the design document, not deferred to operations ([MUST])
- [ ] Logging and telemetry strategy planned, with fields that must never be persisted listed ([MUST])
- [ ] Sub-processors (cloud, email, monitoring, support) listed and reviewed ([MUST])
- [ ] Legal reviews privacy wording during design rather than after build ([SHOULD])
- [ ] Threat model run once, producing a risk table across licensing, technical, and data concerns ([SHOULD])

## Development

The two most frequent omissions at this stage are personal data written into debug logs, and broad permissions introduced as "temporary" that remain in the code indefinitely.

- [ ] Deny-by-default authorisation: new endpoints carry no permission until one is granted explicitly ([MUST])
- [ ] Every query in a multi-tenant system carries tenant context; a structural control (RLS or a separate schema) is enabled ([MUST])
- [ ] Cache keys include tenant and authorisation dimensions ([MUST])
- [ ] Logs and error messages contain no credentials, tokens, or full personal data fields ([MUST])
- [ ] Secrets and credentials come from a secret manager or environment injection, never the repository ([MUST])
- [ ] Dependencies pinned and scanned for vulnerabilities in CI, with a decision recorded for each high finding ([MUST])
- [ ] Public endpoints have rate limits and input validation ([MUST])
- [ ] Data subject requests (access, rectification, erasure, export) have an implementation path, not merely a documentation promise ([MUST])
- [ ] Encryption: TLS in transit, sensitive fields encrypted at rest, keys rotatable ([MUST])
- [ ] Audit logging covers administrative actions and data exports ([MUST])
- [ ] Authorisation-bypass test cases run in CI ([SHOULD])
- [ ] The code review template includes security checks ([SHOULD])

```bash
# Pre-commit self-check: personal data or credentials in log statements
grep -rnE '(log|logger)\.(info|debug|warn|error)\(.*(email|phone|token|password|id_card)' \
  --include='*.ts' --include='*.go' --include='*.py' . || echo "no obvious hits"
```

## Before release

The gaps at this stage are verification that a feature works without verification that its data is removed once the feature is disabled, and a source offer page that has drifted from the released version.

- [ ] Privacy notice matches actual processing line by line (categories, purposes, retention, recipients) ([MUST])
- [ ] Deletion and export flows rehearsed end to end once, including backups and analytics replicas ([MUST])
- [ ] Release artefacts contain no test data, sample exports, `.env` files, or internal hostnames ([MUST])
- [ ] Source bundle built from a clean repository, with build scripts and lock files, matching the running version ([MUST])
- [ ] SBOM generated, archived, and matched to this release's artefacts ([MUST])
- [ ] Security baseline applied: containers run non-root, read-only filesystem, minimum ports ([MUST])
- [ ] Backups encrypted, with keys held separately from the data store ([MUST])
- [ ] Status page and security contact channel reachable ([MUST])
- [ ] Incident response contacts and escalation paths confirmed by name ([MUST])
- [ ] Sign-off recorded for the launch review, and every open item has a named risk acceptor ([MUST])
- [ ] Penetration test or third-party assessment completed ([SHOULD])
- [ ] Release notes flag security-relevant changes ([SHOULD])

```yaml
# CI gate: any failed mandatory check blocks the release
stages: [build, scan, verify, release]
verify:
  script:
    - ./scripts/check-no-test-data.sh          # no sample data in artefacts
    - ./scripts/check-source-bundle.sh         # source bundle complete, version matched
    - ./scripts/check-sbom.sh                  # SBOM covers every component
    - ./scripts/check-privacy-notice-sync.sh   # notice text matches configuration
  allow_failure: false
```

## Launch and operations

The failures that arise after launch are permission creep and direct production database queries becoming the normal means of debugging.

- [ ] Production access uses short-lived credentials that expire automatically and are fully audited ([MUST])
- [ ] Support staff reach production data through a ticket, a masked view, and a recorded session ([MUST])
- [ ] Permissions reviewed quarterly; departures and role changes revoked the same day ([MUST])
- [ ] Retention policy enforced automatically; expired data deleted or anonymised without manual steps ([MUST])
- [ ] Backup restores rehearsed regularly, with measured RTO and RPO recorded ([MUST])
- [ ] Vulnerability remediation has tiered deadlines, and high findings are tracked to closure ([MUST])
- [ ] The incident notification process is executable: decision tree, templates, and contacts all at hand ([MUST])
- [ ] The source offer page has external synthetic monitoring that checks version consistency ([MUST])
- [ ] Sub-processor changes go through notification and objection ([MUST])
- [ ] Data subject requests answered within the committed deadline, with statistics kept ([MUST])
- [ ] Log retention and log access controls reviewed periodically ([SHOULD])
- [ ] Annual security training covers engineering and support ([SHOULD])

## Decommissioning and data disposal

Two items are commonly overlooked at the end: the service is shut down while the backups are not, and deletion was implemented as a status flag.

- [ ] The shutdown decision triggers a data disposal plan with a timeline and named owners ([MUST])
- [ ] Customer data exported and delivered per contract, in a usable format ([MUST])
- [ ] Primary stores, derived replicas, caches, and search indexes all deleted ([MUST])
- [ ] Backups expire on their rotation schedule; restores for other purposes are prohibited meanwhile ([MUST])
- [ ] Data kept for statutory periods is isolated and used only for that statutory purpose ([MUST])
- [ ] Access credentials, API keys, and service accounts all revoked ([MUST])
- [ ] Written deletion confirmation issued, with the execution record attached ([MUST])
- [ ] Domains, certificates, and third-party subscriptions cleaned up too ([MUST])
- [ ] Source archives retained, with license and copyright notices intact ([MUST])
- [ ] Archived repositories hold no customer data and no production configuration ([MUST])
- [ ] Shutdown and data handling announced publicly ([SHOULD])

## One-page summary

The mandatory items, grouped by role, for line-by-line confirmation in a release review.

| Role | What must be confirmed |
|---|---|
| Maintainer | Data flow diagram and role determination; dependency vulnerability decisions; source bundle complete and version-matched; SBOM archived; archive free of customer data |
| Delivery engineer | DPA and notice aligned; deletion and export rehearsed; artefacts free of test data; baseline applied; incident contacts named |
| Operations | Short-lived credentials and audit; support access via ticket and masking; retention enforced; backups encrypted and restores rehearsed; source page monitored |
| Counsel | Role and transfer mechanism; whether a DPIA is triggered; sub-processor list and notification; rights deadlines; incident decision tree and templates |

## Verification and framework mapping

### The three items most readily falsified

Items that cost nothing to tick and much to verify are usually the ones that are not true.

**1. Data minimisation.** Ticking "minimised" is not sufficient. The evidence is produced instead by exporting the table schema and writing a purpose beside every field; by listing a deletion plan for fields with no purpose; then by sampling 20 log lines and telemetry events and checking field by field for collection beyond scope. The field-purpose table constitutes the evidence.

**2. Least privilege.** Ticking "least privilege implemented" is not sufficient. The production permission list is extracted instead, sorted by "used in the last 90 days", and unused grants are revoked on the spot; an account that should have no access is then used for a single attempt, and the refusal confirmed. A denial log is more persuasive than a permission matrix.

**3. Recoverable backups.** Ticking "backups exist" is not sufficient. A real restore is performed instead, with the elapsed time and the data timestamp recorded and compared against the promised RTO and RPO; the backup is confirmed encrypted, with the key stored apart from the data. The restore record, including failures, is the only valid evidence.

The same reasoning applies to "logs are redacted", "deletion works", and "the source page is live": each requires a command that can be run on the spot, or a record that can be reviewed.

### How this maps to external frameworks

| Framework | Purpose | Where it lands in this checklist |
|---|---|---|
| OWASP ASVS | Application security verification requirements, testable by level | Technical checks in development and pre-release |
| SLSA | Build and supply chain integrity levels | Release pipeline, artefact provenance, SBOM |
| ISO 27001 Annex A | Organisation-level information security controls | Access, audit, and supplier management in operations |
| CIS Benchmarks | Configuration baselines for hosts, containers, cloud | Hardening before release, inspection during operations |

Frameworks are external reference points, not substitutes. Every `[MUST]` here should map to at least one framework control; anything that does not is either a house rule, for which a reason should be stated, or a missing item.

Related: [open-source audit checklist](audit-checklist.en.md), [compliance playbook](compliance-playbook.en.md), [security and compliance](security-compliance.en.md), [privacy by design](privacy-by-design-agpl.en.md), [SaaS threat model](saas-threat-model.en.md), [incident notification](incident-notification.en.md).
