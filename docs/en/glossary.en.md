# Glossary (English)

> Chinese version: [../glossary.md](../glossary.md).
> Terms marked ★ are the most commonly misunderstood in AGPL.

## A–C

**AGPL (Affero General Public License)**
FSF's strong copyleft license. Version 3 is GPL-3.0 plus Section 13, the remote
network interaction clause.

**Aggregate**
A compilation of a covered work with separate, independent works that are not
extensions of it and not combined into a larger program. Including a covered
work in an aggregate does not extend the license to the other parts.

**Consumer Product**
Tangible personal property normally used for personal, family, or household
purposes, or anything designed or sold for incorporation into a dwelling.
Triggers the Installation Information requirement.

**Contributor**
Anyone who licenses a work under this License or whose contribution has been
incorporated. Contributors grant patent licenses under Section 11.

**Convey ★**
Section 0: any propagation that enables other parties to make or receive copies.
**This is what triggers the main obligations.** Distributing binaries, distributing
source, and offering downloads all count.

**Copyleft**
A licensing strategy that permits free use and modification but requires
derivative works to carry the same freedoms. Chinese often translates it as
"传染性" (infectious), but that is a metaphor, not a legal term.

**Corresponding Source ★**
Section 1: all source code needed to generate, install, and (for an executable)
run the object code and to modify the work, including scripts controlling those
activities. **Broader than "source code."**

**CLA (Contributor License Agreement)**
An agreement granting the project rights over contributions. This project's CLA
does not assign copyright; it grants the right to relicense under any terms,
which is what makes dual licensing possible.

## D–L

**Derivative Work ★**
A work based on or adapted from the original. **The test is coupling, not
declaration.** Static linking, same process, same compilation unit → usually yes;
separate processes over standard protocols → usually no.

**Dual Licensing**
Offering the same code under two licenses, typically an open source license plus
a commercial one. Users pick either.

**Effective License**
The license a project is actually under. With mixed-license code, the effective
license is the strictest one that applies to the combined work.

**GPL**
GNU General Public License. Version 3 differs from AGPL-3.0 only by lacking
Section 13.

**Installation Information ★**
Section 6: for a User Product, the methods, procedures, authorization keys, and
other information required to install and execute modified versions. Prevents
Tivoization.

**LGPL**
Lesser GPL. Weak copyleft; permits dynamic linking without imposing the license
on the main program. **AGPL has no such exemption.**

**License Compatibility ★**
Whether two licenses can be combined in one work. **Not symmetric**: MIT code can
enter an AGPL project; AGPL code cannot enter an MIT project.

## M–R

**MPL**
Mozilla Public License. File-level copyleft: only modified files must stay MPL.

**Object Code**
Any non-source form: binaries, bytecode, obfuscated code. Distributing object code
requires providing the Corresponding Source.

**OSI**
Open Source Initiative. Maintains the Open Source Definition and approves licenses.
**AGPL-3.0 is OSI-approved.**

**Permissive License**
A license that does not require derivatives to use the same license: MIT, BSD,
Apache-2.0.

**Propagate ★**
Section 0: doing anything with the work that would make you liable for
infringement without permission, **except executing it or modifying a private
copy**. A **wider** tier than convey.

## S–Z

**SaaS**
Software as a Service. Section 13 exists precisely for this scenario.

**SBOM**
Software Bill of Materials: an inventory of all components, versions, and licenses.

**Sublicense**
Granting your rights onward. AGPL does not permit sublicensing; Section 10 instead
grants downstream recipients a license directly from the original licensors.

**Source Code**
The preferred form for making modifications. Not limited to text files.

**SPDX Identifier**
A standard short license identifier such as `AGPL-3.0-only`, `MIT`, `Apache-2.0`.

**Strong Copyleft**
A license requiring the whole derivative work to use the same license: GPL, AGPL.

**Termination ★**
Section 8: violation automatically terminates your license. First-time violations
can be permanently reinstated by curing within 30 days of notice, or by the holder
failing to notify within 60 days of cessation. Continued use after termination is
**infringement**, not mere breach.

**Tivoization**
Shipping open source software in a device whose bootloader is locked, so users
cannot install modified versions. Section 6's Installation Information requirement
exists to prohibit this.

**User Product**
A consumer product, or anything designed or sold for incorporation into a dwelling.
Doubtful cases are resolved in favor of coverage.

**Weak Copyleft**
A license imposing same-license requirements on a limited scope: LGPL (the library),
MPL (the files).

## Chinese legal terms

**Condition subsequent (附解除条件)**
The characterization Chinese courts give GPL/AGPL: the license is a condition
subsequent of the copyright grant. Breach fulfills the condition and terminates
the license.

**Unclean hands (不洁之手)**
A common-law doctrine that a plaintiff's own misconduct bars relief. Chinese courts
have **not** applied it to deny copyright in open source cases.

## Related

- [../../LICENSE](../agpl-text.md) — authoritative text
- [../agpl-guide.md](../agpl-guide.md) — section-by-section guide
- [../glossary.md](../glossary.md) — Chinese glossary
