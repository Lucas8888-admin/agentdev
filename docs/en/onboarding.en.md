# Getting Started (English)

> For someone encountering this repository for the first time: 30 minutes to
> understand the licensing situation. Chinese original: [../onboarding.md](../onboarding.md).

## 5-minute version

**One sentence**: this project is AGPL-3.0. You can use it commercially for free, but
if you offer it as a service or distribute it, you must open-source your modifications.

| What you're doing | Must you open-source? |
|---|---|
| Using it yourself, or inside your company | ❌ No |
| Modified, offered as a service (SaaS) | ✅ Yes, to your users |
| Distributing it (binaries/images/source) | ✅ Yes, to recipients |

**If you can't, buy a commercial license.**

## 15-minute version: by role

### Engineer, want to use the library

1. [decision-tree.en.md](decision-tree.en.md) — 5-minute assessment
2. [architecture-patterns.en.md](architecture-patterns.en.md) — find your pattern
3. [faq.en.md](faq.en.md) — specific questions

**Three things to remember**: internal use has zero obligations; same process or
static linking means derivative; separate process with standard protocols is usually safe.

### Lawyer, assessing risk

1. [../LICENSE.zh-CN.md](../LICENSE.zh-CN.md) — unofficial Chinese translation (not binding)
2. [../../LICENSE](../agpl-text.md) — **the authoritative text**
3. [agpl-guide.en.md](agpl-guide.en.md) — section-by-section
4. [china-law.en.md](china-law.en.md) — Chinese legal framework
5. [enforcement.en.md](enforcement.en.md) — consequences and case law

### Procurement, deciding whether to pay

1. [../../COMMERCIAL.md](../../COMMERCIAL.md) — one-line test
2. Conclusion: **if you can accept open-sourcing, don't pay; otherwise pay.**

### Manager, making a decision

1. The 5-minute version above
2. [compliance-playbook.en.md](compliance-playbook.en.md) — team responsibilities
3. [audit-checklist.en.md](audit-checklist.en.md) — pre-launch checks

**Decision point**: compliance cost vs commercial license cost. Usually the latter is lower.

### Want to contribute

1. [../../CONTRIBUTING.md](../../CONTRIBUTING.md) — process
2. [../../CLA.md](../../CLA.md) — **required**

## 30-minute version

### Step 1: understand the license (10 minutes)

**① It is an open source license that permits commercial use.**
Not "non-commercial". You can make money with it without paying the author.

**② It has copyleft.**
Derivatives must remain AGPL-3.0. The scope depends on coupling.

**③ It has a network clause (Section 13).**
The only substantive difference from GPL:

```
GPL:  distribute binaries → open-source
      offer SaaS          → no obligation ← the hole

AGPL: distribute binaries → open-source
      offer SaaS          → open-source ← closed
```

### Step 2: assess your scenario (10 minutes)

Three questions:

1. **Is it external?** (distribution or network service)
2. **Did you modify it?**
3. **How tight is the coupling?**

### Step 3: choose a path (10 minutes)

| Conclusion | Action |
|---|---|
| No obligations | Use it |
| Must open-source | Prepare the Corresponding Source |
| Cannot open-source | Buy a commercial license |
| Unsure | Treat as "must open-source", or consult a lawyer |

## Common first reactions (all wrong)

**"Open source means free, so anything goes."**
Open source is a license, not a waiver. Violating conditions is infringement.

**"We only use it internally."**
Verify the boundary — contractors, customers, and partners are not internal.

**"We renamed it, so we're fine."**
The license constrains code, not names. Renaming only addresses trademark.

**"AGPL is too strict, let's switch libraries."**
Possible, but assess the replacement cost — and many "looser" libraries are also GPL-family.

**"Let's just use it and see."**
That is not a path, it is a risk.

**"A license is too expensive."**
Usually far cheaper than being forced to stop a service or open-source a product line.

## Glossary quick reference

| Term | Meaning |
|---|---|
| **Convey** | Enable others to obtain copies |
| **Propagate** | A wider tier; running and private modification excluded |
| **Derivative work** | An adaptation; judged by coupling |
| **Corresponding Source** | Everything needed to produce that binary, not just `src/` |
| **Copyleft** | Requires derivatives to use the same license |
| **Dual licensing** | Offering both an open source and a commercial license |
| **CLA** | Contributor License Agreement; preserves relicense rights |

Full glossary: [glossary.en.md](glossary.en.md).

## File map

```
Read first
├── ../../LICENSE          authoritative text
└── README.md              project overview

Assess your scenario
├── decision-tree.en.md
├── architecture-patterns.en.md
└── industry-cases.en.md

Go deeper
├── agpl-guide.en.md
├── ../LICENSE.zh-CN.md    unofficial translation
└── glossary.en.md

To implement
├── compliance-playbook.en.md
├── release-process.en.md
├── sbom-guide.en.md
└── audit-checklist.en.md

Legal and risk
├── china-law.en.md
├── enforcement.en.md
└── licensing-matrix.en.md

To contribute
├── ../../CONTRIBUTING.md
├── ../../CLA.md
└── maintainer-guide.en.md
```

## Still have questions

1. Check [faq.en.md](faq.en.md)
2. Open an [issue](https://github.com/Lucas8888-admin/agentdev/issues) with a `[FAQ]` prefix
3. For commercial licensing, see [../../COMMERCIAL.md](../../COMMERCIAL.md)

> Responses in this repository are engineering guidance, not legal advice.
