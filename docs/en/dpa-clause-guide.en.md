# Data Processing Agreement: Clause-by-Clause Guide

> Chinese original: [../dpa-clause-guide.md](../dpa-clause-guide.md).

A DPA converts the arrangement under which the customer provides personal data for processing into enforceable obligations. It is not decorative: when a failure occurs, this document determines who bears the cost and whether the processor can reach a subprocessor. Readers: product and delivery teams that sign DPAs, and counsel reviewing the counterparty's draft.

The structure follows GDPR Art.28(3), the most common skeleton. PIPL Art.21 of China imposes comparable requirements for entrusted processing, so a single set of clauses serves both regimes, but governing law and cross-border transfers must be drafted separately.

A DPA covers data and never source code; conflating the two is the most common structural error in this area.

## Circumstances requiring a DPA

The sole test is whether personal data belonging to another party is processed on that party's instructions. License, open-source status, and hosting location are irrelevant.

| Situation | DPA? | Why |
|---|---|---|
| SaaS where customers store employee or end-user data | Yes | The provider is the processor and the customer the controller; Art.28(3) mandates it |
| Customer self-hosts; the supplier ships a binary, image, or installer | No | Data never leaves the customer's environment |
| Remote support with login to the customer's production | Depends | Access to personal data requires one, at minimum confidentiality and an access log annex |
| Internal system on AGPL software, data held in-house | No | The organisation is the controller; no second party exists |
| The organisation is the controller and outsources operations to a cloud provider | Yes, between the two parties | The provider becomes the processor |
| Only anonymized or aggregate statistics | Usually no | Where non-re-identifiability can be demonstrated |
| A migration in which a copy lands on the supplier's side | Yes | A few hours of storage is still processing |

### The misconception that open source removes the need to sign

Licences govern the copying, modification, distribution, and network use of **software**; a DPA governs the processing of **data**. AGPL-3.0 does not mention personal data: its use does not waive processor duties, and the signature of a DPA does not reduce source obligations.

The distinguishing factor is deployment shape, not license:

```text
customer self-hosts the AGPL product    → data stays with them, no DPA; distribution still triggers §4/§6
you host the same product as SaaS       → data enters your data centre, DPA applies; §13 applies
embedded in your closed product         → DPA if you process customer data; distribution duties too
```

One product, three shapes, two independent sets of obligations. The relevant question is not which license applies but whether the data has left the customer's control.

Three questions settle the role: which party determines the purpose, which party determines the means, and which party answers to the data subject. The customer is the processor. The supplier is the controller, and requires a privacy notice. Where both parties determine purposes for their own ends, they are joint controllers.

## The DPA and the license

| Dimension | DPA | AGPL-3.0 |
|---|---|---|
| Governs | Personal data processing | Copying, modification, distribution, network use |
| Parties | Customer (controller) and supplier (processor) | Copyright holder and every downstream recipient |
| Trigger | Processing someone else's personal data | Distribution, or offering the program over a network (§13) |
| Breach | Damages, regulatory fines, claims by data subjects | Copyright infringement, forced disclosure, terminated rights |
| Who can waive it | Only law or a regulator | Only the copyright holder, via a commercial license |

### A DPA must not become an extra license restriction

AGPL §7 permits narrow additional terms (attribution, trademarks, disclaimers, indemnities) and never restrictions on use. Clauses prohibiting reverse engineering, redistribution, or use for competing products may be valid contract terms, but they bind the commercial relationship and **cannot override the rights that the AGPL grants downstream**; where packaged as conditions of software use, they risk being read as additional restrictions.

Software terms should be separated from data terms, and the agreement should state that it does not vary open-source license rights.

### Points of collision

- **Confidentiality versus §13.** Source code is not the customer's confidential information, and §13 requires it for network users. Where customer data is embedded, the code should be sanitized rather than withheld.
- **Deletion versus archiving.** The DPA provides for deletion of data 30 days after termination, while the AGPL keeps source available downstream. The objects differ, so no conflict arises, provided the periods are stated separately.

## The twelve core clauses

Each row corresponds to an Art.28(3) item or to a practical necessity.

| # | Clause | Must say | Common failure |
|---|---|---|---|
| 1 | Subject and duration | Scope, start and end, relation to the main contract | Duration ends with the contract, but retention outlives it |
| 2 | Nature and purpose | Enumerate operations (storage, transmission, backup, analysis) and purposes | The phrase to provide the service omits subsequent log analysis |
| 3 | Data types and subjects | Categories plus whether special categories apply | Business data cannot bound a breach |
| 4 | Controller instructions | Written instructions govern; no purpose change | No provision voiding oral instructions, so a use was promised by telephone |
| 5 | Processor obligations | Process only on instruction, assist, notify, no onward disclosure | No provision prohibiting reuse for the processor's own purposes |
| 6 | Confidentiality | Who has access, the commitment, survival | Covers employees only, not contractors |
| 7 | Security measures | A concrete list or annex (encryption, access control, logs) | Reasonable measures is unverifiable |
| 8 | Subprocessors | Authorization, list, notice, back-to-back duties, liability | May use subprocessors, without back-to-back terms |
| 9 | Assistance | Data subject requests, DPIAs, breach notice: how and by when | Will assist, without deadlines or cost rules |
| 10 | Deletion and return | Method, deadline, proof, backup exception | Promises of deletion that backups cannot deliver |
| 11 | Audit rights | Method (questionnaire, report, on-site), frequency, notice | Unlimited on-site audits that cannot be staffed |
| 12 | Cross-border transfers | Path, legal basis, supplementary safeguards | May transfer internationally, without SCCs or consent |

### Notes on individual clauses

- **1.** Operations should form an enumerable list. Three periods are material: agreement, processing, and retention; the last two are extended by tax law or by limitation periods.
- **2.** The description must be detailed enough to identify when the processor exceeds its mandate. Hosting covers provision, maintenance, support, billing, and security; product improvement is separate and opt-in.
- **3.** Categories suffice rather than a full field list, but indirect identifiers (IP address, device ID, log user ID) must be included. Special categories are stated affirmatively or negatively.
- **4.** The form (ticket, email, annex), the point at which instructions take effect, and the right to refuse manifestly unlawful instructions and to notify must be specified; otherwise refusal is not available.
- **5.** Three prohibitions apply: no change of purpose, no reuse for the processor's own purposes, and no disclosure to third parties. Compelled disclosure requires prior notice unless the law forbids it.
- **6.** The obligation extends to employees, contractors, interns, and temporary operators. The duties survive the relationship and are tied to access control: no production access before a signed agreement.
- **7.** A checkable table is required: encryption in transit and at rest, least privilege, log retention, and patch deadlines. The phrase industry standard establishes nothing.
- **8.** List, notice, back-to-back duties, and full processor liability; see below.
- **9.** Each of the three requires a deadline: data subject requests usually 5–10 working days, DPIA support within a reasonable period, and breach notice immediately and no later than X hours.
- **10.** Default (deletion or return), format, deadline (for example 30 days), proof (written confirmation or a log extract), and the backup exception.
- **11.** Tiered: a questionnaire, then a third-party report, then an on-site visit in an environment designated by the supplier, subject to notice, frequency caps, scope, and cost rules.
- **12.** The storage region, whether data leaves it, and the basis (adequacy decision, SCCs, assessment, standard contract, certification) must be named. This is not a unilateral determination.

## Subprocessor notification

Subprocessors are the point at which a DPA deteriorates: three at signature, twelve later, and the customer never informed.

| Model | How it works | Advantage | Cost |
|---|---|---|---|
| General authorization | Customer pre-approves a class; the processor maintains a public list and notifies changes | Scales with cloud reality | Weak control, mitigated by the right to object |
| Specific authorization | Written consent per subprocessor | Strong control | Every change needs a signature |
| Hybrid | General for infrastructure, specific for sensitive or cross-border | Efficiency and control | Complex text, classified list |

1. **Initial list**: name, location, and the processing performed.
2. **Change notice**: advance notice, typically 15–30 days; urgent substitutions are notified afterwards with reasons.
3. **Right to object**: exercised on reasonable grounds within the notice period; where the objection stands, the service is terminated and prepaid fees are refunded. A right without an exit is not a right.
4. **Liability**: GDPR Art.28(4) makes the processor fully liable for a subprocessor's failures; direct contracting does not displace that liability.

Back-to-back terms must be substantive: no arrangement with a subprocessor may be weaker than the commitment given to the customer in respect of security, breach deadlines, audit cooperation, or cross-border limits. The usual failure concerns breach notification: the processor has committed to 24 hours, the provider offers a reasonable time, and the processor absorbs the difference.

## Audit rights and confidentiality

Customers wish to audit, while the processor must protect the data of other customers. The solution is tiering: a questionnaire, then reports, then an on-site visit in an environment controlled by the processor. See [audit rights and privacy](audit-vs-privacy.en.md).

The DPA should provide that at most one on-site audit is conducted per year unless a confirmed incident occurs; that 30 days' notice is given; that scope is limited to systems and records relevant to the processing in question; and that auditors sign confidentiality agreements and copy no other customer's data.

## Disposal of data after termination

Defective termination clauses conclude with data surviving in backups for three years.

**Proof of deletion**: written confirmation together with execution records (time, scope, and the operator). Irrecoverable destruction should never be promised unless the media are degaussed; logical deletion should be described as logical deletion.

**Backup residue**: point deletion from every backup is expensive and frequently impossible. The clause should state that primary storage is deleted within 30 days and that backups expire on rotation, with the longest cycle stated, for example 90 days.

**Statutory retention**: accounting records, contracts, and litigation evidence may require longer periods. The clause should read except where the law requires otherwise, and in that case subject to all obligations set out here.

```text
Post-termination timeline (example; adjust to contract)
D+0    stop processing, revoke accounts and access credentials
D+7    export and deliver customer data in a machine-readable format
D+30   delete primary storage and derived copies (indexes, caches, analytics)
D+90   backups expire on rotation; no restoration meanwhile
D+90   issue written confirmation of deletion
```

## Checklist

- [ ] Role confirmed (processor, controller, joint controller), in writing
- [ ] All twelve items covered, each traceable to a clause
- [ ] Purposes enumerated; product improvement separate and opt-in
- [ ] Data types include indirect identifiers; special categories stated
- [ ] Subprocessor list attached, with notice period, objection right, exit route
- [ ] Every subprocessor has back-to-back terms; breach deadlines no weaker
- [ ] Security measures are a checkable list or annex, not merely reasonable
- [ ] Audit rights tiered, with notice, frequency cap, confidentiality
- [ ] Disposal covers deadlines, backup exception, statutory retention, written proof
- [ ] Cross-border basis explicit (adequacy, SCCs, assessment, contract) and consistent with the notice
- [ ] Text states it does not vary open-source license rights; software and data terms separated

Related pages: [DPA template](templates/dpa.en.md), [GDPR and AGPL](gdpr-agpl-intersection.en.md).
