# Template: Data Processing Agreement (DPA)

> Chinese original: [../../templates/dpa.md](../../templates/dpa.md).

This is the contract annex executed where the customer is the controller of personal data and the
supplier is the processor acting on the controller's instructions. It sits alongside the master
services agreement and is unrelated to the open source license: the AGPL governs the code, the DPA
governs the data processed by the service.

It applies where customer data is hosted, or where operations are performed for a customer with
access to that customer's production systems. Where software is supplied without access to the data,
no DPA is normally required; see the decision table in section 0.

Every obligation in this form must be operationally true at the time of signature. A DPA that
promises encryption or audit cooperation that cannot be delivered converts a commercial document
into an admission.

## 0. Determination prior to signature

| Situation | DPA needed? |
|---|---|
| SaaS in which the customer provides data for hosting | Yes |
| Customer self-hosts; the processor never accesses the data | Usually not (remote support access may constitute access) |
| Software and documentation are supplied only | No |
| Managed operations are provided with access to production databases | Yes |
| Aggregated statistics only are received | Usually not, but the aggregation criteria shall be defined in the contract |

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

The same facts in machine-readable form, so that the annex can be compared at renewal:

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

> Where this section is vague, every subsequent obligation is decorative. The time invested here is
> decisive.

## 3. Processor obligations

- [ ] Data is processed only on the controller's documented instructions; the purpose shall not be
      changed
- [ ] Every person with access is subject to confidentiality obligations and acts only in a
      necessary role
- [ ] The security measures agreed in section 4 are implemented
- [ ] The data shall not be used for the processor's own purposes, including model training, product
      improvement, or resale
- [ ] Disclosure to third parties requires authorization; where disclosure is compelled by law, the
      controller is notified in advance unless the law prohibits such notification
- [ ] The controller is assisted in responding to data subject requests
- [ ] The controller is assisted with data protection impact assessments
- [ ] Notification is given under section 7 when an incident occurs
- [ ] Data at termination is handled as set out in section 8
- [ ] The information required to demonstrate compliance is provided (audit under section 9)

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

> The phrase "industry-standard security measures" has no determinate content. Every row must name a
> mechanism that can be identified and demonstrated.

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

> The processor does not report to a supervisory authority; that duty rests with the controller. The
> function of the processor is to enable the controller to report on time.

## 8. Data at termination

- [ ] At the controller's choice: return / delete / anonymize
- [ ] Deletion covers primary storage, caches, logs, backups, analytics copies, and test
      environments
- [ ] Anything retained under a legal obligation is identified with its basis and retention period,
      and remains subject to confidentiality and security obligations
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
| Confidentiality | auditors sign an NDA and shall not copy production data |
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

- [ ] Section 2 data categories match the fields the product actually stores, checked against the
      database schema
- [ ] Every measure in section 4 can be demonstrated, not merely promised
- [ ] The sub-processor list includes cloud hosting, email, monitoring, and log SaaS
- [ ] The incident deadline is at or below the controller's own statutory reporting deadline
- [ ] Deletion obligations cover backups, with a technically achievable deadline
- [ ] The audit clause caps frequency and imposes confidentiality, or the customer may conduct
      audits without limitation
