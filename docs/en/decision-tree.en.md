# Decision Tree (English)

> One page for 90% of the questions. Chinese original: [../decision-tree.md](../decision-tree.md).

## Main tree

```
How will you use this project?
│
├─【1】Just reading the source
│   └→ ✅ No obligations (Section 2)
│
├─【2】Running it locally
│   └→ ✅ No obligations
│
├─【3】Internal deployment, employees only
│   ├─ 3a. Are all users employees of your legal entity?
│   │   ├─ Yes → ✅ No obligations
│   │   └─ No (contractors/partners/customers) → go to【5】
│   └─ 3b. Is public signup/access enabled?
│       ├─ No → ✅ No obligations
│       └─ Yes → go to【5】
│
├─【4】Modified, internal use only
│   └→ ✅ No obligations (Section 2: private modification)
│       But if the modified version goes external → go to【5】or【6】
│
├─【5】Offering a network service (SaaS / API / Web)
│   ├─ 5a. Did you modify the project?
│   │   ├─ No → ⚠️ Section 13 not triggered
│   │   │        (but offering a source link is recommended)
│   │   └─ Yes → ❌ Section 13 triggered
│   │            → must offer Corresponding Source to every user
│   └─ 5b. Is your frontend part of the same work?
│       ├─ Separate (standard HTTP, no shared code) → argue independent
│       └─ Coupled (shared code, built together) → frontend must also be open
│
├─【6】Distributing binaries / images / installers / source
│   ├─ 6a. Verbatim
│   │   └→ Section 4: attach license, keep notices, provide Corresponding Source
│   └─ 6b. Modified
│       └→ Sections 5 & 6: mark changes, whole work AGPL, full Corresponding Source
│
├─【7】Embedding in a closed-source product
│   ├─ 7a. Static link / same process / same compilation unit?
│   │   └→ ❌ Derivative work; open-source the whole thing or buy a license
│   ├─ 7b. Separate process + standard IPC/HTTP?
│   │   └→ ✅ Usually not a derivative work; keep deployments independent
│   └─ 7c. In-process plugin?
│       └→ ❌ Derivative work
│
├─【8】Shipping in hardware
│   ├─ 8a. Consumer product (personal/household)?
│   │   └→ ❌ Distribution + Installation Information required
│   └─ 8b. Industrial device / server?
│       └→ ⚠️ Distribution (Section 6); Installation Information usually n/a
│
├─【9】Fork, rename, publish
│   └→ ✅ Allowed
│       Requirements: keep notices, whole work AGPL, mark changes, non-confusing name
│
└─【10】Relicense as MIT and publish
    └→ ❌ Not allowed (derivatives must remain AGPL-3.0)
```

## Quick table

| Your action | §4 | §5 | §6 | §13 | Conclusion |
|---|---|---|---|---|---|
| Read source | — | — | — | — | None |
| Run locally | — | — | — | — | None |
| Intranet deployment | — | — | — | — | None |
| Internal modification | — | — | — | — | None |
| Distribute verbatim | ✅ | — | ✅ | — | Provide source |
| Distribute modified | ✅ | ✅ | ✅ | — | Provide source + mark changes |
| Modified as SaaS | — | — | — | ✅ | Source to users |
| Unmodified as SaaS | — | — | — | — | No mandatory obligation |
| Embed in closed product | — | ✅ | — | — | Open-source whole or buy license |
| Ship in hardware | — | ✅ | ✅ | — | Source + Installation Information |
| Fork and publish | ✅ | ✅ | ✅ | ✅ | Full compliance |

## Five decision points

### 1. Is it "external"?

**Judge by legal-entity boundary, not network boundary.**

| Who accesses | External? |
|---|---|
| Your employees | ❌ Internal |
| Contractor staff | ✅ External |
| Customers | ✅ External |
| Partners | ✅ External |
| Parent/subsidiary (separate entities) | ✅ Usually external |
| Unspecified public | ✅ External |

### 2. Is it "modified"?

Modification = any change requiring copyright permission: code, behavior-affecting
config, UI, added/removed features.

**Not modification**: environment variables, deployment parameters, external skins.

### 3. Is it "conveyed"?

| Action | Conveying? |
|---|---|
| Send an archive | ✅ |
| Push a Docker image | ✅ |
| Provide a download link | ✅ |
| Deploy on your own server | ❌ (not conveying, but may trigger §13) |
| Let a customer log into your system | ❌ not conveying, but §13 applies |

### 4. Is it a derivative work?

| Coupling | Leans |
|---|---|
| Static linking | Yes |
| Dynamic linking an AGPL library | Very likely |
| In-process plugin | Yes |
| Separate process + CLI | Usually no |
| Separate process + HTTP | Usually no |
| Same container | Favorable, not decisive |
| Shared database | Usually no |

**Unsure → treat as yes.**

### 5. Is it a "User Product"?

| Product | User Product? |
|---|---|
| Smart speaker, router, phone | ✅ |
| Household appliance | ✅ |
| Car (private) | ⚠️ May be disputed |
| Industrial controller | ❌ |
| Server | ❌ |

**Doubtful cases are resolved in favor of coverage.**

## Three ways out

```
1. Change the architecture → make it clearly not a derivative work
   (separate process + standard protocol)

2. Open-source → license the whole work under AGPL-3.0
   (commercial use is allowed; only disclosure is required)

3. Buy a license → commercial license exempts the disclosure obligations
```

**There is no fourth option.** "Probably nobody will notice" is not a path — it's
a risk.
