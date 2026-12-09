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

**Key point**: "open source" is not a defined legal term in Chinese law. It has no
independent effect — the effect comes from a **copyright license contract**.

## Characterization: a copyright contract with a condition subsequent

```
1. Holder publishes code + license   →  offer
2. User downloads / uses / modifies  →  acceptance by conduct
3. Contract formed (no signature needed)
4. License conditions = conditions subsequent
5. Violation → condition fulfilled → license terminates automatically
6. Continued use without a license   →  copyright infringement
```

### Why it matters

| Dimension | If mere breach | As infringement |
|---|---|---|
| Cause of action | Contract | Copyright infringement |
| Remedies | Performance, liquidated damages | Injunction, damages, removal of effects, preliminary injunction |
| Burden of proof | Contract + breach | Ownership + access + substantial similarity + violation |
| Damages | Per contract | Actual loss / infringer's profit / license fee multiple / statutory |

### Format-contract nuance

Open source licenses are format contracts but do **not** trigger the "not
explained, therefore ineffective" rule, because: the terms are industry practice;
the licensor has already given up substantial copyright; users have ample
opportunity to read them. Users **cannot** argue "I didn't read the license."

## Key cases

### Digital Heaven v. Youzi (2019, Beijing High Court) — China's first GPL case

Three HBuilder plugins were copied into APICloud. Youzi argued the plugins were
GPL-bound because HBuilder used GPL code.

The court rejected it: the plugins sat in **separate folders** containing no GPL
license file, and the software root had none either. Youzi was ordered to stop and
pay **CNY 710,000** (first instance 1.25M + 210k costs; reduced on appeal).

**Takeaways**:
1. **Where the license file sits affects the copyleft scope.**
2. The appellate court avoided ruling on GPL's validity and decided on facts. It is
   **not** authority that GPL is unenforceable.
3. Plugin/main-program independence is a viable defense, but needs technical proof.

### Luohe v. Wanyou (Guangzhou IP Court) — first direct characterization

The author open-sourced VirtualApp under GPLv3 with an added "commercial use requires
purchase" notice, later removed the license and went closed. Wanyou shipped four
apps with substantially similar code, closed, paid.

Holdings:
1. **The author had no right to add a commercial-use restriction** to a GPLv3 project;
2. GPLv3 is a copyright contract with a condition subsequent;
3. Breach → automatic termination → continued use is **infringement**.

### Luohe v. Fengling — `(2021)最高法知民终2063号`

The Supreme People's Court confirmed GPL 3.0's legal effect: the conditions
(disclosing source, preserving notices) are **preconditions** of the grant, i.e.
conditions subsequent. Violation automatically terminates the license; subsequent
copying, modification, and distribution lose their legal basis and constitute
**infringement**.

This is the highest-level authority available and directly citable.

### Wangjing v. Yibang — `(2021)最高法知民终51号`

A developer's own breach of the GPL is a **breach of contractual obligation** and
does not affect the copyright protection of their original work. The "unclean hands"
defense fails.

### Summary

| Issue | Holding | Authority |
|---|---|---|
| Do open source licenses have legal effect? | Yes, as contracts | Luohe series |
| Breach or infringement? | Termination → infringement | `2063号` |
| Can you add "no commercial use"? | No, void | Luohe v. Wanyou |
| Does the author's own breach affect standing? | No | `51号` |
| What if the license file is misplaced? | Copyleft scope may fail | Digital Heaven v. Youzi |

## Ownership and registration

- General rule: the developer owns it.
- Works made for hire: the employer (Art. 13, Software Protection Regulations).
- Commissioned work: contract governs; absent a contract, the contractor.
- Joint work: jointly owned.

**Software copyright registration is prima facie evidence** and materially lowers the
evidentiary burden. Register core projects; keep complete development records.

### Multi-contributor risk

Without a CLA, copyright is jointly held: suing alone requires consent or proof of
being the main contributor, and **you cannot license commercially on your own**.
This is why this project requires a CLA.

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
| "Open source means free, so anything goes" | Open source is a license, not a waiver |
| "We didn't read the license" | Format terms bind; industry practice |
| "The plaintiff also violated it" | `(2021)最高法知民终51号` rejects this |
| "We only used it internally" | Must prove no distribution or external service |
| "We developed it independently" | Must produce independent-development evidence |
| "Functionally similar, code different" | Functional similarity is not infringement; needs forensic support |

### Forensic examination

Code identity examination is typically performed by bodies such as the IP Judicial
Appraisal Institute of the Ministry of Industry and Information Technology's Software
and Integrated Circuit Promotion Center. Cost: tens of thousands of CNY and months.

## Enterprise-specific requirements

1. **Multi-Level Protection Scheme (MLPS)** — using open source does not lower the requirement.
2. **Cross-border data** — Data Security Law and PIPL still apply.
3. **Supply chain security** — Cybersecurity Law Art. 22 requires conformity with national standards.
4. **Software legalization audits** — open source components must be traceable.
5. **State-owned enterprise procurement** — often requires SBOM and a compliance statement.

## Cross-border and export control

- Publicly available open source is generally outside export-control scope (US EAR
  has a corresponding exception), but **encryption functionality** may be restricted.
- China's Export Control Law covers certain technology exports; open source release
  is generally not a controlled export, except for state-secret-related technology.
- Projects involving cryptographic algorithms should consider the Cryptography Law.

## Seven misconceptions

1. **"Open source software has no copyright."** Wrong — open source exercises copyright.
2. **"Chinese courts don't recognize open source licenses."** Wrong — multiple rulings since 2019.
3. **"As long as I don't open-source my code, I'm not infringing."** Wrong — infringement
   turns on violating license conditions.
4. **"Adding 'no commercial use' to a GPL project works."** Wrong — held void.
5. **"If the plaintiff also violated it, I'm safe."** Wrong — `51号`.
6. **"Internal use requires open-sourcing."** Wrong — but "internal" is judged by legal
   entity, not network boundary.
7. **"Open source licenses are foreign and don't apply in China."** Wrong — applied as contracts.

## Practical advice

### For users
1. Maintain an SBOM and license inventory.
2. Add license checks to CI.
3. Include compliance assessment in release reviews.
4. Check contracts for conflicts before signing.
5. When unsure, buy a license.

### For holders
1. **Put the license file in the right place** — the Digital Heaven lesson.
2. Register the copyright.
3. Keep complete development records.
4. Use a CLA to concentrate copyright.
5. Send a notice first, allowing the cure window under Section 8.
