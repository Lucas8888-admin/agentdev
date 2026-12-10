# Glossary, Extended (English)

> Continues [glossary.en.md](glossary.en.md). Chinese original:
> [../glossary-extended.md](../glossary-extended.md).

## License mechanics

**Additional Permissions**: Section 7, terms that make exceptions to one or more
conditions. Such terms loosen conditions; they never tighten them. Permissions applying
to the whole Program are treated as part of the License.

**Additional Terms**: The six categories in Section 7 (warranty disclaimers, notice
preservation, anti-misrepresentation, restricting publicity use of names, declining
trademark rights, indemnification). Such terms add obligations; they never remove rights.

**Effective License**: The license a project is actually under. With mixed code, the
strictest applicable license governs.

**Further Restriction**: Section 10, any restrictive term outside Section 7's six
categories. Where a received program carries such a term, the recipient may remove it.

**License Proliferation**: Over 100 OSI-approved licenses, creating compatibility
problems. SPDX exists to manage this.

**Source-available**: Source is published but with use restrictions, failing the Open
Source Definition: BSL, SSPL, Elastic License, PolyForm Noncommercial.

**Sublicense**: Granting rights onward to a further party. AGPL prohibits it; Section 10
instead grants downstream recipients a license from the original licensors.

## Parties

**Contributor Version**: Section 11, the version of the work the contributor authorized,
or into which their contribution was merged.

**Copyright Holder**: Only the copyright holder (or someone with authorization from all
holders) can relicense or offer commercial licenses.

**Maintainer**: The person merging contributions, preparing releases, and handling
disputes. Usually the copyright holder or their representative.

**Relicensor**: Someone with authority to license the same work under different terms.

**Upstream / Downstream**: Upstream is the source from which the code was obtained;
downstream is the party that obtains it from the distributor. Obligations generally flow
downstream.

## Actions

**Install**: Section 1's Corresponding Source must include what is needed to install.
Installing is not distributing, but the ability to install is part of the obligation.

**Make Available to the Public**: A form of propagation. Not necessarily conveying
(e.g. network interaction alone).

**Run**: Section 2.2 affirms unlimited permission to run the unmodified Program.

## Works and boundaries

**Aggregate**: Section 5, a compilation with separate, independent works that are not
extensions and not combined into a larger program. The license does not spread to the
other parts.

**Appropriate Legal Notices**: Section 0, copyright notice, no-warranty notice, and how
to view the License, displayed prominently in an interactive interface.

**Major Component**: Section 1, an OS kernel, window system, compiler, or object code
interpreter.

**Standard Interface**: An official standard from a recognized body, or an interface
widely used among developers of that language.

**System Libraries**: Section 1, included in the normal packaging of a Major Component
but not part of it, and serving only to enable use with it or to implement a Standard
Interface.

## Compliance process

**Audit Trail**: Evidence that a reasonable judgment was made at the time: SBOM,
assessment records, source archives, delivery records.

**Compliance Gate**: An automated checkpoint in CI or the release process that blocks
on failure.

**DCO (Developer Certificate of Origin)**: A lightweight contribution attestation
(`Signed-off-by`) confirming that the contributor has the right to submit. It does
**not** grant relicense rights. The Linux kernel uses a DCO, not a CLA.

**Exemption**: A written exception for a denied dependency, with a reason, approver,
and expiry.

**Reproducible Build**: Same source and environment produce the same artifact. The
technical precondition for the Corresponding Source obligation.

**Third-party Notices**: The component and license notice file shipped with a
distribution.

## Chinese legal terms

**Condition subsequent (附解除条件)**: The Chinese courts' characterization: the license
is a condition subsequent of the copyright grant. Breach fulfils the condition and
terminates the license.

**Unclean hands (不洁之手)**: A common-law doctrine barring relief to a plaintiff whose
own conduct was improper. Chinese courts have not applied it to deny copyright.

**Substantial similarity (实质性相似)**: A core infringement test, usually requiring
forensic examination.

**Access (接触)**: The other infringement element: the defendant had an opportunity to
access the original. Public open-sourcing establishes access.

**Injunction (停止侵害)**: A remedy. For SaaS it means stopping the service, the most
expensive outcome.

**Behavior preservation (行为保全)**: A preliminary measure requiring immediate
cessation. The strongest deterrent.

**Statutory damages (法定赔偿)**: Where actual loss and the infringer's profit cannot be
calculated, courts award within a statutory range.

**Work made for hire (职务作品)**: Under Art. 13 of the Software Protection
Regulations, software copyright in a work made for hire belongs to the employer absent
other agreement.

## Confusable pairs

### convey vs propagate

| | propagate | convey |
|---|---|---|
| Scope | Wider | Narrower |
| Includes running | ✅ (excluded) | ❌ |
| Includes private modification | ✅ (excluded) | ❌ |
| Triggers main obligations | ❌ | ✅ |
| Triggers Section 13 | ❌ | ❌ (Section 13 is independent) |

### source vs Corresponding Source

| | Source | Corresponding Source |
|---|---|---|
| Scope | The code | Everything to generate + install + run |
| Build scripts | Usually not | ✅ Required |
| Generator inputs | Usually not | ✅ |
| System libraries | ❌ | ❌ (excluded) |

### distribution vs offering a service

| | Distribution | Service |
|---|---|---|
| Sections | 4–6 | 13 |
| Recipient | Copy recipients | Service users |
| Requires modification | No | **Yes** |
| Requires conveying | ✅ | ❌ |

### open source vs source-available vs free

| | Open source | Source-available | Free |
|---|---|---|---|
| Source published | ✅ | ✅ | Not necessarily |
| Commercial use allowed | ✅ | Not necessarily | Not necessarily |
| Modification allowed | ✅ | Not necessarily | Not necessarily |
| OSI-approved | ✅ | ❌ | Irrelevant |

### CLA vs DCO

| | CLA | DCO |
|---|---|---|
| Purpose | Grants relicense rights | Attests the right to submit |
| Supports dual licensing | ✅ | ❌ |
| Signing cost | Higher | Very low |
| Used by | MySQL, Qt | Linux kernel |

### copyright vs trademark

| | Copyright | Trademark |
|---|---|---|
| Protects | Code expression | Names, marks |
| Governing document | LICENSE | TRADEMARK policy |
| Fork allowed | ✅ | ❌ requires renaming |
| Separable | ✅ fully independent | ✅ |

## Abbreviations

| Abbr. | Full form |
|---|---|
| AGPL | Affero General Public License |
| GPL | GNU General Public License |
| LGPL | GNU Lesser General Public License |
| MPL | Mozilla Public License |
| BSL | Business Source License |
| SSPL | Server Side Public License |
| CDDL | Common Development and Distribution License |
| EPL | Eclipse Public License |
| CLA | Contributor License Agreement |
| DCO | Developer Certificate of Origin |
| OSI | Open Source Initiative |
| FSF | Free Software Foundation |
| SPDX | Software Package Data Exchange |
| SBOM | Software Bill of Materials |
| CVE | Common Vulnerabilities and Exposures |
| OSAID | Open Source AI Definition |
| SaaS | Software as a Service |
| FaaS | Function as a Service |
| MaaS | Model as a Service |
| MAU | Monthly Active Users |
| OEM | Original Equipment Manufacturer |
| SLA | Service Level Agreement |
