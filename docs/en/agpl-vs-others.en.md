# AGPL vs Other Licenses (English)

> Chinese original: [../agpl-vs-others.md](../agpl-vs-others.md).

## Decision space

| Goal | Candidate |
|---|---|
| Maximum adoption | MIT / Apache-2.0 |
| Derivatives must be open, SaaS excluded | GPL-3.0 |
| Derivatives must be open, **including SaaS** | **AGPL-3.0** |
| Only the library is copyleft | LGPL-3.0 |
| Only modified files are copyleft | MPL-2.0 |
| Keep a commercial window, convert later | BSL 1.1 |
| Block cloud vendors | SSPL (not open source) |
| Prohibit commercial use | PolyForm Noncommercial (not open source) |
| Small businesses free | PolyForm Small Business (not open source) |
| Full control | Closed source |

## AGPL vs GPL

The only difference is **Section 13**: where users interact with a modified version over
a network, the source must be provided to them.

```
Scenario: a company turns your code into a SaaS product

Under GPL:  no binary published → no distribution → no obligation → fully legal
Under AGPL: offering the service triggers Section 13 → must open-source
```

**GPL has a structural gap in the cloud era.** AGPL exists to close it; the name derives
from Affero, a company that provided network services.

**Cost**: many enterprise compliance policies exclude AGPL outright; parts of the
dependency ecosystem refuse AGPL dependencies.

**Circumstances favouring GPL**: desktop software or embedded libraries where SaaS is
irrelevant, or where commercial licensing is available as a fallback.

## AGPL vs MIT / Apache

MIT requires only that the copyright and permission notices be retained. **Nothing else**:
no copyleft, no source obligation, closed-source commercial use permitted, rebranding
permitted.

Apache-2.0 adds: an express patent grant, patent retaliation, NOTICE preservation, and a
trademark carve-out. Still permissive, with no derivative open-sourcing requirement.

**Circumstances favouring them**: frameworks, libraries and SDKs where adoption is the
goal and revenue derives from services or value-added offerings.

**Cost**: anyone may take the software, rename it and sell it, with nothing returned.

## AGPL vs LGPL / MPL

**LGPL**: dynamic linking does not impose the license on the main program; modification of
the library itself does. Suited to libraries, not applications.

**MPL**: file-level copyleft; only modified files must remain MPL. Suited to a core that
remains open with closed extensions.

**Reasons against these options**: this project requires whole-work copyleft **plus** the
network clause. Neither LGPL nor MPL provides both.

## AGPL vs BSL 1.1

BSL (from MariaDB) is not open source at release: non-production use is permitted,
production use is restricted (typically no competing service), and it **automatically
converts** to an open source license after a set date (usually Apache-2.0, default 4 years).

| Dimension | AGPL-3.0 | BSL 1.1 |
|---|---|---|
| OSI-approved | ✅ | ❌ |
| Commercial use | ✅ | ⚠️ restricted |
| Must open-source | ✅ derivatives | ❌ |
| Auto-converts | ❌ | ✅ |
| Enterprise acceptance | Low | Medium |
| GitHub detection | ✅ | ✅ |

**Circumstances favouring BSL**: a commercial window is required and the "not open
source" label is acceptable temporarily.

**Reasons against BSL**: the production-use restrictions are complex and vary per project,
which raises the cost of customer comprehension. The AGPL boundary is clearer:
open-source or purchase a license.

## AGPL vs SSPL

SSPL (MongoDB) triggers very broadly: at a certain scale, the entire service stack must be
open-sourced, including the provider's own operational tooling and monitoring.

OSI **rejected** SSPL because it restricts fields of use, violating the Open Source
Definition.

**Verdict**: stronger deterrence, at the cost of the "open source" label. Where the goal is
an open source project, SSPL cannot be used.

## AGPL vs Elastic License

Elastic License 2.0 imposes three limits: the software's main functionality may not be
provided as a managed service; license-key features may not be circumvented;
license-protected functionality may not be removed.

| Dimension | AGPL-3.0 | Elastic-2.0 |
|---|---|---|
| OSI-approved | ✅ | ❌ |
| Commercial use | ✅ | ⚠️ |
| Prohibits managed service | ❌ (only requires source) | ✅ |
| Derivatives must open-source | ✅ | ❌ |

**Circumstances favouring it**: software is sold and hosting by cloud vendors is to be
prevented. The cost: not open source, community erosion, exclusion from distributions.

## AGPL vs PolyForm

| License | Permits | Prohibits |
|---|---|---|
| PolyForm Noncommercial | Any non-commercial use | All commercial use |
| PolyForm Small Business | Small businesses (by revenue/headcount) | Large businesses |
| PolyForm Free Trial | 30-day trial | Use after |
| PolyForm Perimeter | Everything except competing products | Competing products |
| PolyForm Internal Use | Internal use | External distribution |

**Key judgment**: where the goal is that others may not make money from the software, AGPL
**cannot** achieve it. Only PolyForm Noncommercial can, at the cost of no longer being open
source.

## AGPL vs model licenses

See [model-licenses.en.md](model-licenses.en.md). Summary:

| Dimension | AGPL-3.0 | Kimi K3 License et al. |
|---|---|---|
| OSI-approved | ✅ | ❌ |
| GitHub detection | ✅ | ❌ |
| Semantics fit code | ✅ | ❌ (written for weights) |
| Boundary clarity | High (case law exists) | Low (no case law) |
| Stability | High (FSF-maintained) | Low (vendor can change) |

**A model license is not to be used as a code repository license.**

## AGPL vs closed source

| Pros | Cons |
|---|---|
| Full control | No adoption |
| No compliance disputes | No external auditing |
| Direct monetization | No contributions |
| No trademark issues | No ecosystem |

**Closed source is appropriate where** the business model depends entirely on code
exclusivity, no external contributions are required, and customers place no value on
openness.

**AGPL plus dual licensing is the middle path**: the ecosystem benefits of open source,
together with the ability to monetize.

## Summary table

| License | Open source | Commercial | Derivatives open | SaaS open | Prohibits commercial | Auto-converts | Enterprise acceptance |
|---|---|---|---|---|---|---|---|
| MIT | ✅ | ✅ | ❌ | ❌ | ❌ | — | Highest |
| Apache-2.0 | ✅ | ✅ | ❌ | ❌ | ❌ | — | Highest |
| MPL-2.0 | ✅ | ✅ | Partial | ❌ | ❌ | — | High |
| LGPL-3.0 | ✅ | ✅ | Library | ❌ | ❌ | — | High |
| GPL-3.0 | ✅ | ✅ | ✅ | ❌ | ❌ | — | Medium |
| **AGPL-3.0** | ✅ | ✅ | ✅ | **✅** | ❌ | — | Low |
| BSL 1.1 | ❌ | ⚠️ | ❌ | ❌ | ❌ | ✅ | Medium |
| SSPL | ❌ | ⚠️ | ❌ | ⚠️ | ❌ | — | Very low |
| Elastic-2.0 | ❌ | ⚠️ | ❌ | ❌ | ❌ | — | Low |
| PolyForm NC | ❌ | ❌ | ❌ | ❌ | ✅ | — | Low |
| Model licenses | ❌ | ✅ | ❌ | ❌ | ❌ | — | Low |
| Closed | ❌ | ✅ | — | — | — | — | — |

## This project's reasoning

```
Goal: stay open source, but reject closed-source SaaS free-riding

├─ MIT?          → no protection at all — rejected
├─ GPL-3.0?      → SaaS hole — rejected
├─ AGPL-3.0?     → closes the SaaS hole ✅
├─ BSL?          → not open source; conversion management is complex — rejected
├─ SSPL?         → not open source; scope too broad — rejected
└─ PolyForm NC?  → not open source — rejected

Conclusion: AGPL-3.0 + commercial licensing (dual licensing)
```
