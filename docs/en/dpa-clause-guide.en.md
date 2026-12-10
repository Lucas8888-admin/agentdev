# Data Processing Agreement: Clause-by-Clause Guide

> Chinese original: [../dpa-clause-guide.md](../dpa-clause-guide.md).

A DPA writes "the customer hands you personal data to process" into enforceable obligations. It is not decoration: when something goes wrong, this document decides who pays and whether you can reach a subprocessor. Readers: product and delivery teams signing DPAs, and counsel reviewing the other side's paper.

The structure follows GDPR Art.28(3), the most common skeleton. China's PIPL Art.21 imposes similar requirements for entrusted processing, so one set of clauses serves both — but governing law and cross-border transfers must be written separately.

A DPA covers data, never source code; blending them is the commonest structural error here.

## When you need a DPA

The only test: do you process someone else's personal data on their instructions? License, open-source status and hosting location are irrelevant.

| Situation | DPA? | Why |
|---|---|---|
| SaaS where customers store employee or end-user data | Yes | You are the processor, they the controller; Art.28(3) mandates it |
| Customer self-hosts; you ship a binary, image or installer | No | Data never leaves their environment |
| Remote support with login to their production | Depends | Access to personal data needs one, at minimum confidentiality plus an access log annex |
| Internal system on AGPL software, data in-house | No | You are the controller; no second party |
| You are the controller outsourcing operations to a cloud provider | Yes, between you and them | They become your processor |
| Only anonymized or aggregate statistics | Usually no | If you can prove it cannot be re-identified |
| A migration where a copy lands on your side | Yes | A few hours of storage is still processing |

### "It's open source, so we don't sign"

Licences govern copying, modification, distribution and network use of **software**; a DPA governs processing of **data**. AGPL-3.0 never mentions personal data: using it does not waive processor duties, and signing a DPA does not reduce source obligations.

The line is deployment shape, not license:

```text
customer self-hosts the AGPL product    → data stays with them, no DPA; distribution still triggers §4/§6
you host the same product as SaaS       → data enters your data centre, DPA applies; §13 applies
embedded in your closed product         → DPA if you process customer data; distribution duties too
```

Same product, three shapes, two independent obligation sets. Ask not "what license is this" but "has the data left the customer's control".

Three questions settle the role: who decides the purpose, who the means, who answers to the data subject. Customer: processor. You: controller, needing a privacy notice. Both, for their own purposes: joint controllers.

## The DPA and the license

| Dimension | DPA | AGPL-3.0 |
|---|---|---|
| Governs | Personal data processing | Copying, modification, distribution, network use |
| Parties | Customer (controller) and you (processor) | Copyright holder and every downstream recipient |
| Trigger | Processing someone else's personal data | Distribution, or offering the program over a network (§13) |
| Breach | Damages, regulatory fines, claims by data subjects | Copyright infringement, forced disclosure, terminated rights |
| Who can waive it | Only law or a regulator | Only the copyright holder, via a commercial license |

### A DPA must not become an extra license restriction

AGPL §7 permits narrow additional terms (attribution, trademarks, disclaimers, indemnities), never restrictions on use. "No reverse engineering", "no redistribution", "not for competing products" may be valid contract terms, but they bind your commercial relationship and **cannot override the rights AGPL grants downstream**; packaged as "conditions of software use", they risk being read as extra restrictions.

Separate software terms from data terms, and state that the agreement does not vary open-source license rights.

### Where they collide

- **Confidentiality versus §13.** Source code is not the customer's confidential information; §13 requires it for network users. If customer data is embedded, sanitize rather than refuse to supply.
- **Deletion versus archiving.** The DPA deletes data 30 days after termination; the AGPL keeps source available downstream. Different objects, no conflict; state the periods separately.

## The twelve core clauses

Each row maps to an Art.28(3) item or a practical necessity.

| # | Clause | Must say | Common failure |
|---|---|---|---|
| 1 | Subject and duration | Scope, start and end, relation to the main contract | Duration ends with the contract but retention outlives it |
| 2 | Nature and purpose | Enumerate operations (storage, transmission, backup, analysis) and purposes | "To provide the service" misses later log analysis |
| 3 | Data types and subjects | Categories plus whether special categories apply | "Business data" cannot bound a breach |
| 4 | Controller instructions | Written instructions govern; no purpose change | No "oral instructions void", so sales promised a use by phone |
| 5 | Processor obligations | Process only on instruction, assist, notify, no onward disclosure | Missing "no reuse for own purposes" |
| 6 | Confidentiality | Who has access, the commitment, survival | Covers employees only, not contractors |
| 7 | Security measures | A concrete list or annex (encryption, access control, logs) | "Reasonable measures" is unverifiable |
| 8 | Subprocessors | Authorization, list, notice, back-to-back duties, liability | "May use subprocessors" without back-to-back terms |
| 9 | Assistance | Data subject requests, DPIAs, breach notice: how and by when | "Will assist" without deadlines or cost rules |
| 10 | Deletion and return | Method, deadline, proof, backup exception | Promises deletion backups cannot deliver |
| 11 | Audit rights | Method (questionnaire, report, on-site), frequency, notice | Unlimited on-site audits nobody can service |
| 12 | Cross-border transfers | Path, legal basis, supplementary safeguards | "May transfer internationally", no SCCs or consent |

### Clause notes

- **1.** Make operations an enumerable list. Three periods matter: agreement, processing, retention; the last two are stretched by tax law or limitation periods.
- **2.** Detailed enough to tell when you overstep. Hosting covers provision, maintenance, support, billing, security; "product improvement" is separate and opt-in.
- **3.** Categories, not a full field list, but include indirect identifiers (IP, device ID, log user ID). State yes or no for special categories.
- **4.** Specify the form (ticket, email, annex), when instructions take effect, and the right to refuse manifestly unlawful ones and notify — otherwise you cannot refuse.
- **5.** Three negatives: no purpose change, no reuse for your own purposes, no third-party disclosure. Compelled disclosure needs prior notice unless law forbids it.
- **6.** Covers employees, contractors, interns, temporary operators. Duties survive the relationship and bind to access control: no production access before a signed agreement.
- **7.** A checkable table: encryption in transit and at rest, least privilege, log retention, patch deadlines. "Industry standard" is nothing.
- **8.** List, notice, back-to-back duties, full processor liability; see below.
- **9.** Give each of the three a deadline: data subject requests usually 5–10 working days, DPIA support within a reasonable period, breach notice "immediately, no later than X hours".
- **10.** Default (delete or return), format, deadline (say 30 days), proof (written confirmation or log extract), backup exception.
- **11.** Tiered: questionnaire, then third-party report, then on-site in an environment you designate, with notice, frequency caps, scope, cost rules.
- **12.** Name the storage region, whether data leaves it, and the basis (adequacy decision, SCCs, assessment, standard contract, certification). Not a unilateral call.

## Subprocessor notification

Subprocessors are where a DPA rots: three at signature, twelve later, customer never told.

| Model | How it works | Advantage | Cost |
|---|---|---|---|
| General authorization | Customer pre-approves a class; you keep a public list, notify changes | Scales with cloud reality | Weak control, saved by the right to object |
| Specific authorization | Written consent per subprocessor | Strong control | Every change needs a signature |
| Hybrid | General for infrastructure, specific for sensitive or cross-border | Efficiency and control | Complex text, classified list |

1. **Initial list**: name, location, what they process.
2. **Change notice**: advance notice, typically 15–30 days; urgent swaps afterwards with reasons.
3. **Right to object**: on reasonable grounds within the notice period; if it stands, terminate the service and refund prepaid fees. A right without an exit is no right.
4. **Liability**: GDPR Art.28(4) makes the processor fully liable for a subprocessor's failures; direct contracting does not displace it.

Back-to-back terms must be real: nothing agreed with a subprocessor may be weaker than what you promised the customer — security, breach deadlines, audit cooperation, cross-border limits. The usual failure is breach notification: you promised 24 hours, the provider offers "reasonable time", you absorb the gap.

## Audit rights and confidentiality

Customers want to audit; you must protect other customers' data. The answer is tiers: questionnaire, reports, then an on-site visit in an environment you control. See [audit rights and privacy](audit-vs-privacy.en.md).

Write into the DPA: at most one on-site audit per year unless a confirmed incident occurs; 30 days' notice; scope limited to systems and records relevant to this processing; auditors sign confidentiality agreements and copy no other customer's data.

## Disposal after termination

Bad termination clauses end with "the data lived on in backups for three years".

**Proof of deletion**: written confirmation plus execution records (time, scope, who ran it). Never promise "irrecoverable destruction" unless you degas media; call logical deletion logical deletion.

**Backup residue**: point-deletion from every backup is expensive and often impossible. Say: primary storage deleted within 30 days, backups expire on rotation (state the longest cycle, say 90 days).

**Statutory retention**: accounting, contracts and litigation evidence may need longer. Write "except where law requires it, and then under all obligations here".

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
- [ ] Purposes enumerated; "product improvement" separate and opt-in
- [ ] Data types include indirect identifiers; special categories stated
- [ ] Subprocessor list attached, with notice period, objection right, exit route
- [ ] Every subprocessor has back-to-back terms; breach deadlines no weaker
- [ ] Security measures are a checkable list or annex, not "reasonable"
- [ ] Audit rights tiered, with notice, frequency cap, confidentiality
- [ ] Disposal covers deadlines, backup exception, statutory retention, written proof
- [ ] Cross-border basis explicit (adequacy, SCCs, assessment, contract) and consistent with the notice
- [ ] Text states it does not vary open-source license rights; software and data terms separated

Related: [DPA template](templates/dpa.en.md), [GDPR and AGPL](gdpr-agpl-intersection.en.md).
