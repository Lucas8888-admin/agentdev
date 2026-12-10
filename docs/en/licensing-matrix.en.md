# License Compatibility Matrix (English)

> This project is **AGPL-3.0**. Chinese original: [../licensing-matrix.md](../licensing-matrix.md).
> Not legal advice. Based on FSF compatibility guidance and SPDX definitions.

## Directionality of compatibility

```
Direction 1: their code → into this project
             Does that license permit its code to be covered by AGPL-3.0?

Direction 2: this project's code → into their project
             Does AGPL-3.0 permit its code to be covered by that license?
```

The two answers can differ: MIT code can be incorporated into an AGPL project, whereas
AGPL code cannot be incorporated into an MIT project.

## Upstream: incorporation of AGPL-3.0 code into the project

| Project license | Allowed | Note |
|---|---|---|
| AGPL-3.0 | ✅ | Same license |
| GPL-3.0 | ✅ | Section 13 permits; the project inherits the network clause |
| GPL-2.0-or-later | ⚠️ | Confirm it may be used as GPL-3.0 |
| GPL-2.0-only | ❌ | Incompatible |
| LGPL-3.0 | ⚠️ | If the whole is a derivative work, treat as AGPL |
| MPL-2.0 | ❌ usually | File-level copyleft cannot cover whole-work obligations |
| Apache-2.0 | ❌ | Permissive licenses cannot carry copyleft obligations |
| MIT / BSD | ❌ | Same |
| Proprietary | ❌ | Unless a commercial license is obtained |
| No license | ❌ | No grant = no use |

The notation **"❌ not allowed"** does not signify that copying is technically impossible;
it signifies that, after the copy, the project must as a whole become AGPL-3.0. Where that
outcome is not accepted, the code cannot be incorporated.

## Downstream: inclusion of upstream code in this project

| Upstream license | Allowed | Condition |
|---|---|---|
| **MIT / BSD-2 / BSD-3 / ISC** | ✅ | Keep copyright and license text |
| **Apache-2.0** | ✅ | Keep NOTICE; patent terms apply |
| **MPL-2.0** | ✅ | Modified MPL files keep MPL notices |
| **LGPL-2.1 / LGPL-3.0** | ⚠️ | Dynamic linking is usually acceptable; static linking or modification of the library requires care |
| **GPL-3.0** | ✅ | May be upgraded to AGPL-3.0 |
| **GPL-2.0-or-later** | ⚠️ | Confirm upgrade path to v3 |
| **AGPL-3.0** | ✅ | Same |
| **EPL-2.0** | ⚠️ | Compatibility with GPL family is disputed |
| **CDDL** | ❌ | Incompatible with GPL family |
| **GPL-2.0-only** | ❌ | Incompatible with GPL-3.0 / AGPL-3.0 |
| **CC-BY-4.0** (docs) | ✅ | Documentation/assets only, not code |
| **CC-BY-SA-4.0** | ⚠️ | Disputed for code |
| **CC0 / Unlicense / WTFPL** | ✅ | Rights waived |
| **CC-BY-NC / any Noncommercial** | ❌ | Non-commercial only; conflicts with AGPL |
| **SSPL / Elastic-2.0 / BSL** | ❌ | Use restrictions; not open source |
| **No license** | ❌ | All rights reserved by default |
| **Proprietary** | ❌ | Unless separately licensed |

## Pairwise matrix

Rows denote the code being incorporated; columns denote the receiving project.

|  | MIT | Apache-2.0 | MPL-2.0 | LGPL-3.0 | GPL-3.0 | **AGPL-3.0** |
|---|---|---|---|---|---|---|
| **MIT** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Apache-2.0** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **MPL-2.0** | ✅ | ✅ | ✅ | ✅ | ⚠️ | ⚠️ |
| **LGPL-3.0** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **GPL-3.0** | ✅ | ✅ | ⚠️ | ✅ | ✅ | ✅ |
| **AGPL-3.0** | ❌ | ❌ | ❌ | ⚠️ | ✅ | ✅ |

## Five rules

1. **Copyleft obligations flow upwards, not downwards.** Permissive code can always be
   incorporated into a copyleft project; copyleft code can never be incorporated into a
   permissive one.
2. **Mixed code in one file takes the strictest license.**
3. **Separate processes or separate distribution units may carry different licenses**,
   although separateness is a technical question and not a matter of declaration.
4. **The additional obligation of AGPL propagates to the whole derivative work.**
5. **Patent terms can accumulate.** The patent grant of Apache-2.0 coexists with that of
   AGPL; Apache notices must be retained.

## Decision flow

```
1. Does it have a license?
   No → ❌ cannot use

2. Is it on the allow list? → ✅ use it

3. Is it on the deny list? → ❌ cannot use

4. Is it "needs review"?
   → dynamic link / separate process → usually fine
   → static link / same compilation unit → legal sign-off
   → modified the library itself → must publish under its terms

5. Still unsure? → raise it in the PR, don't decide alone
```

## Seven common misconceptions

**"MIT is safest."** It is the safest choice for *users* and the least favorable for
*authors*. Converting an AGPL project to MIT permanently relinquishes all leverage.

**"Importing is not inclusion."** If the code is compiled into the artifact, it is
included.

**"The absence of a LICENSE file implies usability."** The absence of a license means that
all rights are reserved; the component is unusable by default.

**"Creative Commons works for code."** Creative Commons is designed for content rather
than software; it lacks patent and source-form provisions.

**"A README statement of MIT makes the license MIT."** The `LICENSE` file governs. README
statements generally do not constitute a grant.

**"`-or-later` is the same as GPL-3.0."** The two are not the same. Confirmation is
required that the code may in fact be upgraded.

**"All open source licenses are compatible."** Incompatibility is common: GPL-2.0-only
against GPL-3.0, and Apache-2.0 against GPL-2.0.

## References

- SPDX License List: <https://spdx.org/licenses/>
- GNU license compatibility: <https://www.gnu.org/licenses/license-list.html>
- OSI approved licenses: <https://opensource.org/licenses>
