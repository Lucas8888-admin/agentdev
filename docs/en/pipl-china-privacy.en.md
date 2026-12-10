# China's PIPL and Open Source Compliance

> Chinese original: [../pipl-china-privacy.md](../pipl-china-privacy.md).

Licensing and personal information compliance sit with different teams but share a repository, a release process and a commit history: collision is inevitable, whether through real data used as a fixture or through a refusal to redact on the ground that the source must be published.

This page addresses organisations delivering software inside mainland China, whether self-hosting an AGPL project, implementing it for a customer or running SaaS on it, and covers status, duties, triggers, and the ranking of source obligations against data obligations.

## The Three-Law Framework

Three statutes apply cumulatively; a single system can trigger all three.

| Statute | Position | Main duties for a software deliverer |
|---|---|---|
| Cybersecurity Law | Network operation security | Multi-level protection (Art.21), logs retained for six months, stricter rules for critical infrastructure (Art.31+), collection rules (Art.41–43) |
| Data Security Law | Classification and grading | Security management system (Art.27), risk monitoring, incident notification (Art.29), important-data risk assessment (Art.30), approval before domestic data is provided to foreign judicial or law-enforcement bodies (Art.36) |
| Personal Information Protection Law | Processing rules | Lawful basis (Art.13), notice and consent (Art.17, 14), separate consent (Art.23, 25, 29, 39), outbound transfer (Art.38+), rights (Art.44–50), security (Art.51), impact assessment (Art.55), breach notification (Art.57) |

- **Log retention does not contradict minimisation.** The minimum fields that auditing requires are retained, not whole request bodies.
- **Classification decides the impact assessment and the outbound route.** The data map comes first.
- **PIPL alone governs processing itself**; the others govern systems, which is where conflicts arise.

Article-by-article commentary: [China law](china-law.en.md).

## Open Source Does Not Change Status

PIPL has no controller/processor pair: there is one subject, the **personal information processor**, tested by whether it "decides the purpose and method independently"; who wrote the code is irrelevant.

**Deployment on own account.** The deploying organisation is the processor: notice, lawful basis, security, rights response and breach notification all fall on it. Open source permits the auditing of behaviour; it does not permit the shedding of duty.

**Deployment for a customer.** The customer is the processor; the implementing party is entrusted under Art.21: processing as agreed, no sub-entrusting, and return or deletion at the end. **Retained remote administration** preserves the entrusted status.

**SaaS.** The operator is entrusted; its own analytics, profiling or recommendations make it an independent processor for that part, requiring its own basis. One dataset can carry two identities.

The test is whether the software **offers products or services inside China**: users in China bring their data within scope; server location affects storage and outbound analysis only.

## Notice and Consent

Art.17 fixes the notice items: processor name and contact details; purpose, method, categories and retention period; and the manner in which rights are exercised. Any change of purpose, method or category requires fresh notice, and fresh consent where consent is the basis.

Retention is most often omitted. "Retained long-term" is not a period; it must map to code, as in "deleted 30 days after closure, backups kept 90 days".

**Separate consent** cannot be a single checkbox in the general terms:

| Case | Basis | Implementation |
|---|---|---|
| Sensitive personal information (biometrics, financial accounts, location, children under 14) | Art.29 | Dedicated dialog stating necessity and impact, recorded separately |
| Providing data to another processor | Art.23 | Recipient name, contact, purpose, method, categories disclosed; consent separate |
| Public disclosure | Art.25 | Obtained separately; such cases are rare and are usually avoided |
| Providing data abroad | Art.39 | Overseas recipient disclosed and consent obtained separately, alongside the outbound route |

**Bundling does not work.** Art.16 prohibits refusing service because a person declines or withdraws consent, unless the processing is necessary to provide it. A single "I have read and agree" box covering recommendations, marketing and data sharing is a textbook case of bundling.

Wording: [privacy notice template](templates/privacy-notice.en.md); consistency with code: [privacy by design](privacy-by-design-agpl.en.md).

## Three Routes for Outbound Data

Art.38 offers three routes, selected by entity type, volume and the nature of the data. Thresholds are set by the Cyberspace Administration and change over time: the current rules apply, not older documents.

| Route | When it applies | Typical duration | Main output |
|---|---|---|---|
| Security assessment | Critical information infrastructure operators, or processors above the prescribed volume sending data abroad | Months | Filing materials, assessment conclusion, remediation record |
| Standard contract | Not subject to assessment: sign the CAC's standard contract with the recipient and file it with the provincial CAC | Weeks | Filed contract, impact assessment |
| Certification | Certification by a professional body | Weeks to months | Certificate, assessment materials |

None of these routes waives the Art.39 notice and separate consent, or the Art.55 assessment. "We signed the standard contract" establishes one route, not compliance.

Three implicit channels are commonly missed: remote support into an overseas instance, production data synchronised to an overseas analytics platform, and **a repository containing real data pushed abroad**.

## Source Hosting and Localisation

Whether GitHub constitutes a data export depends on what is pushed.

**Code is normally not personal information.** Source is expression; hosting it abroad is not "providing personal information abroad", and publishing AGPL source publishes code.

**Data inside the code does trigger it.** Any of the following reaching a repository that is pushed abroad constitutes an outbound transfer and likely a breach:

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

**Localisation is separate.** Art.40 requires critical information infrastructure operators, and processors above the prescribed volume, to keep within China the personal information collected and generated there; it governs **where data is stored**, not where code resides.

The data map is a precondition:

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

## Reconciling Two Concurrent Duties

SaaS on an AGPL project carries both: §13 offers Corresponding Source to network users, and PIPL imposes every processor duty. For the most part they do not conflict, being duties concerning code and duties concerning data.

Conflict arises in one place: **when "deliver the complete source" and "do not disclose personal information" apply to the same file**, such as a configuration sample containing customer data, a migration script containing real accounts, or a test case containing real numbers.

**Data protection prevails; the source obligation is met through redaction.** Corresponding Source is what is needed to generate, install, run and modify the program, not runtime data. Redaction satisfies §13; source containing real data creates a breach.

1. The source bundle is physically separated from production data; the packaging script excludes data directories.
2. Configuration samples retain structure and types only; values are placeholders or synthetic data.
3. Where a real structure is required, the schema and a generator are shipped, not the data.
4. A scan is performed once before delivery and the record is retained as evidence.

If a bundle containing data has already shipped, it is treated as an incident, not a licensing defect: assess, decide on Art.57 notification, clean later versions, record. See [incident notification](incident-notification.en.md).

## Entrustment versus Joint Processing

Art.21 entrustment and Art.20 joint processing carry different liability; an incorrect contract changes the exposure.

| Dimension | Entrusted processing (Art.21) | Joint processing (Art.20) |
|---|---|---|
| Decision | The entrusting party sets purpose and method | Both decide purpose and method |
| Contract | Purpose, term, method, categories, safeguards, mutual duties | Allocate rights and duties; liability to outsiders is joint |
| Sub-entrusting | Requires the entrusting party's consent | Not applicable |
| On termination | Return or delete personal information | As agreed |
| Typical case | SaaS, outsourced operations, outsourced support | Joint marketing or joint profiling with a partner |

"Named entrustment, actually joint determination" is the usual problem: the contract states entrusted processing, but the implementing party determines data uses, such as training on customer data or cross-tenant analytics. Wording cannot alter that; the arrangement must move to joint processing or cease.

Clauses: [DPA clause guide](dpa-clause-guide.en.md); text: [DPA template](templates/dpa.en.md). Diligence: [vendor management](vendor-management.en.md); flow: [compliance playbook](compliance-playbook.en.md).

## Duties, Triggers, Actions

| Duty | Trigger | Concrete action |
|---|---|---|
| Notice (Art.17) | Before collecting any data | Policy plus a prompt at each collection point; re-notify on any change |
| Consent (Art.13, Art.14) | Consent is the lawful basis | Record time, text version and withdrawal route; stop on withdrawal |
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
- [ ] Separate-consent cases implemented individually
- [ ] Consent records hold time, version, withdrawal path
- [ ] No real personal data in the repository or history
- [ ] Code hosting and data storage assessed separately
- [ ] Outbound route filed or certified, remote support included
- [ ] Entrusted processing agreement signed; sub-processor list available
- [ ] Breach process has the Art.57 decision point
- [ ] Source bundles redacted; scan record retained

Further reading: [China law and open source](china-law.en.md), [security and compliance](security-compliance.en.md), [GDPR and AGPL](gdpr-agpl-intersection.en.md), [security and privacy checklist](security-privacy-checklist.en.md).
