# GDPR and AGPL: The Actual Point of Intersection

> Chinese original: [../gdpr-agpl-intersection.md](../gdpr-agpl-intersection.md).

AGPL-3.0 and the GDPR rarely intersect in substance: the former governs source code distribution, the latter the processing of personal data. The risk lies in a role mismatch, namely assuming duties that are never owed, or evading duties behind a license.

The page addresses three categories of reader: enterprises that self-host an AGPL project with EU users, operators running SaaS on such a project, and counsel determining whether upstream acts as processor. It states who owns which duty, and which duty prevails when the two diverge.

In brief: the AGPL neither exempts an enterprise from the GDPR nor authorises processing; the GDPR neither forbids the AGPL nor treats open code as anonymous.

## The Principal Misconception

The common erroneous inference, that "the code is on GitHub, so our data handling is transparent and needs no separate compliance work", fails in three respects.

**A license is not a data processing agreement.** It constrains use and distribution, but specifies no purpose, retention period, data category or sub-processor, and grants no right to process personal data. The lawful basis derives from contract, consent or statute.

**Open source does not mean anonymous.** Publishing code discloses the implementation, not that the data is unidentifiable. An open-source system may still collect national ID numbers and retain them indefinitely.

**Publishing is not consent.** Consent must be freely given, specific, informed and unambiguous (Art.4(11)), and capable of withdrawal.

**The license determines who may read the code; the GDPR determines who may process the data. The two are orthogonal**: AGPL compliance never renders an unlawful collection lawful, nor does GDPR maturity discharge §13.

## Roles: Controller, Processor, Upstream

The role determines every duty that follows. The test is "who determines the purposes and means", not "who owns the server".

| Role | Typical situation | Core duties | Common error |
|---|---|---|---|
| Controller | Enterprise self-hosting; employee and customer data | Lawful basis (Art.6), notice (Art.13/14), rights requests, ROPA (Art.30), breach notification (Art.33/34) | "Another party wrote the code, therefore another party is liable" |
| Processor | SaaS on an AGPL project, processing end-user data for a customer | Instructions only, Art.28 contract, sub-processor list, assistance on rights and breaches, deletion or return | Naming itself controller in the notice, or the customer as processor |
| Upstream maintainer | Publishes code, operates no service, never accesses production data | Normally none; processor or controller status only where it hosts a service or supports access | A customer demands a DPA that upstream has nothing to sign and no duty to sign |
| Joint controller | Purposes determined with a partner (for example, the purpose of analytics) | Art.26 arrangement allocating responsibility | Jointly determining purposes while signing only a processor contract |

Upstream is the most frequently misunderstood row. A maintainer publishes code, not a processing service: it does not know who deploys the software, where deployment occurs, or whose data is involved, and it cannot execute an erasure. **No determination, no controller status**, unless the maintainer operates its own SaaS or reaches production data through support, and then only to that extent.

An operator that runs SaaS on an AGPL project is the processor even though no line of the code is its own: **code author and data processor can be different parties.**

## Interaction of the Two Sets of Obligations

AGPL and GDPR duties address different objects but exert pressure on each other.

| AGPL side | GDPR side | Conflict or complement | Handling |
|---|---|---|---|
| §13: source offered to network users | Art.5(1)(c) minimisation | Complementary: the source is code, not runtime data | Exclude data files, seeds and log samples |
| §5(a): mark changes and dates | Art.30 records of processing | Partial overlap | Shows what changed; never replaces a ROPA |
| Source readable and auditable | Art.15 access, Art.20 portability | Complementary | Helps prove that export and erasure paths exist; not a response |
| §6: source on distribution | Chapter V transfers | Usually no conflict | Distributing code is not a data transfer; transferring data is |
| Warranty disclaimer (§15/§16) | Art.32 security measures | No conflict; easily misread | A disclaimer does not remove the security duty |
| Commercial use permitted | Art.28 processor duties | No overlap | The license covers commercial use; the contract covers processing |
| Source may hold test data | Art.5(1)(f) integrity and confidentiality | Direct conflict | Real data never enters the repository |

Three rules apply, in order:

1. **Check the object.** Code duties fall under the AGPL, data duties under the GDPR. One is never offset against the other.
2. **On conflict, data protection prevails.** Redaction precedes delivery; §13 requires Corresponding Source, not runtime data.
3. **Where both cannot be satisfied, leave evidence.** If an earlier bundle shipped real data, the event is recorded and the breach process is initiated; history is not rewritten quietly.

## Absence of Personal Data from the Source Tree

One class of problem belongs neither to licensing nor to contract but to breach: real user data in the repository, including fixtures, seeds, demo dumps and debug residue.

**The AGPL does not forbid personal data in the source; the GDPR forbids processing without a lawful basis.** Real mobile numbers in a public repository constitute disclosure to the world without a basis: a breach, not a license defect.

The response order is significant:

```text
1. Contain: confirm repository visibility, make it private if needed; revoke
   credentials that may have leaked
2. Assess: which data subjects, which categories, how many people, whether
   the risk is high
3. Notify: the controller decides whether Art.33 requires notifying the
   supervisory authority within 72 hours; Art.34 requires telling data
   subjects where risk is high; as processor, tell the customer
4. Clean: rewrite history, purge mirrors and release artefacts, rotate keys
5. Review: add pre-commit scanning and review rules; record the incident
```

Step 3 cannot await step 4. History rewriting takes time and the clock starts at the moment of awareness; teams commonly spend two days cleaning first.

The minimum defence consists of a pre-commit scan and a rule that fixtures hold synthetic data:

```bash
# Block at commit time (pre-commit hook or CI)
gitleaks protect --staged --redact
trufflehog filesystem ./testdata --only-verified

# Confirm fixtures hold no identifier in a real format
grep -rEn "[0-9]{11}|@[a-z0-9.-]+\.(com|cn|org)" ./testdata ./fixtures
```

The last line is a heuristic and not a substitute for review, but it detects the common error of copying real data as a sample.

## Delivery of Data Subject Rights

For access, rectification, erasure, restriction, portability and objection, the party that implements each right differs between self-hosting and SaaS.

| Right | Self-hosted | SaaS | Implementation note |
|---|---|---|---|
| Access (Art.15) | Enterprise answers directly | Provider assists the customer | A path exports all data held for one subject |
| Rectification (Art.16) | Enterprise answers directly | Provider exposes an administrative interface | Corrections propagate to derived data |
| Erasure (Art.17) | Enterprise answers directly | Provider exposes an erasure interface | Covers replicas, backups, logs, analytics |
| Portability (Art.20) | Enterprise exports | Structured export offered | Machine-readable; fields documented |
| Restriction (Art.18) | A freeze mechanism | Tenant-level or subject-level freeze | A frozen record remains outside the normal path |

In a self-hosted deployment the enterprise is the controller and requests arrive directly, with no "ask the vendor" fallback. A SaaS processor assists, but the shape of that assistance belongs in the Art.28 contract: deadlines, interface, charges and grounds for refusal.

Erasure is the right most easily reduced to a slogan; an executable erasure procedure addresses five layers:

```text
Erasure request
- Primary database: delete by subject identifier, keep a minimal audit trace
- Replicas: read replicas, read-only archives, reporting stores deleted too
- Backups: mark for expiry on rotation; never restore that record when the
  retention period ends (on restore, replay the erasure list)
- Logs: expire on the normal schedule; purge debug logs at once
- Analytics: delete detail rows in warehouse/BI; aggregates may stay if they
  cannot be traced back to an individual
```

Backups are the layer most often omitted. Records cannot usually be rewritten one by one: the erasure list is recorded, replayed on restore, and the retention period is stated in the contract. Claiming clean backups that do not exist is worse than stating the limitation.

## Cross-Border Transfers

Any transfer from the EEA to a third country falls under Chapter V. Three instruments exist, in order of preference:

- **Adequacy decision (Art.45)**: the Commission finds the level of protection adequate and data flows freely. The EU-US Data Privacy Framework falls within this category, for self-certified US recipients.
- **Appropriate safeguards (Art.46)**: Standard Contractual Clauses where no adequacy decision exists; Binding Corporate Rules within a group.
- **Derogations (Art.49)**: occasional and necessary, available only where the first two instruments are unavailable. Not a standing mechanism.

Three implicit transfers are routinely overlooked: remote operations access to production databases, head-office engineers querying customer environments, and production data copied into test environments. **Access is a transfer**: support staff logging into customer instances from a third country require their own assessment and a DPA clause.

Code hosting alone is normally not a transfer: the source holds no personal data. The test is the object at issue, **code or data**. Pushing a sample containing real data, a log extract or a snapshot to an overseas CI system constitutes a transfer.

## Five Recurring Misconceptions

**"The AGPL is open source, so it is our DPA."** It specifies no purposes, retention periods, data categories, sub-processors or audit rights, and therefore cannot perform the work required by Art.28. A processor contract remains necessary: [DPA template](templates/dpa.en.md).

**"The code is public, so the data is anonymous."** Anonymity depends on whether re-identification is reasonably possible, not on repository visibility; hashed user identifiers are usually pseudonymous and remain in scope.

**"Upstream is our processor and should sign a DPA."** A maintainer determines neither the purposes nor the means and never accesses runtime data. The appropriate counterparties are the hosting, logging and email providers.

**"We only self-host, so the GDPR does not apply."** Art.3 governs the question: the offering of goods or services to EU data subjects, or the monitoring of their behaviour. Self-hosting for EU employees or customers falls within scope; location affects only the transfer analysis.

**"Erasure forces us to delete data from the code."** The objects differ: the AGPL requires delivery of code, the GDPR requires deletion of data. Conflict arises only where data is mixed into code; the remedy is separation: ship the source, keep the data out.

## Checklist

- [ ] Role per deployment model recorded (controller, processor, neither)
- [ ] Processor contract containing the Art.28 elements signed for each customer
- [ ] Sub-processor list obtainable; changes notified in advance
- [ ] No real personal data in the repository or its history; fixtures synthetic
- [ ] Pre-commit scanning covers secrets and data; a failed scan blocks the merge
- [ ] Privacy notice matches actual processing and can be traced to code
- [ ] Access, erasure and export paths tested end to end, including replicas
- [ ] Breach process has the 72-hour decision point and the customer path
- [ ] Transfers identified, including remote support; mechanism consistent with the DPA
- [ ] Records of processing (ROPA) updated with the real system inventory

Related documents: [DPA clauses](dpa-clause-guide.en.md), [privacy notice](templates/privacy-notice.en.md), [DPA template](templates/dpa.en.md), [incident notification](incident-notification.en.md), [privacy by design](privacy-by-design-agpl.en.md), [PIPL and open source](pipl-china-privacy.en.md).
