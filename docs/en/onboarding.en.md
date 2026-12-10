# Getting Started (English)

> Intended for a reader encountering this repository for the first time: 30 minutes
> suffice to understand the licensing situation. Chinese original: [../onboarding.md](../onboarding.md).

## 5-minute version

**In one sentence**: this project is AGPL-3.0. Commercial use is permitted without payment,
but where the software is offered as a service or distributed, the modifications must be
open-sourced.

| Activity | Open-sourcing required? |
|---|---|
| Personal use, or use inside the company | ❌ No |
| Modified, offered as a service (SaaS) | ✅ Yes, to the users |
| Distributed (binaries/images/source) | ✅ Yes, to recipients |

**Where open-sourcing is not possible, a commercial license is required.**

## 15-minute version: by role

### Engineer: adoption of the library

1. [decision-tree.en.md](decision-tree.en.md) (5-minute assessment)
2. [architecture-patterns.en.md](architecture-patterns.en.md) (identification of the applicable
   pattern)
3. [faq.en.md](faq.en.md) (specific questions)

**Three key points**: internal use creates no obligations; the same process or static
linking produces a derivative work; a separate process using standard protocols is usually
safe.

### Lawyer: risk assessment

1. [../LICENSE.zh-CN.md](../LICENSE.zh-CN.md) (unofficial Chinese translation; not binding)
2. [../../LICENSE](../agpl-text.md) (**the authoritative text**)
3. [agpl-guide.en.md](agpl-guide.en.md) (section by section)
4. [china-law.en.md](china-law.en.md) (Chinese legal framework)
5. [enforcement.en.md](enforcement.en.md) (consequences and case law)

### Procurement: decision on payment

1. [../../COMMERCIAL.md](../../COMMERCIAL.md) (one-line test)
2. Conclusion: **where open-sourcing is acceptable, no payment is required; otherwise
   payment is required.**

### Manager: decision-making

1. The 5-minute version above
2. [compliance-playbook.en.md](compliance-playbook.en.md) (team responsibilities)
3. [audit-checklist.en.md](audit-checklist.en.md) (pre-launch checks)

**Decision point**: the cost of compliance against the cost of a commercial license. The
latter is usually lower.

### Contribution

1. [../../CONTRIBUTING.md](../../CONTRIBUTING.md) (process)
2. [../../CLA.md](../../CLA.md) (**required**)

## 30-minute version

### Step 1: understanding the license (10 minutes)

**① It is an open source license that permits commercial use.**
It is not a "non-commercial" license. Revenue may be generated with the software without
payment to the author.

**② It has copyleft.**
Derivative works must remain AGPL-3.0. The scope depends on the degree of coupling.

**③ It has a network clause (Section 13).**
The only substantive difference from GPL:

```
GPL:  distribute binaries → open-source
      offer SaaS          → no obligation ← the hole

AGPL: distribute binaries → open-source
      offer SaaS          → open-source ← closed
```

### Step 2: assessment of the scenario (10 minutes)

Three questions:

1. **Whether the use is external** (distribution or network service)
2. **Whether the software has been modified**
3. **The degree of coupling**

### Step 3: selection of a route (10 minutes)

| Conclusion | Action |
|---|---|
| No obligations | Use permitted |
| Open-sourcing required | Prepare the Corresponding Source |
| Open-sourcing not possible | Obtain a commercial license |
| Uncertain | Treat as "open-sourcing required", or consult a lawyer |

## Common misconceptions

**"Open source means free of charge, so any use is permitted."**
Open source is a license, not a waiver of rights. Use that violates the conditions is
infringement.

**"The software is used internally only."**
The boundary requires verification: contractors, customers, and partners are not internal.

**"Renaming removes the obligation."**
The license constrains code, not names. Renaming addresses trademark only.

**"AGPL is too strict, so the library should be replaced."**
Replacement is possible, but the replacement cost must be assessed, and many "looser"
libraries are also in the GPL family.

**"Use without prior assessment."**
This is not a route but a risk.

**"A license is too expensive."**
The cost is usually far lower than that of being forced to stop a service or to open-source
a product line.

## Glossary reference

| Term | Meaning |
|---|---|
| **Convey** | Enable others to obtain copies |
| **Propagate** | A wider tier; running and private modification excluded |
| **Derivative work** | An adaptation; judged by coupling |
| **Corresponding Source** | Everything needed to produce that binary, not only `src/` |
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

## Further questions

1. Consult [faq.en.md](faq.en.md)
2. Open an [issue](https://github.com/Lucas8888-admin/agentdev/issues) with a `[FAQ]` prefix
3. For commercial licensing, refer to [../../COMMERCIAL.md](../../COMMERCIAL.md)

> Responses in this repository are engineering guidance, not legal advice.
