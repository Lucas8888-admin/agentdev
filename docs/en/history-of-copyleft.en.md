# A Short History of Copyleft (English)

> Chinese original: [../history-of-copyleft.md](../history-of-copyleft.md).

## 1980s: the printer episode

Richard Stallman, then at the MIT AI Lab, wanted to modify the driver of a Xerox
printer that kept jamming. Xerox refused to provide the source.

The grievance was not that the software cost money but that **the purchaser of the
device could still not change its behaviour.** The same grievance returns in 2007 as
AGPL's Installation Information clause.

1985: the Free Software Foundation is founded.

## 1989: GPLv1

**The innovation: copyleft.** Not waiving rights, but using copyright law to protect
freedom.

```
Proprietary: keep all rights → want to use it? negotiate
GPL:         keep copyright → grant broad rights, on condition that
                            derivatives carry the same terms
```

Context: Unix was fragmenting and vendors were enclosing public code. GPL was a direct
response to that enclosure.

## 1991: GPLv2 and Linux

GPLv2 clarified that **mere aggregation** does not spread the license, and stated the
distribution trigger more clearly.

1992: Linus Torvalds relicensed Linux from a custom license to GPLv2, a decision that
shaped the entire ecosystem.

### Reasons for Linux remaining on GPLv2

| Reason | Detail |
|---|---|
| Too many contributors | Thousands hold copyright; unanimous consent is impossible |
| Some contributors opposed v3 | Especially anti-Tivoization and patent terms |
| No CLA | Linus insists on DCO, not a CLA |

**This is itself a lesson**: once a license is released and contributors are dispersed,
it becomes practically unchangeable.

2004: **Welte v. Sitecom** (Germany) — the first European ruling that GPL is
enforceable and that violation constitutes infringement.

## 1999: the LGPL fork

If glibc were GPL, every program linking it would have to be open, which would render
free software unusable in many contexts.

**Solution**: the Library GPL (later Lesser GPL), permitting dynamic linking without
imposing the license on the main program.

**Cost**: LGPL weakened copyleft. It conceded that **to be adopted, free software
sometimes has to compromise**. That concession is the reference point for the AGPL
debate: AGPL chose not to compromise.

## 2002: Affero's first attempt

By 2000 the gap in GPLv2 was obvious:

```
Company takes GPL code → modifies it → runs it as a web service
→ never ships a binary → fully compliant with GPL
```

Lawful, but contrary to the intent of copyleft.

Affero Inc., a developer-community company whose own product was built on GPL code,
published **AGPLv1**: GPLv2 plus a network clause.

Limitations: based on GPLv2, imprecise wording, single-vendor push, GPLv2
compatibility problems.

## 2007: GPLv3 and AGPLv3

### Three new themes in GPLv3

| Theme | Section | Background |
|---|---|---|
| **Anti-Tivoization** | 6 (Installation Information) | TiVo used GPL software but locked the hardware |
| **Patents** | 11 | Microsoft's patent claims against Linux |
| **Anti-DRM-circumvention** | 3 | DMCA used to restrict modification |

### The TiVo problem

TiVo used Linux but locked the bootloader. That was lawful under GPLv2: source was
provided, but installation was not possible. Stallman considered this a betrayal of
GPL's spirit: **source that cannot be technically used is equivalent to source not
provided.**

GPLv3 Section 6 therefore requires Installation Information.

### The Linux non-adoption

Linus objected that anti-Tivoization limits the freedom of hardware vendors. Linux
remained on GPLv2, which materially reduced GPLv3's adoption, and by extension that of
AGPLv3.

### AGPLv3

FSF published AGPLv3 the same day: identical structure to GPLv3, with Section 13
replaced by the remote network interaction clause. GPLv3 Section 13 explicitly permits
combining GPLv3 and AGPLv3 code.

### Refinements of Section 13 relative to AGPLv1

| Aspect | AGPLv1 | AGPLv3 |
|---|---|---|
| Trigger | "providing a service over a computer network" | "remote users interacting with the modified version" |
| Recipients | users of the service | every such user |
| Content | source code | Corresponding Source (precisely defined) |
| Manner | unspecified | prominently, free of charge, standard means |

**The precision of AGPLv3 is a substantial reason for its adoption.**

## 2010s: the cloud conflict

```
Traditional software: sell licenses → users install it → distribution is visible
Cloud services:       sell services → code runs on the vendor's machines → invisible
```

Copyleft's triggers all depend on distribution. The cloud made distribution disappear.

| Project | Year | Move |
|---|---|---|
| MongoDB | 2018 | AGPLv3 → SSPL |
| Elasticsearch | 2021 | Apache-2.0 → Elastic License 2.0 |
| Redis | 2024 | BSD → RSALv2/SSPLv1 |
| HashiCorp | 2023 | MPL → BUSL |
| Terraform community | 2023 | forked OpenTofu |

**Pattern**: permissive or weak copyleft → cloud vendors free-ride → move to a
non-open-source license → community backlash → fork.

Consequences: the "open source" label lost value; foundation ownership rose as a
defence; forking became a routine response (OpenTofu, Valkey, OpenSearch).

## 2018–2024: the great relicensing

```
Permissive (MIT/Apache/BSD)
    ↓ cloud free-riding
Source-available (BSL/SSPL/Elastic)
    ↓ community backlash
Partial return to open source (AGPL or Apache)
```

Notable reversals: Elasticsearch moved to AGPLv3 in 2024; Redis's community forked
Valkey the same year; Sentry moved from BSL to FSL.

### Lessons

1. Relicensing permanently damages trust, even if reversed later.
2. Community forks are cheaper than expected.
3. Dual licensing plus a CLA is the most durable commercialization path (MySQL, Qt —
   twenty years and counting).
4. The "not open source" label entails the loss of distributions, enterprise
   procurement, and ecosystem tooling.

## 2024 onwards: AI and open-weight

| Dimension | Software | Models |
|---|---|---|
| Core asset | Source code | Weights + training data |
| Reproducibility | Compile it | Needs data and compute |
| Licensing tradition | Mature OSI system | Custom per vendor |

OSI published the **Open Source AI Definition (OSAID)** in 2024, requiring sufficient
**data information**. Most self-described "open" models fail it, providing weights and
partial code but not data information.

Vendors therefore switched wording from "open source model" to **"open-weight model"**.
The wording is accurate.

**Badgeware** rose: Kimi K2's Modified MIT, the Kimi K3 License, the Llama Community
License all follow one pattern, under which small-scale use is fully free and large
scale triggers attribution or negotiation. The OSI license-discuss list called it "a
new kind of badgeware license".

## Five patterns

**1. Every technology shift exposes a blind spot.**
1980s enclosure → GPL; 1990s libraries → LGPL; 2000s network services → AGPL; 2010s
cloud → SSPL/BSL; 2020s models → OSAID/badgeware. **Licenses always lag technology.**

**2. Tightening is easy; reversing is hard.**
Loosen → tighten: possible (handle contributors). Tighten → loosen: possible, but lost
trust is not recovered. Released versions remain open permanently.

**3. Adoption is inversely proportional to constraint.**

```
MIT/Apache  ████████████████████  highest adoption
LGPL/MPL    ██████████████
GPL         ██████████
AGPL        ████                  lowest in enterprise settings
Non-open     ██
```

**This curve is the decisive consideration in license selection.**

**4. The business model determines the license.**
Support/hosting → permissive. Enterprise edition → open core. Commercial licensing →
strong copyleft + CLA + dual licensing. Hardware → GPL (Installation Information
should be noted). Cloud service → AGPL or BSL.

**5. Individuals cannot change a license; foundations can.**
Linux is fixed on GPLv2 because of contributor count. Relicensing by a single company
invites a fork. Donating to a foundation stabilizes the license.

## Timeline

| Year | Event |
|---|---|
| 1983 | GNU project starts |
| 1985 | FSF founded |
| 1989 | GPLv1 |
| 1991 | GPLv2; Linux released |
| 1992 | Linux moves to GPLv2 |
| 1999 | LGPL 2.1 |
| 2002 | Affero GPL v1 |
| 2004 | Welte v. Sitecom |
| 2007 | GPLv3 + AGPLv3 |
| 2008 | Jacobsen v. Katzer |
| 2017 | Artifex v. Hancom |
| 2018 | MongoDB moves to SSPL |
| 2019 | Digital Heaven v. Youzi (China's first GPL case) |
| 2021 | SPC `2063号`; Elasticsearch relicenses |
| 2021 | Oracle v. Google |
| 2023 | HashiCorp moves to BUSL; OpenTofu fork |
| 2024 | OSAID; Redis relicenses; Valkey fork |
| 2024 | Elasticsearch returns to AGPLv3 |
| 2026 | Kimi K3 License (open-weight + badgeware) |
