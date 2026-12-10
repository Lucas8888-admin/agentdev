# Case Law (English)

> Chinese original: [../case-law.md](../case-law.md).
> Based on public judgments and commentary. Not legal advice.

## Chinese cases

### 1. Digital Heaven v. Youzi (2019, Beijing High Court): China's first GPL case

**Facts**: Digital Heaven's HBuilder contained three plugins. Youzi's APICloud used
identical source. Youzi argued that the plugins were GPL-bound because HBuilder used
GPL code, and were therefore free to use.

**Holding**: The defense failed. The plugins sat in **separate folders** containing
**no GPL license file**, and the software root contained none either, so the plugins
could not be held GPL-bound. Youzi was ordered to cease the conduct and to pay
**CNY 710,000** (first instance: 1.25M plus 210k costs; reduced on appeal).

**Takeaways**:
1. **The location of the license file affects the copyleft scope.**
2. The appellate court avoided ruling on GPL's validity and decided on the facts. It
   is **not** authority that GPL is unenforceable.
3. Plugin independence is a viable defense, but requires technical proof.
4. Forensic identification was decisive evidence.

**Lesson for holders**: where a module is intended to be covered, **the license file
must be placed in that module's directory**.

### 2. Luohe v. Wanyou (Guangzhou IP Court): first direct characterization

**Facts**: The author open-sourced VirtualApp under GPLv3 with an added notice
requiring purchase for commercial use, subsequently removed the license and moved to
closed distribution. Wanyou shipped four applications using substantially similar
code, closed the source, and paid.

**Holdings**:
1. **The author had no right to add a commercial-use restriction** to a GPLv3 project;
2. GPL has strong copyleft, so failure to open-source the whole derivative work
   violates the license;
3. GPLv3 is a **copyright contract with a condition subsequent**;
4. Breach → automatic termination → continued use is **infringement**;
5. The main contributor may sue alone.

**Takeaways**:
1. A "no commercial use" restriction cannot be attached to the AGPL or GPL; it is void.
2. The "termination → infringement" chain is established in China.
3. "Released as a whole" is decisive: where the accused software as a whole contains
   derivative code, the whole must be open-sourced.

### 3. Luohe v. Fengling — `(2021)最高法知民终2063号`

**The Supreme People's Court confirms GPL 3.0's legal effect.**

> GPL 3.0's conditions (disclosing source, preserving notices) are preconditions of
> the grant, i.e. conditions subsequent. Violation automatically terminates the
> license between licensor and licensee; subsequent copying, modification, and
> distribution lose their legal basis and constitute **infringement**.

**Takeaways**: highest-level authority, directly citable; establishes the
infringement cause of action and its remedies (injunction, damages, removal of
effects, preliminary injunction).

### 4. Wangjing v. Yibang — `(2021)最高法知民终51号`

**"Unclean hands" rejected.**

> A developer's own breach of the GPL is a breach of contractual obligation and does
> not affect the copyright protection of their original work.

**Takeaways**: copyright legitimacy rests on original expression, not on compliance
status. This closes the most common defense.

### 5. Bulumai v. Shanliang

An early case alongside Youzi, in which the court accepted the binding force of GPL.
By 2019, Chinese courts had converged on recognizing open source licenses as
contracts.

### 6. Trajectory

| Year | Development | Significance |
|---|---|---|
| 2019 | Youzi appeal | First final judgment involving GPL |
| 2021 | `2063号` | SPC confirms effect |
| 2021 | `51号` | Unclean hands rejected |
| 2022– | More cases filed | Accumulating experience |

**Observation**: case volume is still low but rising. The consensus on "license as
contract" and "breach terminates the grant" is settled. The live question is now the
**scope of copyleft**, not its validity.

## International cases

### 7. Jacobsen v. Katzer (US Federal Circuit, 2008)

**Facts**: Jacobsen released JMRI under the Artistic License. Katzer used the code in
a commercial product without complying with the attribution requirement.

**Issue**: whether violation of an open source license constitutes breach of contract
or copyright infringement; only the latter permits injunctive relief.

**Holding**: the license conditions are **conditions of the copyright grant**, not
mere contractual promises. Violating them exceeds the scope of the grant and is
**copyright infringement**.

**Significance**: the foundational case for open source enforcement worldwide. The
Chinese "condition subsequent" characterization follows the same logic.

### 8. Artifex v. Hancom (US N.D. Cal., 2017)

**Facts**: Artifex develops Ghostscript under AGPL plus a commercial license. Hancom
embedded Ghostscript in its office suite and distributed it without complying with
AGPL or obtaining a license.

**Holding**: the court found in favor of Artifex; Hancom's use violated AGPL and constituted
infringement. The parties settled; Hancom paid and purchased a license.

**Significance**: **AGPL has been judicially confirmed as enforceable.** It also
validates dual licensing: the violator ultimately purchased a license.

### 9. Oracle v. Google (US Supreme Court, 2021)

**Facts**: Google used ~11,500 lines of Java API declarations in Android.

**Holding**: fair use. The Court did not decide whether APIs are copyrightable.

**Significance**: API copyright status remains unsettled, which bears on whether
"separate process plus standard interface" constitutes a derivative work. This is
**not** an open source case, although it is often cited in derivative-work
discussions.

### 10. Hellwig v. VMware (Germany, 2015–2019)

**Facts**: Linux kernel developer Christoph Hellwig claimed that VMware ESXi used
Linux kernel code (the vmklinux compatibility layer) in violation of GPLv2.

**Holding**: German courts found that the plaintiff **failed to sufficiently prove**
that the relevant code was GPL-bound and that he owned the copyright in it. The claim
was dismissed.

**Significance**:
1. **The burden is on the plaintiff** — including proof of ownership of specific code.
2. In multi-contributor projects, an individual contributor faces standing problems.
3. This is the negative-space argument for CLAs: **concentrated copyright enables
   effective enforcement.**

### 11. SCO v. IBM / SCO v. Novell

**Facts**: SCO claimed ownership of Unix copyrights and alleged that IBM violated the
license by contributing Unix code to Linux. After years of litigation, SCO lost;
Novell was found to own the relevant copyrights.

**Significance**: **the chain of title must be clear**, and it is the precondition for
every open source dispute. For due diligence, establishing ownership matters more
than establishing the license.

### 12. Versata v. Ameriprise (US, 2014)

**Facts**: Versata's software included Ameriprise's GPL-released code. Versata sued
for infringement.

**Holding**: the court found that Versata itself had violated the GPL (by not
distributing source as required), which limited its claims.

**Significance**: this contrasts with the Chinese `51号` case; US courts were stricter
here about a plaintiff's own breach. **Different jurisdictions may treat the same
issue differently**, so cross-border projects require per-jurisdiction analysis.

## Issue index

| Issue | Cases |
|---|---|
| Do open source licenses have legal effect? | 1, 2, 3, 5, 7 |
| Breach or infringement? | 2, 3, 7, 8 |
| Can "no commercial use" be added? | 2 |
| Does the author's own breach affect standing? | 2, 4, 12 |
| What if the license file is misplaced? | 1 |
| How can multiple contributors sue? | 2, 10 |
| Is dual licensing valid? | 8 |
| Are APIs derivative? | 9 |
| Why does chain of title matter? | 11 |
| Cross-border divergence | 12 |

## Five patterns across the case law

**1. License validity is settled; the dispute moved to scope.**
Before 2019 the question was whether open source licenses have legal effect; since
then it has been how far copyleft reaches. An "invalid license" defense should not be
relied upon.

**2. Breach means infringement, and the remedies are strong.**
China, the US, and Germany converge: violation of the conditions terminates the grant
and constitutes infringement. Injunctions, including an order to stop a service, are
available.

**3. The burden is on the rights holder, and it is expensive.**
Ownership, access, substantial similarity (usually forensic), and violation must all
be proven. Without a CLA, enforcement in multi-contributor projects is difficult
(Hellwig v. VMware).

**4. License file placement is a factual question.**
The Youzi lesson: misplacement can defeat the copyleft claim.

**5. Jurisdictions diverge.**
Versata and `51号` handled the "author's own breach" issue differently. Assessment is
therefore jurisdiction-specific.
