# License Compatibility Matrix (English)

> This project is **AGPL-3.0**. Chinese original: [../licensing-matrix.md](../licensing-matrix.md).
> Not legal advice. Based on FSF compatibility guidance and SPDX definitions.

## Compatibility is directional

```
Direction 1: their code → into this project
             Does that license permit its code to be covered by AGPL-3.0?

Direction 2: this project's code → into their project
             Does AGPL-3.0 permit its code to be covered by that license?
```

The answers can differ. MIT code can go into an AGPL project; AGPL code cannot
go into an MIT project.

## Upstream: can you bring AGPL-3.0 code into your project?

| Your license | Allowed | Note |
|---|---|---|
| AGPL-3.0 | ✅ | Same license |
| GPL-3.0 | ✅ | Section 13 permits; your project inherits the network clause |
| GPL-2.0-or-later | ⚠️ | Confirm it may be used as GPL-3.0 |
| GPL-2.0-only | ❌ | Incompatible |
| LGPL-3.0 | ⚠️ | If the whole is a derivative work, treat as AGPL |
| MPL-2.0 | ❌ usually | File-level copyleft cannot cover whole-work obligations |
| Apache-2.0 | ❌ | Permissive licenses cannot carry copyleft obligations |
| MIT / BSD | ❌ | Same |
| Proprietary | ❌ | Unless you buy a commercial license |
| No license | ❌ | No grant = no use |

**"❌ not allowed" means**: not that copying is technically impossible, but that
after copying your project must become AGPL-3.0 overall. If you won't do that,
you cannot bring the code in.

## Downstream: can this project include their code?

| Upstream license | Allowed | Condition |
|---|---|---|
| **MIT / BSD-2 / BSD-3 / ISC** | ✅ | Keep copyright and license text |
| **Apache-2.0** | ✅ | Keep NOTICE; mind patent terms |
| **MPL-2.0** | ✅ | Modified MPL files keep MPL notices |
| **LGPL-2.1 / LGPL-3.0** | ⚠️ | Dynamic linking usually fine; static linking or modifying the library needs care |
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

Rows are "code being brought in", columns are "your project".

|  | MIT | Apache-2.0 | MPL-2.0 | LGPL-3.0 | GPL-3.0 | **AGPL-3.0** |
|---|---|---|---|---|---|---|
| **MIT** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Apache-2.0** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **MPL-2.0** | ✅ | ✅ | ✅ | ✅ | ⚠️ | ⚠️ |
| **LGPL-3.0** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **GPL-3.0** | ✅ | ✅ | ⚠️ | ✅ | ✅ | ✅ |
| **AGPL-3.0** | ❌ | ❌ | ❌ | ⚠️ | ✅ | ✅ |

## Five rules

1. **Copyleft flows up, not down.** Permissive code can always enter a copyleft
   project; copyleft code can never enter a permissive one.
2. **Mixed code in one file takes the strictest license.**
3. **Separate processes / separate distribution units may use different licenses** —
   but "separate" is a technical question, not a declaration.
4. **AGPL's extra obligation propagates to the whole derivative work.**
5. **Patent terms can stack.** Apache-2.0's patent grant coexists with AGPL's;
   keep Apache notices.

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

## Seven traps

**"MIT is safest."** Safest for *users*, worst for *authors*. Converting an AGPL
project to MIT permanently gives up all leverage.

**"We only import it, that's not including it."** If it's compiled into the
artifact, it's included.

**"There's no LICENSE file, so it must be usable."** No license = all rights
reserved. Unusable by default.

**"Creative Commons works for code."** CC is designed for content, not software;
it lacks patent and source-form provisions.

**"The README says MIT, so it's MIT."** The `LICENSE` file governs. README
statements generally do not constitute a grant.

**"`-or-later` is the same as GPL-3.0."** Not the same. Confirm the code may
actually be upgraded.

**"All open source licenses are compatible."** Incompatibility is common.
GPL-2.0-only vs GPL-3.0, Apache-2.0 vs GPL-2.0.

## References

- SPDX License List: <https://spdx.org/licenses/>
- GNU license compatibility: <https://www.gnu.org/licenses/license-list.html>
- OSI approved licenses: <https://opensource.org/licenses>
