# China's PIPL and Open Source Compliance

> Chinese original: [../pipl-china-privacy.md](../pipl-china-privacy.md).

Licensing and personal information compliance sit with different teams but share a repository, release process, and commit history: collision is inevitable — real data as a fixture, or a refusal to redact because the source must be published.

This page is for organisations delivering software inside mainland China — self-hosting an AGPL project, implementing it for a customer, or running SaaS on it — covering status, duties, triggers, and how to rank source obligations against data obligations.

## The three-law frame

Three statutes stack; one system can trigger all three.

| Statute | Position | Main duties for a software deliverer |
|---|---|---|
| Cybersecurity Law | Network operation security | Multi-level protection (Art.21), logs kept six months, stricter rules for critical infrastructure (Art.31+), collection rules (Art.41–43) |
| Data Security Law | Classification and grading | Security management system (Art.27), risk monitoring, incident notification (Art.29), important-data risk assessment (Art.30), approval before giving domestic data to foreign judicial or law-enforcement bodies (Art.36) |
| Personal Information Protection Law | Processing rules | Lawful basis (Art.13), notice and consent (Art.17, 14), separate consent (Art.23, 25, 29, 39), outbound transfer (Art.38+), rights (Art.44–50), security (Art.51), impact assessment (Art.55), breach notification (Art.57) |

- **Log retention does not contradict minimisation.** Keep the minimum fields auditing needs, not whole request bodies.
- **Classification decides the impact assessment and the outbound route.** The data map comes first.
- **PIPL alone governs processing itself**; the others govern systems, where conflicts land.

Article-by-article: [China law](china-law.en.md).

## Open source does not change your status

PIPL has no controller/processor pair: one subject, the **personal information processor**, tested by "decides the purpose and method independently"; who wrote the code is irrelevant.

**Deploying for yourself.** You are the processor: notice, lawful basis, security, rights response, breach notification all land on you. Open source lets you audit behaviour, not shed duty.

**Deploying for a customer.** The customer is processor; you are entrusted under Art.21 — process as agreed, no sub-entrusting, return or delete at the end. **Retained remote administration** keeps you entrusted.

**SaaS.** You are entrusted; your own analytics, profiling, or recommendations make you an independent processor for that part, needing its own basis. One dataset can carry two identities.

The test is whether the software **offers products or services inside China**: users in China put their data in scope; server location changes storage and outbound analysis only.

## Notice and consent

Art.17 fixes the notice items: processor name and contact; purpose, method, categories, retention period; how rights are exercised. Any change of purpose, method, or category means fresh notice, and fresh consent where consent is the basis.

Retention is most often missed. "Retained long-term" is not a period; it must map to code — "deleted 30 days after closure, backups kept 90 days".

**Separate consent** cannot be one checkbox in the general terms:

| Case | Basis | Implementation |
|---|---|---|
| Sensitive personal information (biometrics, financial accounts, location, children under 14) | Art.29 | Dedicated dialog stating necessity and impact, recorded separately |
| Providing data to another processor | Art.23 | Recipient name, contact, purpose, method, categories disclosed; consent separate |
| Public disclosure | Art.25 | Obtained separately; such cases are rare, so usually avoid |
| Providing data abroad | Art.39 | Overseas recipient disclosed and consent obtained separately, alongside the outbound route |

**Bundling does not work.** Art.16 forbids refusing service because someone declines or withdraws consent, unless the processing is necessary to provide it. One "I have read and agree" box over recommendations, marketing, and data sharing is textbook bundling.

Wording: [privacy notice template](templates/privacy-notice.en.md); consistency with code: [privacy by design](privacy-by-design-agpl.en.md).

## Three routes for outbound data

Art.38 offers three routes, chosen by entity type, volume, and data nature. Thresholds are set by the Cyberspace Administration and change: check current rules, not old documents.

| Route | When it applies | Typical duration | Main output |
|---|---|---|---|
| Security assessment | Critical information infrastructure operators, or processors above the prescribed volume sending data abroad | Months | Filing materials, assessment conclusion, remediation record |
| Standard contract | Not subject to assessment: sign the CAC's standard contract with the recipient and file it with the provincial CAC | Weeks | Filed contract, impact assessment |
| Certification | Certification by a professional body | Weeks to months | Certificate, assessment materials |

None waives Art.39 notice and separate consent, or the Art.55 assessment. "We signed the standard contract" is one route, not compliance.

Three implicit channels get missed: remote support into an overseas instance, production data synced to an overseas analytics platform, and **a repository with real data pushed abroad**.

## Source hosting and localisation

"Is GitHub a data export?" depends on what you push.

**Code is normally not personal information.** Source is expression; hosting it abroad is not "providing personal information abroad", and publishing AGPL source publishes code.

**Data inside the code does trigger it.** Any of these reaching a repository pushed abroad is an outbound transfer and likely a breach:

- real phone numbers, ID numbers, addresses in test fixtures;
- seed data, demo database exports, poorly redacted samples;
- debug output, request logs, user identifiers in stack traces in commit history;
- customer data in ticket screenshots and issue attachments.

```bash
# Check fixtures and samples before committing
grep -rEn "[0-9]{17}[0-9Xx]|[0-9]{11}" ./testdata ./fixtures ./examples
gitleaks protect --staged --redact

# Data files ever committed (read-only)
git log --all --diff-filter=A --name-only -- '*.csv' '*.sql' '*.xlsx' '*.json'
```

**Localisation is separate.** Art.40 requires critical information infrastructure operators, and processors above the prescribed volume, to keep in China the personal information collected and generated there; it governs **where data is stored**, not where code lives.

The data map is the precondition:

```yaml
# data-map.yaml — the starting point of classification, not the whole of it
datasets:
  - name: user_account
    category: personal            # personal | sensitive | important | general
    fields: [phone, email, real_name]
    storage: cn-north-1           # in China
    retention: 30d after closure
    cross_border: none
    legal_basis: contract         # Art.13(2)
  - name: behavior_events
    category: personal
    fields: [user_id, event, ts, ip]
    storage: cn-north-1
    retention: 180d
    cross_border: analytics_vendor_overseas   # triggers the Art.38 route test
    legal_basis: consent
```

## Living with two duties at once

SaaS on an AGPL project carries both: §13 offers Corresponding Source to network users, PIPL demands every processor duty. Mostly they do not conflict — code versus data.

Conflict appears in one place: **when "deliver the complete source" and "do not disclose personal information" hit the same file** — a config sample with customer data, a migration script with real accounts, a test case with real numbers.

**Data protection wins; the source obligation is met through redaction.** Corresponding Source is what is needed to generate, install, run, and modify the program, not runtime data. Redaction satisfies §13; source with real data manufactures a breach.

1. Separate the source bundle from production data physically; the packaging script excludes data directories.
2. Config samples keep structure and types only; values are placeholders or synthetic data.
3. Where a real structure is needed, ship the schema and a generator, not the data.
4. Scan once before delivery; keep the record as evidence.

If a bundle with data already shipped, treat it as an incident, not a licensing defect: assess, decide Art.57 notification, clean later versions, record. See [incident notification](incident-notification.en.md).

## Entrustment versus joint processing

Art.21 entrustment and Art.20 joint processing carry different liability; the wrong contract changes your exposure.

| Dimension | Entrusted processing (Art.21) | Joint processing (Art.20) |
|---|---|---|
| Decision | The entrusting party sets purpose and method | Both decide purpose and method |
| Contract | Purpose, term, method, categories, safeguards, mutual duties | Allocate rights and duties; liability to outsiders is joint |
| Sub-entrusting | Requires the entrusting party's consent | Not applicable |
| On termination | Return or delete personal information | As agreed |
| Typical case | SaaS, outsourced operations, outsourced support | Joint marketing or joint profiling with a partner |

"Named entrustment, actually joint determination" is the usual problem: the contract says entrusted, but you decide data uses — training on customer data, cross-tenant analytics. Wording cannot change that; move to joint processing or stop.

Clauses: [DPA clause guide](dpa-clause-guide.en.md); text: [DPA template](templates/dpa.en.md). Diligence: [vendor management](vendor-management.en.md); flow: [compliance playbook](compliance-playbook.en.md).

## Duties, triggers, actions

| Duty | Trigger | Concrete action |
|---|---|---|
| Notice (Art.17) | Before collecting any data | Policy plus a prompt at each collection point; re-notify on any change |
| Consent (Art.13, Art.14) | Consent is the lawful basis | Record time, text version, withdrawal route; stop on withdrawal |
| Separate consent (Art.23, 25, 29, 39) | Sensitive data, external provision, disclosure, outbound transfer | Dedicated dialog, not bundled; separate record |
| Entrusted processing agreement (Art.21) | Entrusting a third party | Sign a DPA, fix purpose and term, supervise |
| Outbound transfer (Art.38) | Providing data abroad | Choose a route (assessment, standard contract, certification); file or certify |
| Breach notification (Art.57) | Breach, tampering, or loss occurred or may occur | Remediate at once, notify authority and individuals, keep a record |
| Deletion (Art.47) | Purpose achieved, service ended, consent withdrawn, unlawful processing | Delete across replicas, backups, logs, analytics |
| Security measures (Art.51) | Continuous | Encryption, de-identification, least privilege, training, plan |
| Responsible officer (Art.52) | Volume reaches the threshold | Appoint one; publish the contact details |

Self-check before delivery:

- [ ] Status per deployment model confirmed
- [ ] Data map covers fields, storage, retention, outbound status
- [ ] Policy states every Art.17 item, retention mapped to code
- [ ] Separate-consent cases implemented one by one
- [ ] Consent records hold time, version, withdrawal path
- [ ] No real personal data in the repository or history
- [ ] Code hosting and data storage assessed separately
- [ ] Outbound route filed or certified, remote support included
- [ ] Entrusted processing agreement signed; sub-processor list available
- [ ] Breach process has the Art.57 decision point
- [ ] Source bundles redacted, scan record kept

Further: [China law and open source](china-law.en.md), [security and compliance](security-compliance.en.md), [GDPR and AGPL](gdpr-agpl-intersection.en.md), [security and privacy checklist](security-privacy-checklist.en.md).
