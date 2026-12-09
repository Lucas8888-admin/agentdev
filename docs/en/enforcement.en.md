# Breach & Enforcement (English)

> What happens when AGPL-3.0 is violated, Chinese case law, and how to respond
> if you receive a notice. Not legal advice.
> Chinese original: [../enforcement.md](../enforcement.md).

## Legal characterization

Chinese courts treat GPL/AGPL as a **copyright license contract with a condition
subsequent**:

```
Holder publishes code + license  →  offer
User copies/modifies/distributes →  acceptance by conduct
User complies with conditions    →  valid license
User violates conditions         →  condition fulfilled, license terminates
Continued use after termination  →  no legal basis → copyright infringement
```

**Why this matters**: the holder can sue for **infringement**, not merely breach
of contract, and can seek:

- injunction (stop distributing / stop the service)
- removal of effects (public statement)
- damages (including enforcement costs)
- preliminary injunction (behavior preservation)

| Dimension | Ordinary breach | Open source license breach |
|---|---|---|
| Written contract needed | Yes | **No** — use is acceptance |
| Legal basis | Contract | Contract + copyright infringement |
| Remedies | Performance, damages | Injunction, damages, removal of effects |
| Burden of proof | Contract + breach | Ownership + access + substantial similarity + violation |

## Chinese case law

### Digital Heaven v. Youzi (2019, Beijing High Court)

**China's first GPL case.**

- HBuilder contained three plugins; Youzi's APICloud used identical source.
- Youzi argued that since HBuilder used GPL code, the plugins were also GPL-bound
  and free to use.
- The court rejected the defense: the three plugins sat in **separate folders**
  containing **no GPL license file**, and the software root had none either, so
  the plugins could not be held GPL-bound.
- Youzi was ordered to stop and pay **CNY 710,000** (first instance: 1.25M + 210k
  costs; reduced on appeal).

**Takeaways**:
1. **Where you place the license file affects the scope of copyleft.**
2. The appellate court avoided ruling on GPL's validity and decided on facts.
   It is **not** authority that GPL is unenforceable.
3. Plugin/main-program independence is a viable defense, but needs technical proof.

### Luohe v. Wanyou (Guangzhou IP Court)

**First decision to characterize GPLv3 directly.**

- The author open-sourced VirtualApp under GPLv3 with an added "commercial use
  requires purchase" notice, then removed the license and went closed.
- Wanyou shipped four apps using substantially similar code, closed-source, paid.
- Holdings:
  1. **The author had no right to add a commercial-use restriction** to a GPLv3
     project;
  2. GPLv3 is a copyright contract with a condition subsequent;
  3. Breach → license terminates automatically → continued use is **infringement**.

**Takeaways**:
1. You cannot bolt "no commercial use" onto AGPL/GPL — it is void. If you want
   non-commercial terms, use a license that itself prohibits commercial use, or
   don't open-source.
2. The "termination → infringement" chain is established in China.

### Luohe v. Fengling — `(2021)最高法知民终2063号`

**The Supreme People's Court confirms GPL 3.0's legal effect.**

GPL 3.0's conditions (disclosing source, preserving notices) are **preconditions**
of the grant, i.e. conditions subsequent. Violation automatically terminates the
license between licensor and licensee; subsequent copying, modification, and
distribution lose their legal basis and constitute **infringement**.

**Takeaway**: the highest-level authority available; directly citable.

### Wangjing v. Yibang — `(2021)最高法知民终51号`

**"Unclean hands" defense rejected.**

A developer's own breach of the GPL is a **breach of contractual obligation** and
does not affect the copyright protection of their original work.

**Takeaway**: you cannot argue that the original author's own violation strips them
of standing. Copyright legitimacy rests on original expression, not on compliance
status.

### Summary

| Issue | Holding | Authority |
|---|---|---|
| Do open source licenses have legal effect? | Yes, as contracts | Luohe series |
| Breach or infringement? | Termination → infringement | `2063号` |
| Can you add "no commercial use" to GPL? | No, void | Luohe v. Wanyou |
| Does the author's own breach affect standing? | No | `51号` |
| What if the license file is misplaced? | Copyleft scope may fail | Digital Heaven v. Youzi |

## How holders discover violations

| Method | Detail |
|---|---|
| **Binary string scanning** | Search distributed binaries/firmware for copyright headers, function names, error strings |
| **Dependency manifests** | Public SBOMs, lockfiles, image layer analysis |
| **Website and docs** | Tech stack pages, architecture diagrams, job postings |
| **Frontend bundles** | Residual module names, sourcemaps |
| **Marketing** | "Built on X" claims, case studies |
| **Behavioral fingerprints** | Output formats, error text, UI details matching upstream |
| **Community reports** | Competitors, former employees, users |
| **Proactive audits** | Periodic sweeps of target industries |

**Conclusion**: closed source is not invisibility. If the product is externally
visible, discovery probability rises over time.

## Enforcement paths

| Path | Cost | Speed | Effect |
|---|---|---|---|
| Direct contact | Very low | Fast | Resolves most cases |
| Platform complaint | Low | Medium | Takes down repos/apps |
| Demand letter | Medium | Medium | Pressure toward settlement |
| Civil litigation | High | Slow (1–3 years) | Damages + injunction |
| Preliminary injunction | Medium-high | Fast | Immediate service shutdown |
| Administrative complaint | Low | Medium | Trademark / unfair competition |

**Reality**: most enforcement ends at the contact or demand-letter stage.

## If you receive a notice

### 1. Stop the violation immediately
Stop distributing, stop the service, or publish the source. Section 8's cure
window applies to **first** violations — miss it and it's gone.

### 2. Preserve evidence
- When and how you received the notice
- When and how you cured (timestamps, screenshots, deployment logs)
- Any prior compliance assessment records

### 3. Scope the problem
- Which section was violated: 5, 6, or 13?
- Which products, versions, customers?
- Any knock-on effects (same code used in other products)?

### 4. Choose a path

| Situation | Path |
|---|---|
| Small scope, can open-source | Open-source, preserve evidence, reply in writing |
| Cannot open-source (trade secrets, customer contracts) | Negotiate a commercial license; stop the violating use |
| Believe there is no violation | Respond in writing with the specific sections and architecture rationale |
| Damage already done | Seek settlement early; avoid litigation |

### 5. Do not

- ❌ Pretend you didn't receive it (forfeits the cure window)
- ❌ Delete repos, history, or evidence (may be an aggravating factor)
- ❌ Blame a contractor or an employee (corporate liability does not transfer)
- ❌ Expand usage while under notice

## Prevention beats enforcement

For users:
1. Put SBOM generation in the build pipeline.
2. Put license checks in CI.
3. Put compliance assessment in the release review.
4. **When unsure, buy a license** — usually far cheaper than an incident.

For holders:
1. **Put the license file in the right place** — the Digital Heaven lesson.
2. Keep complete development records (git history, timestamps) as ownership evidence.
3. Use a CLA to concentrate copyright, or you cannot license commercially.
4. **Monitor the source endpoint** — the obligation is continuing.

## References

- Copyright Law of the PRC
- Regulations on Computer Software Protection
- GNU AGPL-3.0 text and FAQ: <https://www.gnu.org/licenses/agpl-3.0.html>
- SPC `(2021)最高法知民终2063号`
- SPC `(2021)最高法知民终51号`

> Case summaries are based on public judgments and commentary. Consult the
> original judgments for authoritative reasoning. Not legal advice.
