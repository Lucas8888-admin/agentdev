# AGPL-3.0 Section-by-Section Guide

> This is a **commentary**, not a translation and not legal advice.
> The only authoritative text is the English original in [LICENSE](../agpl-text.md).
> Chinese version: [../agpl-guide.md](../agpl-guide.md).

## Why this guide exists

AGPL-3.0 has only 17 sections, but three concepts are routinely misunderstood:

- `propagate` and `convey` are **two different tiers**; only `convey` triggers the main obligations.
- `Corresponding Source` is **not** the same as "source code".
- Section 13 is triggered by "users interacting with your modified version over a network", not by "you put the program on a server".

Get these wrong and every compliance decision downstream is wrong.

---

## Section 0 — Definitions

### Key terms

| Term | Meaning | Why it matters |
|---|---|---|
| **The Program** | The work licensed under this License | Scope of all obligations |
| **Modify** | Copy or adapt all or part, requiring copyright permission | Changing one line counts |
| **Propagate** | Anything that would make you liable for infringement, **except executing it or modifying a private copy** | The widest tier; contains convey |
| **Convey** | Any propagation that enables others to make or receive copies | **Triggers the main obligations** |
| **Corresponding Source** | All source needed to generate, install, and run the object code | Broader than "source" |
| **Object code** | Any non-source form | Binaries, bytecode, obfuscated code |

### The propagate / convey hierarchy

```
Everything requiring permission
└── propagate
    ├── executing the program on a computer   ← not conveying
    ├── modifying a private copy              ← not conveying
    └── convey                                ← obligations trigger here
        ├── distributing binaries
        ├── distributing source
        └── making copies available over a network
```

**Key point**: running the program and modifying it privately are `propagate`
but **not** `convey`, so they trigger **no** obligations. This is the legal
basis for "internal use is free".

### What Corresponding Source includes

- Source for all modules
- Associated interface definition files
- Scripts used to **control compilation and installation**
- Excludes: System Libraries, general-purpose tools, and components that are
  not part of the work

**Common mistake**: assuming that shipping a `src/` directory is enough. If your
build requires special scripts, code generators, or config files, those must be
included. A link to the upstream original **does not satisfy** the requirement,
because the upstream original does not produce *your* binary.

---

## Section 1 — Source Code

- "Source code" means the preferred form for making modifications — not limited
  to text files. Code generator inputs, font project files, and pre-compression
  assets can all be source.
- You may not obfuscate source when conveying it, nor use obfuscation to hinder
  modification.
- Object code form must be accompanied by source in source form.

**Practical**: if you ship minified, packed, or obfuscated artifacts, you must
also ship the un-obfuscated original form.

---

## Section 2 — Basic Permissions

### What you get

- Run the program, **and use its output for any purpose, unrestricted**
- Modify the program; **private modifications need not be published**
- Convey the program (subject to Sections 4–6)
- Convey modified versions (subject to Section 5)

### Three hard limits

1. **No sublicensing** unless expressly permitted (Section 10 handles downstream).
2. **No additional restrictions on recipients** — you cannot add "no commercial
   use" when distributing. A Chinese court has held such added terms invalid.
3. **No patent-based restrictions** on rights granted here.

### The most overlooked sentence

> **Output from running the program is not covered by this License.**

Files, reports, and data your users generate with this program are entirely
theirs — they can keep them closed, sell them, anything. The obligations apply
to the **program**, not its **output**.

This is the single most over-feared point, and the reason many companies refuse
a license they could actually use.

---

## Section 3 — Anti-Circumvention

When conveying, you may not assert legal power to forbid circumvention of
technological measures, to the extent the circumvention is an exercise of rights
granted by this License.

**Practical**: you cannot ship under AGPL while using DRM to prevent users from
modifying the program.

---

## Section 4 — Conveying Verbatim Copies

You may convey verbatim copies in any medium, provided you:

- conspicuously and appropriately publish appropriate copyright notices;
- keep intact all notices saying this License and any Section 7 terms apply;
- keep intact all notices of the absence of any warranty;
- give all recipients a copy of this License.

**You may charge any price or no price**, and may offer support or warranty for a fee.

**Practical**: "AGPL forbids charging money" is a complete misunderstanding.
You can sell it; you just can't stop recipients from redistributing.

---

## Section 5 — Conveying Modified Source Versions

You must:

1. Carry prominent notices that you modified it, with a relevant date;
2. Carry prominent notices that it is released under this License;
3. License the **entire work as a whole** under this License to anyone who
   receives a copy;
4. If the original has interactive interfaces displaying Appropriate Legal
   Notices, yours must too.

### The core of copyleft

Item 3 means: **not "the part you changed must be open-sourced", but "the entire
derivative work must be open-sourced."**

If you compile AGPL code and your own modules into the same executable, that
executable is a derivative work, and your modules must be open-sourced too.

Conversely: if your modules run as **separate processes** communicating over
standard IPC or network protocols, they are usually not derivative works.
**Where exactly the line falls has no universal answer** — it depends on coupling.

### Aggregation

Combining a covered work with separate and independent works — not extensions
of it, not combined to form a larger program — on a storage or distribution
medium is an **"aggregate"**, and does not cause this License to apply to the
other parts.

---

## Section 6 — Conveying Non-Source Forms

The longest and most error-prone section.

### Three ways to satisfy it

| Method | Scenario | Requirement |
|---|---|---|
| **Accompany with source** | Physical media | Source on a durable medium |
| **Written offer** | Physical media | Valid ≥ 3 years, and as long as you offer spare parts or support |
| **Network access** | Network distribution | Equivalent access from the **same place**, at no further charge |

### Key limits

- Source must be in a form that permits redistribution under this License;
- You may not provide source only to some recipients;
- You may not require additional payment for the source (media cost only);
- With P2P distribution, you must tell recipients where the source is offered.

### Installation Information — the anti-Tivoization clause

If you convey object code **in, with, or specifically for use in a User Product**,
and possession/use of the product is transferred perpetually or for a fixed term,
the Corresponding Source must be accompanied by **Installation Information**:

> Any methods, procedures, authorization keys, or other information required to
> install and execute modified versions in that User Product.

**Practical**: shipping AGPL software in a device with a locked bootloader, where
the user cannot install a modified version, is a violation. Giving source without
the technical ability to use it is not compliance.

**Exception**: if neither you nor any third party retains the ability to install
modified object code (e.g. the work is in ROM), the requirement does not apply.

### What is a "User Product"

1. A **consumer product** — tangible personal property normally used for personal,
   family, or household purposes; or
2. Anything designed or sold for incorporation into a dwelling.

**Doubtful cases are resolved in favor of coverage.** A product is a consumer
product regardless of substantial commercial or industrial uses, unless those
uses represent the **only significant mode of use**.

### Format requirements

Corresponding Source and Installation Information must be in a format that is
publicly documented (with a public source-code implementation) and must require
**no special password or key** to unpack, read, or copy.

---

## Section 7 — Additional Terms

### What you may add (to your own material)

- a) Warranty disclaimers or liability limits differing from Sections 15–16;
- b) Preservation of specified reasonable legal notices or author attributions;
- c) Prohibition of misrepresentation of origin, or marking modified versions;
- d) Limiting publicity use of licensors' or authors' names;
- e) **Declining to grant trademark rights** for trade names, trademarks, or
  service marks;
- f) Indemnification requirements for those who convey with contractual
  liability assumptions.

### What you may not add

- ❌ "No commercial use"
- ❌ "You must obtain my written permission to distribute"
- ❌ Anything conflicting with AGPL

**In one line: additional terms may add obligations, never remove rights.**

Section 7(e) is the legal basis for this project's [TRADEMARK.md](../../TRADEMARK.md).

---

## Section 8 — Termination

### Two distinct reinstatement paths

| Situation | Result | Condition |
|---|---|---|
| You cease all violation | **Provisionally reinstated** | Unless the holder explicitly and finally terminates |
| You cease, and the holder does not notify within **60 days** | **Permanently reinstated** | — |
| The holder notifies you (your **first** notice from them) and you cure within **30 days** | **Permanently reinstated** | Must be a first notice |

Also: termination of **your** rights does not terminate the licenses of parties
who received copies from you. Copies already distributed do not become infringing
because you breached.

### Why two paths

- **60-day rule** rewards the quiet fixer: find the problem, fix it, no one
  complains, and after 60 days you're clear.
- **30-day rule** gives a notified party a defined cure window.

Neither is a loophole: a second violation has no grace period.

### Chinese legal characterization

Chinese courts treat GPL/AGPL as a **copyright license contract with a condition
subsequent**. Breach → condition fulfilled → license terminates → continued use
is **infringement**, not mere breach of contract. See [../enforcement.md](../enforcement.md).

---

## Section 9 — Acceptance Not Required for Having Copies

Merely receiving or running a copy requires no acceptance. Acceptance is required
only when you modify or convey. **"I just downloaded it to look" creates no
obligations.**

---

## Section 10 — Automatic Licensing of Downstream Recipients

- Each time you convey, the recipient automatically receives a license from the
  **original licensors**.
- You may not impose further restrictions.
- You may not charge a license fee or royalty for exercising rights granted here,
  and may not sue alleging patent infringement by making/using/selling the program.

### Entity transactions

In a merger, acquisition, or divestiture, each party receiving a copy also
receives whatever licenses the predecessor had or could give, plus a right to
possession of the Corresponding Source.

---

## Section 11 — Patents

- Each contributor grants a non-exclusive, worldwide, royalty-free patent license
  covering their contributor version.
- If you initiate patent litigation alleging that a contributor version infringes,
  your patent license terminates.

**Defensive by design**: you cannot use the project's patent grant while suing
the project.

---

## Section 12 — No Surrender of Others' Freedom

If conditions imposed on you (court order, agreement, anything) contradict this
License, they do not excuse you from its conditions. If you cannot convey while
satisfying both, **you may not convey at all**.

**Practical**: "our customer contract requires closed source" is not a defense.
Find the conflict before signing.

---

## Section 13 — Remote Network Interaction ★

**The only substantive addition over GPL-3.0, and the entire reason this project
chose AGPL.**

### Text (paraphrased)

> If you modify the Program, and your modified version supports **remote
> interaction over a network**, you must offer **every such user** the
> opportunity to receive the Corresponding Source prominently, by providing
> access to the source from a network server or equivalent means.

### Three conditions (all must hold)

1. You **modified** the Program;
2. Users interact with it **remotely over a network**;
3. The interaction is **with this Program**.

### Obligation

- Offer source access to **each** such user;
- The source must be the **Corresponding Source** (not just your diff);
- The offer must be **prominent** — not buried three menus deep;
- Typical implementation: a source download link in the footer or "About" page.

### Misconceptions, one by one

**"Deploying it on a server triggers Section 13."**
No. The trigger is third-party users interacting over a network. Deploying for
your own use, with no third-party users, does not trigger it.

**"I didn't modify it, so I don't have to provide source."**
Correct. Section 13 presupposes modification. Unmodified deployment does not
trigger it (but distributing binaries still triggers Section 6).

**"A frontend calling a backend API isn't interaction."**
**This is the most error-prone case.** A user accessing your web service through
a browser is interacting with the backend program. **The mainstream reading is
that this counts.** So AGPL backend + closed frontend + public service is a
high-risk combination.

**"Putting the source on GitHub is enough."**
If you distribute a modified version, linking to the **upstream original** does
not satisfy the requirement. You must provide *your* version.

**"A footer link is bulletproof."**
The link must be live, accessible, and point to the actual Corresponding Source.
A 404, a private repo, or an incomplete source tree is not compliance.

### Section 13 vs Section 6

| Scenario | Trigger | Obligation |
|---|---|---|
| Modified, internal use only | none | none |
| Modified, distributed to customers | §5, §6 | Provide Corresponding Source |
| Modified, offered as SaaS | **§13** | Provide source to each user |
| Unmodified, internal use | none | none |
| Unmodified, offered as SaaS | none (but recommended) | none mandatory |
| Unmodified, distributed | §6 | Provide Corresponding Source |

---

## Section 14 — Revised Versions

- FSF may publish revised versions; they must be spiritually similar but may
  differ in detail.
- If the Program specifies "version 3 or any later version", you may choose any
  later version.
- If the Program specifies no version number, you may choose any version FSF
  ever published.
- Later versions may grant additional permissions but **never impose additional
  obligations** on authors.

**Practical**: `-only` vs `-or-later` matters. Keep the LICENSE header and the
package metadata consistent.

---

## Section 15 — Disclaimer of Warranty

No warranty of any kind, express or implied, including merchantability and
fitness for a particular purpose. The entire risk of quality and performance is
with you.

---

## Section 16 — Limitation of Liability

No liability for any damages, including general, special, incidental, or
consequential damages arising from use or inability to use the program, even if
advised of the possibility.

---

## Section 17 — Interpretation of Sections 15 and 16

If the disclaimers cannot be given local legal effect, reviewing courts shall
apply the local law that most closely approximates an absolute waiver of all
civil liability in connection with the program.

---

## Quick reference

| Your action | Section | What you must do |
|---|---|---|
| Read the source | — | Nothing |
| Run locally | §2 | Nothing |
| Internal deployment | §2 | Nothing |
| Internal modification | §2 | Nothing |
| Internal distribution (same legal entity) | usually not conveying | Nothing |
| Distribute source (verbatim) | §4 | Attach license, keep notices |
| Distribute source (modified) | §5 | Mark changes, whole work AGPL, full source |
| Distribute binaries | §6 | Provide Corresponding Source |
| Ship in consumer hardware | §6 + Installation Information | Source + ability to install modifications |
| Modified version as SaaS | **§13** | Source to every user |
| Unmodified as SaaS | — | No mandatory obligation |
| Embed in closed product | §5 | Open-source the whole work, or buy a license |
| Charge for distribution | §4 | Allowed; may not restrict downstream |

---

> Commentary for engineering purposes only. Not legal advice. For anything with
> material commercial stakes, consult a qualified lawyer and rely on the English
> text in [LICENSE](../agpl-text.md).
