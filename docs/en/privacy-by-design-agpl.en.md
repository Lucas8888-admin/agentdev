# Privacy by Design for AGPL Services

> Chinese original: [../privacy-by-design-agpl.md](../privacy-by-design-agpl.md).

This page translates privacy by design into constraints that are checkable in source, switchable in configuration and provable in an audit. Three regimes meet here: AGPL code, privacy duties arising from the GDPR, PIPL and contracts, and a license that is silent on privacy.

The AGPL does not require privacy protection, but the requirement that "the source must be public" brings data handling into the open. The intended readers are operators self-hosting an AGPL project, and product or legal teams offering SaaS on one.

## The License Ignores Privacy but Exposes Implementation

AGPL-3.0 contains no reference to "personal data", "privacy" or "consent". It governs something else: users interacting over a network receive the corresponding source (§13). Which fields are collected, for how long, for whom and on what basis is determined by data protection law and contracts; the license neither exempts nor adds.

§13 has a further effect: offering an AGPL program as a network service places **data handling logic** within the public scope, including fields collected, endpoints, log contents, cache keys, SDKs and defaults. What once hid in a closed binary now sits in a cloneable repository.

Pressure: an operator cannot claim to collect only what is necessary while reporting device fingerprints. Opportunity: a closed product only makes promises; an AGPL service allows anyone to grep the source.

1. **Configuration is the promise.** Every "we do not collect" statement requires a default of `false` and must not be silently switchable on.
2. **Defaults are positions.** Telemetry enabled by default, verbose logs and long retention are design decisions that are now published.
3. **Deletion is proof.** A system claiming not to retain data must show, in the code path, where the data is discarded.

## Seven Principles, Two Deployment Shapes

Each principle acquires an AGPL requirement: it must be verifiable from the source. The last column states what an outsider can check.

| Principle | Self-hosted | SaaS | Checkable in source |
|---|---|---|---|
| Prevent, not remediate | Callbacks and debug endpoints disabled by default | Data-flow mapping and impact assessment before launch | Data flow documented in comments and configuration schema |
| Privacy as the default | No preconfigured endpoint | Features collect nothing until enabled individually | Defaults are `false` or empty |
| Embedded in design | No real sample data in packages | Collection points reviewed together with business logic | One data-egress module can be switched off |
| Full functionality | Telemetry off, core features intact | Refusal of non-essential cookies does not degrade the service | A degraded branch exists when off |
| End-to-end security | Encrypted transport, least-privilege DB account | Tenant isolation, key custody, audit logs | Keys read only from the environment |
| Visibility | Data-flow documentation | Notice matching behaviour | Each "we do not collect" statement can be grepped |
| User-centricity | Administrators export and delete all data | Self-service data subject requests | Export and delete endpoints exist and are tested |

## Data Minimization: What Must Never Enter the Repository

Data collection is minimized, and under the AGPL only what is needed is **committed**: the repository is forked, mirrored, packed into tarballs and delivered as corresponding source. Each of the following reaches an unbounded audience:

- real user data: account exports, order samples, ticket bodies, attachments;
- production logs: one excerpt carries IPs, emails, internal hostnames, request parameters;
- customer exports: CSV or Excel reports, reconciliation files, backup dumps;
- real identifiers in tests: phone numbers, emails, national IDs, card numbers;
- screenshots and recordings: real names, avatars, internal domains in the URL bar.

**"Commit once, then delete" does not work**, for four independent reasons:

1. Git retains every blob. Deleting a file leaves the object; a walk of the packfile recovers it.
2. Forks and mirrors exist; a clone may have been taken before the deletion.
3. Release artifacts and CI caches carry it: tarballs, image layers, caches.
4. The source-offer duty is **continuous**: delivered packages cannot be withdrawn; deletion affects later versions only.

Blocking occurs before commit; cleanup is performed only after an incident, alongside [secret and data leak response](secret-leak-response.en.md).

```bash
# Pre-commit or CI scan
gitleaks detect --source . --redact --verbose

# Scan history for high-entropy strings
trufflehog git file://. --only-verified

# Post-incident rewrite: back up, work on a bare clone
git clone --mirror git@example.com:org/repo.git repo.git
git -C repo.git filter-repo --path fixtures/users.csv --invert-paths
```

Test data is generated; "anonymized real data" is never used, since scrubbing scripts are error-prone. Where realistic formats are required, a seeded generator is used and committed together with its seed.

## Telemetry: Off by Default, Auditable, Switchable

**Off by default.** No first-run prompt, no pre-ticked box, no "on by default to improve the product". The default is `false`, and the off state opens no outbound connection, not even for an install ID, since generating one writes to disk.

**Auditable.** Every report leaves a readable local record (when, which fields, to where), so that users can diff two runs. "Anonymous statistics" is not auditable.

**Switchable, and cleanly.** The switch covers crash reporting, update checks, feature-flag fetches and A/B assignment. The usual defect is a master switch that leaves an SDK heartbeat running.

```yaml
# telemetry.yaml — the default state is the shipped state
telemetry:
  enabled: false              # off by default; no egress
  endpoint: ""                # empty = no reporting, no fallback
  mode: off                   # off | aggregate | diagnostic
  payload:
    install_id: false         # no persistent identifier, nothing on disk
    version: true             # version only
    error_class: true         # type only, no stack or body
    user_content: false       # hard-coded off, not configurable
    tenant_name: false
  server_side:
    drop_ip: true             # discarded at ingest, never stored
    retention_days: 30
  audit:
    local_log: true           # one local JSON line per report
```

```bash
# Verify no reporting path survives the switch
export APP_TELEMETRY=off
grep -rn "http.Client\|http.Post\|net.Dial" --include='*.go' ./internal | grep -v _test
grep -rn "telemetry\|analytics\|update-check" --include='*.go' ./cmd ./internal
```

A module that was believed to be off and appears in the second grep means that the switch misses a path. The behaviour is pinned with a test: no non-local egress when telemetry is off.

## Logs: Publish the Format, Never the Content

Formats live in code and become public with the source, which is desirable: readers can see what is recorded. Log **content** never enters the repository, tickets, chat or screenshots.

| Log type | Retention | Redact | Who may read |
|---|---|---|---|
| Access | Weeks | Full IP, device User-Agent, query strings | Operations |
| Application errors | Weeks to months | Bodies, emails, phones, tokens | Engineering and operations |
| Audit (admin) | Months to a year | Operator name stays; credentials do not | Security and compliance |
| Debug | Hours, off by default | All business fields | Temporary break-glass |

- Redact **before writing**, not at query time: filtering then means raw data is already stored.
- Allowlist fields in structured logs; a denylist always omits the field added next.
- Debug logging is off by default, enabled by an explicit environment variable with an expiry.

Public formats allow outsiders to see what is recorded and what is not, which is not a weakness, since security that depends on log secrecy was never sound. Sample values are nevertheless never baked into a format, as in `logger.info("login", email="zhangsan@real-company.com")`.

## Whether a Hash Remains Personal Data

"We store a hash, not personal data" is the most common incorrect assessment. Hashing is pseudonymization: the test is not whether the value looks like noise but **whether it can still be linked to a person**.

| Treatment | Personal data? | Why |
|---|---|---|
| Plain email or phone | Yes | Direct identifier |
| `SHA-256(email)`, unsalted | Yes | Small email space; rainbow tables, enumeration |
| `SHA-256(email + per-tenant salt)`, salt in KMS | Usually (pseudonymized) | Salt plus code re-identifies; a leaked salt breaks it |
| Truncated IP (last octet dropped) | Depends | Narrows to a group with time and other logs |
| Full IP hashed | Yes | Address space is enumerable |
| Random internal ID plus mapping table | Yes (pseudonymized) | The mapping restores identity |
| Aggregate counts, large groups | Usually not | Not traceable; small groups are |
| Request IDs in logs | Usually not | Not personal unless joined to a session table |

1. Manage salts and mapping tables as keys, stored apart from the data, separately authorized.
2. Before any claim of "anonymized" is made, the question is whether a party holding this data and the source could re-identify. An answer of "Yes, with a script" means that it is not anonymized.
3. Aggregate statistics need a minimum group size; below it, emit nothing.

## Three Constraints for Tenant Isolation

In SaaS the most common privacy incident is cross-tenant leakage: a cache key without the tenant prefix, an unfiltered export script, a shared search shard.

**One: derive tenant identity server-side from the session.** A tenant ID in the request may validate consistency with the session, never choose a database.

**Two: route all data access through a scoped access layer.** Business code never concatenates SQL or accesses collections directly; the layer attaches the tenant condition, with row-level security as a second line.

**Three: every shared structure carries a tenant dimension.** Cache keys, object paths, queue topics, search indexes and rate-limit counters. Cross-tenant sharing requires a written argument that the structure holds no tenant content.

```text
cache key  tenant:{tenant_id}:user:{user_id}:profile   ← required
           user:{user_id}:profile                      ← forbidden (no tenant)
           global:feature-flags                        ← allowed (no tenant content, comment it)
object     s3://bucket/{tenant_id}/uploads/{uuid}      ← required
```

Isolation fails in "temporary scripts" and "ops tools" that bypass the access layer: such tools are brought within the layer, or an explicit tenant scope is required.

## Decision Impacts and Pre-Delivery Checks

| Decision | Privacy impact | License impact |
|---|---|---|
| Add an analytics SDK | A new recipient, requiring disclosure and a basis | Incompatible SDK terms affect distribution |
| Logs to a hosted SIEM | Data crosses borders or processors | None, but list it as a subprocessor |
| Production data as fixtures | Personal data in the repository: a breach | Public source discloses it irrevocably |
| Full request logging to debug | Collection exceeds necessity; retention becomes uncontrolled | The log format is public, so scope is auditable |
| Seed data in the source package | Real data is a breach | The source duty disseminates it with every release |
| Front-end JS under AGPL | Collection logic visible in the browser | The front end is corresponding source |
| AGPL component, closed distribution | None | Violates §5/§6; cease distribution or open the source |

- [ ] No real user data, production logs or customer exports in the repository or history
- [ ] All fixtures synthetic, generator and seed committed
- [ ] Telemetry off by default; no outbound connection when off, tested
- [ ] Reported fields allowlisted; `user_content` fields cannot be enabled by config
- [ ] Log redaction before writing; debug logging off by default
- [ ] Retention declared in configuration, not left to cleanup
- [ ] Hashed identifiers treated as pseudonymized; salts and mapping tables separately authorized
- [ ] Tenant scope enforced by the access layer; cache keys carry the prefix
- [ ] Every "we do not collect" in the notice maps to code
- [ ] Delete and export paths have end-to-end tests covering backups and copies

Related documents: [security and privacy overview](security-privacy-overview.en.md).
