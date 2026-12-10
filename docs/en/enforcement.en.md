# Breach & Enforcement (English)

> What happens when AGPL-3.0 is violated, Chinese case law, and the response to a
> notice. Not legal advice.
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

**Significance**: the holder can sue for **infringement**, not merely breach of
contract, and can seek:

- injunction (stop distributing / stop the service)
- removal of effects (public statement)
- damages (including enforcement costs)
- preliminary injunction (behavior preservation)

| Dimension | Ordinary breach | Open source license breach |
|---|---|---|
| Written contract needed | Yes | **No**: use is acceptance |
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
1. **The placement of the license file affects the scope of copyleft.**
2. The appellate court avoided ruling on GPL's validity and decided on facts.
   It is **not** authority that GPL is unenforceable.
3. Plugin/main-program independence is a viable defense, but requires technical proof.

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
1. A "no commercial use" term cannot be attached to AGPL/GPL; such a term is void.
   Where non-commercial terms are required, a license that itself prohibits
   commercial use should be used, or the work should not be open-sourced.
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

**Takeaway**: the argument that the original author's own violation strips them of
standing does not succeed. Copyright legitimacy rests on original expression, not on
compliance status.

### Summary

| Issue | Holding | Authority |
|---|---|---|
| Legal effect of open source licenses | Yes, as contracts | Luohe series |
| Breach or infringement | Termination → infringement | `2063号` |
| "No commercial use" added to GPL | No, void | Luohe v. Wanyou |
| Effect of the author's own breach on standing | No | `51号` |
| Misplaced license file | Copyleft scope may fail | Digital Heaven v. Youzi |

## Discovery of violations by holders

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

**Conclusion**: closed source is not invisibility. Where the product is externally
visible, the probability of discovery rises over time.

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

## Response to a notice

### 1. Immediate cessation of the violation
Distribution and service provision must stop, or the source must be published.
Section 8's cure window applies to **first** violations; once it lapses, it is not
recoverable.

### 2. Preservation of evidence
- When and how the notice was received
- When and how the violation was cured (timestamps, screenshots, deployment logs)
- Any prior compliance assessment records

### 3. Determination of scope
- The section violated: 5, 6, or 13
- The products, versions, and customers affected
- Knock-on effects (same code used in other products)

### 4. Selection of a path

| Situation | Path |
|---|---|
| Small scope, open-sourcing feasible | Open-source, preserve evidence, reply in writing |
| Open-sourcing impossible (trade secrets, customer contracts) | Negotiate a commercial license; stop the violating use |
| No violation believed | Respond in writing with the specific sections and architecture rationale |
| Damage already done | Seek settlement early; avoid litigation |

### 5. Prohibited actions

- ❌ Claiming non-receipt (forfeits the cure window)
- ❌ Deleting repositories, history, or evidence (may be an aggravating factor)
- ❌ Attributing fault to a contractor or an employee (corporate liability does not transfer)
- ❌ Expanding usage while under notice

## Prevention over enforcement

For users:
1. SBOM generation belongs in the build pipeline.
2. License checks belong in CI.
3. Compliance assessment belongs in the release review.
4. **Where doubt exists, a commercial license should be obtained**, usually far
   cheaper than an incident.

For holders:
1. **The license file belongs in the correct place**, the lesson of Digital Heaven.
2. Keep complete development records (git history, timestamps) as ownership evidence.
3. A CLA concentrates copyright; without one, commercial licensing is not possible.
4. **The source endpoint must be monitored**; the obligation is continuing.

## References

- Copyright Law of the PRC
- Regulations on Computer Software Protection
- GNU AGPL-3.0 text and FAQ: <https://www.gnu.org/licenses/agpl-3.0.html>
- SPC `(2021)最高法知民终2063号`
- SPC `(2021)最高法知民终51号`

> Case summaries are based on public judgments and commentary. The original judgments
> should be consulted for authoritative reasoning. Not legal advice.
