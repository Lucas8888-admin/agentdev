# Template: Data Processing Agreement (DPA)

> Chinese original: [../../templates/dpa.md](../../templates/dpa.md).

This is the contract annex you sign when a customer is the controller of personal data and you are
the processor acting on their instructions. It sits alongside the master services agreement and has
nothing to do with the open source license: the AGPL governs your code, the DPA governs the data
your service touches.

Use it when you host customer data, or when you run operations for a customer and can reach their
production systems. If you only ship software and never see the data, you usually need nothing
here — see the decision table in section 0.

Every obligation in this form has to be operationally true before you sign it. A DPA that promises
encryption or audit cooperation you cannot deliver converts a sales document into an admission.

## 0. Decide before you sign

| Situation | DPA needed? |
|---|---|
| SaaS where customers hand you data to host | Yes |
| Customer self-hosts and you never touch the data | Usually not (but remote support access may count as touching it) |
| You deliver software and documentation only | No |
| You provide managed operations with access to production databases | Yes |
| You receive aggregated statistics only | Usually not, but define the aggregation criteria in the contract |

## 1. Parties and roles

| Item | Content |
|---|---|
| Processor | ________________ (legal name, registered address, company number) |
| Controller | ________________ |
| Effective date | ________________ |
| Term | As per the master agreement / ________________ |
| Governing law | ________________ |

## 2. Description of processing

| Item | Content |
|---|---|
| Purpose of processing | ________________ |
| Nature of processing | ________________ (storage / retrieval / transmission / computation / analysis / deletion) |
| Categories of data | ________________ (list field classes, not values) |
| Sensitive personal data involved | yes / no, categories: ________________ |
| Categories of data subjects | ________________ (customer employees / end users / supplier contacts) |
| Volume | ________________ (order of magnitude is enough; this drives risk) |
| Retention period | ________________ |

The same facts in machine-readable form, so the annex can be diffed at renewal:

```yaml
processing_activity:
  purpose: ________________
  data_categories: [________________]
  special_categories: []
  data_subjects: [________________]
  retention: ________________
  storage_region: ________________
  sub_processors_reviewed_on: ________________
```

> If this section is vague, every obligation after it is decoration. Spend the time here.

## 3. Processor obligations

- [ ] Process data only on the controller's documented instructions; do not change the purpose
- [ ] Ensure everyone with access is under confidentiality obligations and only in a necessary role
- [ ] Implement the security measures agreed in section 4
- [ ] Do not use the data for your own purposes, including model training, product improvement, or
      resale
- [ ] Do not disclose to third parties without authorization; where law compels disclosure, notify
      the controller first unless the law forbids it
- [ ] Assist the controller in answering data subject requests
- [ ] Assist the controller with data protection impact assessments
- [ ] Notify under section 7 when an incident occurs
- [ ] Handle data at termination as set out in section 8
- [ ] Provide the information needed to demonstrate compliance (audit under section 9)

## 4. Security measures

| Area | Agreed measure |
|---|---|
| Access control | ________________ (e.g. least privilege, MFA, approval trail) |
| Encryption | ________________ (TLS version in transit; at-rest method and who holds the keys) |
| Isolation | ________________ (multi-tenant separation, environment separation) |
| Logging and monitoring | ________________ (retention, who can read them, whether they contain personal data) |
| Backups | ________________ (frequency, encryption, restore rehearsal cadence) |
| Vulnerability management | ________________ (scan cadence, remediation deadlines) |
| Personnel security | ________________ (screening scope, access recovery on exit) |
| Physical security | ________________ (own facility, or the split of responsibility with the cloud provider) |

> "Industry-standard security measures" means nothing. Every row must name a mechanism someone can
> point at.

## 5. Sub-processors

| Sub-processor | Location | Processing | Authorization |
|---|---|---|---|
| ________________ | ________________ | ________________ | general / specific |
| ________________ | ________________ | ________________ | general / specific |

- New or replacement sub-processors are notified ________________ days in advance; the controller
  may object on reasonable grounds within the objection window.
- The processor imposes data protection obligations no weaker than this agreement on each
  sub-processor and remains liable to the controller for their performance.

## 6. International transfers

| Item | Content |
|---|---|
| Transfer outside the origin country | yes / no |
| Exporter | ________________ |
| Importer and country/region | ________________ |
| Legal mechanism relied on | security assessment / standard contract / certification / SCCs / adequacy decision |
| Supplementary measures | ________________ (encryption, pseudonymization, access restrictions) |

## 7. Incident notification

| Item | Agreed |
|---|---|
| Deadline | Processor notifies the controller within ________________ hours of becoming aware |
| Method | ________________ (in writing, plus a phone confirmation) |
| Content | nature of the incident, categories and approximate volume of data, likely consequences, measures taken |
| Follow-up | updates until the incident is closed |

> The processor does not report to a regulator — that is the controller's duty. The processor's job
> is to make it possible for the controller to report on time.

## 8. Data at termination

- [ ] At the controller's choice: return / delete / anonymize
- [ ] Deletion covers primary storage, caches, logs, backups, analytics copies, and test
      environments
- [ ] Anything retained under a legal obligation is identified with its basis and retention period,
      and stays subject to confidentiality and security obligations
- [ ] Written certificate of deletion issued within ________________

```text
Deletion certificate — <controller>, <agreement reference>

We confirm that on <date> we deleted all personal data processed on behalf of <controller>
from the following systems: <list>.

Retained copies: <none / list, with legal basis and destruction date>
Verification performed by: <name, role>
```

## 9. Audit

| Item | Agreed |
|---|---|
| Method | questionnaire / document review / on-site / third-party report |
| Frequency | no more than ________________ times per year, excluding statutory requirements |
| Notice | ________________ days |
| Cost | ________________ |
| Confidentiality | auditors sign an NDA and may not copy production data |
| Substitution | a valid third-party certification report may replace an on-site audit |

## 10. Liability and precedence

- Where this agreement conflicts with the master agreement, ________________ prevails.
- This agreement does not alter rights or obligations under any open source license.
- Liability cap: ________________

## Signatures

| | Processor | Controller |
|---|---|---|
| Entity | ________________ | ________________ |
| Authorized signatory | ________________ | ________________ |
| Date | ________________ | ________________ |

## Pre-signature checklist

- [ ] Section 2 data categories match the fields the product actually stores — checked against the
      database schema
- [ ] Every measure in section 4 can be demonstrated, not merely promised
- [ ] The sub-processor list includes cloud hosting, email, monitoring, and log SaaS
- [ ] The incident deadline is at or below the controller's own statutory reporting deadline
- [ ] Deletion obligations cover backups, with a technically achievable deadline
- [ ] The audit clause caps frequency and imposes confidentiality, or the customer can walk in
      without limit
