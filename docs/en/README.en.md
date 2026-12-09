# agentdev — Licensing & Compliance

> English summary. The authoritative Chinese documentation lives in the repository root.

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](../agpl-text.md)

## License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.
The full text is in [LICENSE](../agpl-text.md).

AGPL-3.0 is GPL-3.0 plus one addition: **Section 13 (Remote Network Interaction)**.
It exists to prevent someone from taking this project, modifying it, and running it
as a closed-source network service.

Copyright is held solely by Lucas8888-admin. The project uses a **dual-licensing**
model: AGPL-3.0 for open source use, commercial license for closed-source use.
See [COMMERCIAL.md](../../COMMERCIAL.md).

## 30-second decision

```
How will you use it?
│
├─ Read the code, run it locally
│     → No obligations
│
├─ Deploy internally, employees only
│     → No obligations
│
├─ Modify it, still internal only
│     → No obligations
│
├─ Distribute binaries / images / packages
│     → Must provide the complete Corresponding Source (Section 6)
│
├─ Modify it and offer it as a network service
│     → Must provide the Corresponding Source to your users (Section 13)
│
├─ Embed it in a closed-source product you sell
│     → Open-source that product under AGPL-3.0
│       or → buy a commercial license
│
└─ Any of the above is impossible
      → Buy a commercial license
```

**In one sentence: internal use is unrestricted; anything external requires
open-sourcing; if you can't open-source, buy a license.**

## What you may do

All of the following require **no permission, no notice, no payment**:

- Download, read, compile, run the project
- Deploy on your own machines, corporate intranet, private cloud
- Modify the source, as much as you like
- Build internal tooling on top of it
- Use it for teaching, research, security auditing
- Distribute source or binaries (while fulfilling the obligations below)
- **Use it commercially** — AGPL-3.0 lets you make money with it
- Use the **output** of the program for anything — output is not covered
- Charge for consulting, support, training, or custom development

## What you must do

| Your action | Obligation |
|---|---|
| Distribute unmodified source | Keep `LICENSE`, copyright notices, and change notices |
| Distribute modified source | All of the above + license your modifications under AGPL-3.0 |
| Distribute binaries | Provide the complete **Corresponding Source** (Section 6) |
| Offer a modified version over a network | Provide the complete Corresponding Source to each user (Section 13) |
| Any distribution or service | Keep the "no warranty" notice; do not imply endorsement |

**"Corresponding Source"** means everything needed to generate, install, and run that
binary: all source code, build scripts, installation information, and the interface
definition files. Handing over a `src/` directory, or a link to the upstream original,
**does not satisfy** the requirement.

## Where the free boundary is

**Purely internal use, with no access provided to any third party (neither by
distribution nor over a network) — no obligations at all.**

This is exactly the difference between GPL and AGPL:

- **GPL-3.0** treats "providing a service over a network" as **not** distribution.
  A company could take GPL code, close it, and sell it as SaaS without ever
  publishing anything.
- **AGPL-3.0** Section 13 closes that hole: if users interact with your modified
  version over a network, you must offer them the source.

## Comparison

| License | Commercial use | Source required on distribution | **Source required for SaaS** | Derivative must use same license |
|---|---|---|---|---|
| MIT | ✅ | ❌ | ❌ | ❌ |
| Apache-2.0 | ✅ | ❌ | ❌ | ❌ |
| MPL-2.0 | ✅ | Modified files only | ❌ | Modified files only |
| LGPL-3.0 | ✅ | Library only | ❌ | Library only |
| GPL-3.0 | ✅ | ✅ | ❌ | ✅ |
| **AGPL-3.0** | ✅ | ✅ | **✅** | ✅ |
| BSL 1.1 | ⚠️ restrictions | depends | depends | ❌ |
| PolyForm Noncommercial | ❌ prohibited | — | — | — |

## Common misconceptions

**"We only use it internally, do we have to open-source?"**
No. Internal use is neither distribution nor a network service.

**"We run a SaaS, but only for our own employees."**
A purely internal system with no third-party access is generally fine. But
contractors, partners, and customers are third parties — that counts as external.

**"We push a Docker image to a public registry — is that distribution?"**
Yes. The image contains the compiled program. You must provide the source.

**"We renamed it and changed the UI, so we're fine."**
No. AGPL constrains the code, not the name. Renaming only affects trademark.

**"Our frontend calls an AGPL backend — must the frontend be open-sourced?"**
**This is the most contested area in AGPL and there is no settled answer.**
The conservative reading: if the frontend and backend share code, are built
together, or are tightly coupled, treat them as one work. If you're unsure,
assume yes — or buy a commercial license.

**"The original author violated AGPL too, so they can't sue us."**
Wrong. Chinese courts have held that a developer's own breach is a contractual
matter and does not invalidate their copyright. See `(2021)最高法知民终51号`.

## Compliance checklist

Before using this project commercially:

- [ ] Do we **distribute** it (binaries, images, installers, source)?
- [ ] Do we **modify** it?
- [ ] Do we **provide a network service** based on it to third parties?
- [ ] If any answer is yes: can we provide the **complete Corresponding Source**?
- [ ] Is our build **reproducible** enough to prove source ↔ binary correspondence?
- [ ] Have we kept the original copyright notices and `LICENSE`?
- [ ] Have we documented what we changed and when?
- [ ] Is our product name free of conflict with this project's name?
- [ ] Are all third-party dependencies AGPL-3.0 compatible?
- [ ] Is our "internal use" really internal (no contractors, customers, partners)?
- [ ] If any of the above is impossible, have we considered a commercial license?

## Documentation index

### Licensing & legal

| File | Content |
|---|---|
| [../../LICENSE](../agpl-text.md) | AGPL-3.0 official text — the only authoritative version |
| [../agpl-guide.md](../agpl-guide.md) | Section-by-section guide (Chinese) |
| [../LICENSE.zh-CN.md](../LICENSE.zh-CN.md) | Unofficial Chinese translation (**not legally binding**) |
| [../licensing-matrix.md](../licensing-matrix.md) | License compatibility matrix |
| [../enforcement.md](../enforcement.md) | Breach consequences and Chinese case law |
| [../china-law.md](../china-law.md) | Chinese legal framework |
| [../faq.md](../faq.md) | 70 Q&A (Chinese) |

### Practical compliance

| File | Content |
|---|---|
| [../decision-tree.md](../decision-tree.md) | One-page decision tree |
| [../architecture-patterns.md](../architecture-patterns.md) | 12 architecture patterns analyzed |
| [../compliance-playbook.md](../compliance-playbook.md) | Enterprise compliance playbook |
| [../release-process.md](../release-process.md) | Compliance steps in the release pipeline |
| [../sbom-guide.md](../sbom-guide.md) | SBOM generation guide |
| [../audit-checklist.md](../audit-checklist.md) | Audit checklist |
| [../templates/](../templates/) | Ready-to-use templates |

## Commercial licensing

AGPL-3.0's obligations don't fit every scenario — closed-source delivery,
contractual bans on disclosing source, corporate policies that exclude AGPL.
In those cases a **commercial license** is available.

Open an [issue](https://github.com/Lucas8888-admin/agentdev/issues) with a
`[commercial]` prefix, or contact [@Lucas8888-admin](https://github.com/Lucas8888-admin).

## Trademark

**The code license does not cover the name or logo.** You may fork and modify
the code, but you may not keep using `agentdev` as the name of your distribution
or service. See [TRADEMARK.md](../../TRADEMARK.md).

## Contributing

Read [CONTRIBUTING.md](../../CONTRIBUTING.md) and sign [CLA.md](../../CLA.md)
before submitting a pull request. **PRs without a signed CLA will not be merged.**

## Versioning

- License changes bump the major version.
- Grants already made are irrevocable: users who obtained the code under a
  previous license keep those rights.
- This project has used MIT, then GPL-3.0, now AGPL-3.0. **Old commits remain
  available under their original license.**

## Copyright

Copyright (C) 2026 Lucas8888-admin

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU Affero General Public License as published by the Free
Software Foundation, either version 3 of the License, or (at your option) any
later version.

This program is distributed in the hope that it will be useful, but **WITHOUT
ANY WARRANTY**; without even the implied warranty of MERCHANTABILITY or FITNESS
FOR A PARTICULAR PURPOSE. See [LICENSE](../agpl-text.md) for details.
