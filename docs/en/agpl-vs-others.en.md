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

The only difference is **Section 13**: if users interact with your modified version
over a network, you must provide them the source.

```
Scenario: a company turns your code into a SaaS product

Under GPL:  no binary published → no distribution → no obligation → fully legal
Under AGPL: offering the service triggers Section 13 → must open-source
```

**GPL has a structural hole in the cloud era.** AGPL exists to close it — the name
comes from Affero, a company that provided network services.

**Cost**: many enterprise compliance policies exclude AGPL outright; parts of the
dependency ecosystem refuse AGPL dependencies.

**When to choose GPL instead**: desktop software or embedded libraries where SaaS is
irrelevant, or when you have commercial licensing as a fallback.

## AGPL vs MIT / Apache

MIT requires only: keep the copyright and permission notices. **Nothing else.** No
copyleft, no source obligation, closed-source commercial use allowed, rebranding allowed.

Apache-2.0 adds: an express patent grant, patent retaliation, NOTICE preservation, and
a trademark carve-out. Still permissive — no derivative open-sourcing.

**When to choose them**: frameworks, libraries, SDKs where adoption is the goal and
your revenue comes from services or value-add.

**Cost**: anyone can take it, rename it, and sell it with nothing coming back.

## AGPL vs LGPL / MPL

**LGPL**: dynamic linking does not impose the license on your main program; modifying
the library itself does. Suited to libraries, not applications.

**MPL**: file-level copyleft — only modified files must stay MPL. Suited to a core
that stays open with closed extensions.

**Why not here**: this project wants whole-work copyleft **plus** the network clause.
Neither LGPL nor MPL provides both.

## AGPL vs BSL 1.1

BSL (from MariaDB) is not open source at release: non-production use is allowed,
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

**When to choose BSL**: you want a commercial window and can accept the
"not open source" label temporarily.

**Why not here**: BSL's production-use restrictions are complex and vary per project,
raising customer comprehension cost. AGPL's boundary is clearer: open-source or buy.

## AGPL vs SSPL

SSPL (MongoDB) triggers extremely broadly: at a certain scale, you must open-source
the entire service stack — including your own operational tooling and monitoring.

OSI **rejected** SSPL because it restricts fields of use, violating the Open Source
Definition.

**Verdict**: stronger deterrence, but you lose the "open source" label. If your goal
is an open source project, you cannot use SSPL.

## AGPL vs Elastic License

Elastic License 2.0 imposes three limits: you may not provide the software's main
functionality as a managed service; you may not circumvent license-key features; you
may not remove license-protected functionality.

| Dimension | AGPL-3.0 | Elastic-2.0 |
|---|---|---|
| OSI-approved | ✅ | ❌ |
| Commercial use | ✅ | ⚠️ |
| Prohibits managed service | ❌ (only requires source) | ✅ |
| Derivatives must open-source | ✅ | ❌ |

**When to choose it**: you sell software and want to prevent hosting by cloud vendors.
The cost: not open source, community erosion, no inclusion in distributions.

## AGPL vs PolyForm

| License | Permits | Prohibits |
|---|---|---|
| PolyForm Noncommercial | Any non-commercial use | All commercial use |
| PolyForm Small Business | Small businesses (by revenue/headcount) | Large businesses |
| PolyForm Free Trial | 30-day trial | Use after |
| PolyForm Perimeter | Everything except competing products | Competing products |
| PolyForm Internal Use | Internal use | External distribution |

**Key judgment**: if your goal is "others may not make money from it", AGPL **cannot**
achieve that. Only PolyForm Noncommercial can — at the cost of no longer being open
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

**Do not use a model license as a code repository license.**

## AGPL vs closed source

| Pros | Cons |
|---|---|
| Full control | No adoption |
| No compliance disputes | No external auditing |
| Direct monetization | No contributions |
| No trademark issues | No ecosystem |

**Choose closed source when** your business model depends entirely on code exclusivity,
you need no external contributions, and your customers don't care about openness.

**AGPL + dual licensing is the middle path**: ecosystem benefits of open source, plus
the ability to monetize.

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
