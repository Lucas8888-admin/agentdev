# GDPR and AGPL: Where They Actually Intersect

> Chinese original: [../gdpr-agpl-intersection.md](../gdpr-agpl-intersection.md).

AGPL-3.0 and the GDPR rarely meet in substance: one governs source code distribution, the other personal data processing. The risk is a role mismatch — assuming duties never owed, or escaping duties behind a license.

Three readers: enterprises self-hosting an AGPL project with EU users, operators running SaaS on one, counsel deciding whether upstream is your processor. The page answers who owns what, and which duty wins when they pull apart.

Short answer: the AGPL neither exempts you from the GDPR nor authorises processing; the GDPR neither forbids the AGPL nor treats open code as anonymous.

## Clearing the biggest misconception

The usual bad inference — "the code is on GitHub, so our data handling is transparent and needs no separate compliance work" — fails three times.

**A license is not a data processing agreement.** It constrains use and distribution, but names no purpose, retention period, data category, or sub-processor, and grants no right to process personal data. Lawful basis comes from contract, consent, or statute.

**Open source does not mean anonymous.** Publishing code shows the implementation, not that data is unidentifiable. An open-source system can still collect national ID numbers and keep them forever.

**Publishing is not consent.** Consent must be freely given, specific, informed, unambiguous (Art.4(11)), and withdrawable.

**The license settles who may read the code, the GDPR who may process the data. The two are orthogonal** — AGPL cleanliness never makes an unlawful collection lawful, nor does GDPR maturity discharge §13.

## Roles: controller, processor, upstream

Role drives every duty downstream. The test is "who determines the purposes and means", not "who owns the server".

| Role | Typical situation | Core duties | Common error |
|---|---|---|---|
| Controller | Enterprise self-hosting; employee and customer data | Lawful basis (Art.6), notice (Art.13/14), rights requests, ROPA (Art.30), breach notification (Art.33/34) | "Someone else wrote it, so someone else is liable" |
| Processor | SaaS on an AGPL project, processing end-user data for a customer | Instructions only, Art.28 contract, sub-processor list, assist on rights and breaches, delete or return | Naming itself controller in the notice — or the customer the processor |
| Upstream maintainer | Publishes code, runs no service, never touches production data | Normally none; a processor or controller only where it hosts a service or supports access | A customer demands a DPA upstream has nothing to sign and no duty to sign |
| Joint controller | Purposes determined with a partner (say, what analytics are for) | Art.26 arrangement allocating responsibility | Jointly determining purposes, signing only a processor contract |

Upstream is the most misunderstood row. A maintainer publishes code, not a processing service: it does not know who deploys, where, or whose data, and cannot execute an erasure. **No determination, no controller status** — unless it runs its own SaaS or reaches production data through support, and only for that.

Run SaaS on an AGPL project and you are the processor though not one line is yours: **code author and data processor can be different parties.**

## How the two sets of obligations interact

AGPL and GDPR duties aim at different objects but pull on each other.

| AGPL side | GDPR side | Conflict or complement | Handling |
|---|---|---|---|
| §13: source offered to network users | Art.5(1)(c) minimisation | Complementary: source is code, not runtime data | Exclude data files, seeds, log samples |
| §5(a): mark changes and dates | Art.30 records of processing | Partial overlap | Shows what changed; never replaces a ROPA |
| Source readable and auditable | Art.15 access, Art.20 portability | Complementary | Helps prove export and erasure paths exist; not a response |
| §6: source on distribution | Chapter V transfers | Usually no conflict | Distributing code is not a data transfer; transferring data is |
| Warranty disclaimer (§15/§16) | Art.32 security measures | No conflict, easily misread | A disclaimer does not remove your security duty |
| Commercial use permitted | Art.28 processor duties | No overlap | License covers commercial use; contract covers processing |
| Source may hold test data | Art.5(1)(f) integrity and confidentiality | Direct conflict | Real data never enters the repository |

Three rules, in order:

1. **Check the object.** Code duty → AGPL, data duty → GDPR. Never offset one against the other.
2. **On conflict, data protection wins.** Redact before delivery; §13 asks for Corresponding Source, not runtime data.
3. **When both cannot be met, leave evidence.** If an earlier bundle shipped real data, record the event and run the breach process; do not rewrite history quietly.

## No personal data in the source tree

One class of problem is neither licensing nor contract but breach: real user data in the repository — fixtures, seeds, demo dumps, debug residue.

**The AGPL does not forbid personal data in your source; the GDPR forbids processing without a lawful basis.** Real mobile numbers in a public repository are disclosure to the world with no basis — a breach, not a license defect.

Response order — the sequence matters:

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

Step 3 cannot wait for step 4. History rewriting takes time and the clock starts at awareness; teams clean for two days first.

The minimum defence: a pre-commit scan, plus a rule that fixtures hold synthetic data:

```bash
# Block at commit time (pre-commit hook or CI)
gitleaks protect --staged --redact
trufflehog filesystem ./testdata --only-verified

# Confirm fixtures hold no identifier in a real format
grep -rEn "[0-9]{11}|@[a-z0-9.-]+\.(com|cn|org)" ./testdata ./fixtures
```

That last line is a heuristic, not a substitute for review, but it catches the common slip of copying real data as a sample.

## Can data subject rights actually be delivered

Access, rectification, erasure, restriction, portability, objection: who implements them differs between self-hosting and SaaS.

| Right | Self-hosted | SaaS | Implementation note |
|---|---|---|---|
| Access (Art.15) | Enterprise answers directly | Provider assists the customer | A path exports everything held for one subject |
| Rectification (Art.16) | Enterprise answers directly | Provider exposes an admin interface | Corrections propagate to derived data |
| Erasure (Art.17) | Enterprise answers directly | Provider exposes an erasure interface | Covers replicas, backups, logs, analytics |
| Portability (Art.20) | Enterprise exports | Structured export offered | Machine-readable, fields documented |
| Restriction (Art.18) | A freeze mechanism | Tenant-level or subject-level freeze | A frozen record stays out of the normal path |

Self-hosted, you are the controller and requests land on you with no "ask the vendor" fallback. As a SaaS processor you assist, but the shape belongs in the Art.28 contract: deadlines, interface, charges, refusal.

Erasure is the right most easily reduced to a slogan; an executable one cuts five layers:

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

Backups are the layer most often skipped. Records cannot usually be rewritten one by one: record the erasure list, replay it on restore, and state the retention period in the contract. Claiming clean backups you lack is worse than stating the limitation.

## Cross-border transfers

Any flow from the EEA to a third country falls under Chapter V. Three instruments, in order of preference:

- **Adequacy decision (Art.45)** — the Commission finds protection adequate and data flows freely. The EU-US Data Privacy Framework sits here, for self-certified US recipients.
- **Appropriate safeguards (Art.46)** — Standard Contractual Clauses where no adequacy decision exists; Binding Corporate Rules within a group.
- **Derogations (Art.49)** — occasional, necessary, only where the first two are unavailable. Not a standing mechanism.

Three implicit transfers are routinely missed: remote operations access to production databases, head-office engineers querying customer environments, production data copied into test environments. **Access is a transfer** — support staff logging into customer instances from a third country need their own assessment and a DPA clause.

Code hosting alone is normally not a transfer: the source holds no personal data. The test is the object — **code or data**. Push a sample with real data, a log extract, or a snapshot to an overseas CI system and it is one.

## Five common misconceptions

**"The AGPL is open source, so it is our DPA."** It names no purposes, retention periods, data categories, sub-processors, or audit rights, so it cannot do Art.28's work. You still need a processor contract — [DPA template](templates/dpa.en.md).

**"The code is public, so the data is anonymous."** Anonymity turns on whether re-identification is reasonably possible, not repository visibility; hashed user IDs are usually pseudonymous and stay in scope.

**"Upstream is our processor and should sign a DPA."** A maintainer determines neither purposes nor means and never touches runtime data. The right counterparties are your hosting, logging, and email providers.

**"We only self-host, so the GDPR does not apply."** Art.3 decides: offering goods or services to EU data subjects, or monitoring their behaviour. Self-hosting for EU employees or customers is in scope; location changes only the transfer analysis.

**"Erasure forces us to delete data from the code."** Different objects: the AGPL wants code delivered, the GDPR wants data deleted. Conflict appears only when data is mixed into code; the fix is separation — ship the source, keep the data out.

## Checklist

- [ ] Role per deployment model recorded (controller, processor, neither)
- [ ] Processor contract with Art.28 elements signed per customer
- [ ] Sub-processor list obtainable, changes notified in advance
- [ ] No real personal data in the repository or its history; fixtures synthetic
- [ ] Pre-commit scanning covers secrets and data; a failed scan blocks the merge
- [ ] Privacy notice matches actual processing and traces to code
- [ ] Access, erasure, and export paths tested end to end, including replicas
- [ ] Breach process has the 72-hour decision point and the customer path
- [ ] Transfers identified, including remote support, mechanism matching the DPA
- [ ] Records of processing (ROPA) updated with the real system inventory

Related: [DPA clauses](dpa-clause-guide.en.md), [privacy notice](templates/privacy-notice.en.md), [DPA template](templates/dpa.en.md), [incident notification](incident-notification.en.md), [privacy by design](privacy-by-design-agpl.en.md), [PIPL and open source](pipl-china-privacy.en.md).
