# Open Source Compliance under Chinese Law (English)

> Chinese original: [../china-law.md](../china-law.md). Not legal advice.

## Legal framework

| Law | Relevance |
|---|---|
| Copyright Law of the PRC | Software is a protected work; licensing is an exercise of copyright |
| Regulations on Computer Software Protection | Specific software copyright rules |
| Civil Code (Contract Part) | Open source licenses are characterized as contracts |
| Anti-Unfair Competition Law | Trade secrets, confusing conduct |
| Trademark Law | Protection of project names |
| Cybersecurity Law / Data Security Law | Open source does not exempt data-security duties |

**Key point**: "open source" is not a defined legal term in Chinese law and has no
independent effect; the effect derives from a **copyright license contract**.

## Characterization: a copyright contract with a condition subsequent

```
1. Holder publishes code + license   →  offer
2. User downloads / uses / modifies  →  acceptance by conduct
3. Contract formed (no signature needed)
4. License conditions = conditions subsequent
5. Violation → condition fulfilled → license terminates automatically
6. Continued use without a license   →  copyright infringement
```

### Significance of the characterization

| Dimension | If mere breach | As infringement |
|---|---|---|
| Cause of action | Contract | Copyright infringement |
| Remedies | Performance, liquidated damages | Injunction, damages, removal of effects, preliminary injunction |
| Burden of proof | Contract + breach | Ownership + access + substantial similarity + violation |
| Damages | Per contract | Actual loss / infringer's profit / license fee multiple / statutory |

### Format-contract considerations

Open source licenses are format contracts but do **not** trigger the "not explained,
therefore ineffective" rule, for three reasons: the terms reflect industry practice;
the licensor has already relinquished substantial copyright; and users have ample
opportunity to read them. Users **cannot** plead that the license was not read.

## Key cases

### Digital Heaven v. Youzi (2019, Beijing High Court): China's first GPL case

Three HBuilder plugins were copied into APICloud. Youzi argued that the plugins were
GPL-bound because HBuilder used GPL code.

The court rejected the argument: the plugins sat in **separate folders** containing no
GPL license file, and the software root contained none either. Youzi was ordered to
cease the conduct and to pay **CNY 710,000** (first instance 1.25M plus 210k costs;
reduced on appeal).

**Takeaways**:
1. **The location of the license file affects the copyleft scope.**
2. The appellate court avoided ruling on GPL's validity and decided on the facts. It
   is **not** authority that GPL is unenforceable.
3. Plugin/main-program independence is a viable defense, but requires technical proof.

### Luohe v. Wanyou (Guangzhou IP Court): first direct characterization

The author open-sourced VirtualApp under GPLv3 with an added notice requiring purchase
for commercial use, subsequently removed the license and moved to closed distribution.
Wanyou shipped four applications containing substantially similar code, closed the
source, and paid.

Holdings:
1. **The author had no right to add a commercial-use restriction** to a GPLv3 project;
2. GPLv3 is a copyright contract with a condition subsequent;
3. Breach → automatic termination → continued use is **infringement**.

### Luohe v. Fengling — `(2021)最高法知民终2063号`

The Supreme People's Court confirmed GPL 3.0's legal effect: the conditions (disclosing
source, preserving notices) are **preconditions** of the grant, i.e. conditions
subsequent. Violation automatically terminates the license; subsequent copying,
modification, and distribution lose their legal basis and constitute **infringement**.

This constitutes the highest-level authority available and is directly citable.

### Wangjing v. Yibang — `(2021)最高法知民终51号`

A developer's own breach of the GPL is a **breach of contractual obligation** and does
not affect the copyright protection of that developer's original work. The "unclean
hands" defense fails.

### Summary

| Issue | Holding | Authority |
|---|---|---|
| Do open source licenses have legal effect? | Yes, as contracts | Luohe series |
| Breach or infringement? | Termination → infringement | `2063号` |
| Can "no commercial use" be added? | No, void | Luohe v. Wanyou |
| Does the author's own breach affect standing? | No | `51号` |
| What if the license file is misplaced? | Copyleft scope may fail | Digital Heaven v. Youzi |

## Ownership and registration

- General rule: copyright vests in the developer.
- Works made for hire: the employer (Art. 13, Software Protection Regulations).
- Commissioned work: the contract governs; absent a contract, the contractor.
- Joint work: jointly owned.

**Software copyright registration is prima facie evidence** and materially lowers the
evidentiary burden. Registration of core projects and retention of complete
development records are advisable.

### Multi-contributor risk

Without a CLA, copyright is jointly held: an action brought by one holder requires the
consent of the others or proof of main-contributor status, and **a single holder
cannot grant a commercial license independently**. This is why this project requires
a CLA.

## Evidence

### What the holder must prove

| Element | Evidence |
|---|---|
| Ownership | Registration certificate, git history, design docs, attribution |
| Access | Download/access logs, public availability |
| Substantial similarity | Forensic report, code comparison |
| Violation of conditions | No source provided, notices removed, added restrictions |
| Damages | Infringer's profit, license fee benchmark, enforcement costs |

### Common defenses and responses

| Defense | Response |
|---|---|
| "Open source means free, so no conditions apply" | Open source is a license, not a waiver |
| "The license was not read" | Format terms bind; industry practice |
| "The plaintiff also violated it" | `(2021)最高法知民终51号` rejects this |
| "We only used it internally" | Must prove no distribution or external service |
| "We developed it independently" | Must produce independent-development evidence |
| "Functionally similar, code different" | Functional similarity is not infringement; needs forensic support |

### Forensic examination

Code identity examination is typically performed by bodies such as the IP Judicial
Appraisal Institute of the Ministry of Industry and Information Technology's Software
and Integrated Circuit Promotion Center. Cost: tens of thousands of CNY and several
months.

## Enterprise-specific requirements

1. **Multi-Level Protection Scheme (MLPS)** — the use of open source does not lower the requirement.
2. **Cross-border data** — the Data Security Law and PIPL continue to apply.
3. **Supply chain security** — Cybersecurity Law Art. 22 requires conformity with national standards.
4. **Software legalization audits** — open source components must be traceable.
5. **State-owned enterprise procurement** — SBOM and a compliance statement are often required.

## Cross-border and export control

- Publicly available open source is generally outside export-control scope (the US EAR
  contains a corresponding exception), but **encryption functionality** may be
  restricted.
- China's Export Control Law covers certain technology exports; open source release is
  generally not a controlled export, except for state-secret-related technology.
- Projects involving cryptographic algorithms should consider the Cryptography Law.

## Seven misconceptions

1. **"Open source software has no copyright."** Wrong — open source exercises copyright.
2. **"Chinese courts do not recognize open source licenses."** Wrong — multiple rulings since 2019.
3. **"Provided the code is not open-sourced, there is no infringement."** Wrong —
   infringement turns on violation of the license conditions.
4. **"Adding 'no commercial use' to a GPL project works."** Wrong — held void.
5. **"If the plaintiff also violated it, I am safe."** Wrong — `51号`.
6. **"Internal use requires open-sourcing."** Wrong — but "internal" is judged by legal
   entity, not by network boundary.
7. **"Open source licenses are foreign and do not apply in China."** Wrong — they are
   applied as contracts.

## Practical advice

### For users
1. An SBOM and license inventory should be maintained.
2. License checks should be added to CI.
3. Compliance assessment should be included in release reviews.
4. Contracts should be checked for conflicts before signing.
5. Where the position is uncertain, a license should be obtained.

### For holders
1. **The license file should be placed correctly** — the Digital Heaven lesson.
2. The copyright should be registered.
3. Complete development records should be retained.
4. A CLA should be used to concentrate copyright.
5. A notice should be sent first, allowing the cure window under Section 8.
