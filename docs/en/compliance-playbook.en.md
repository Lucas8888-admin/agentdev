# Compliance Playbook (English)

> For enterprises adopting this project in production. Roles, decision flow,
> deliverables, and audit trail. Not legal advice.
> Chinese original: [../compliance-playbook.md](../compliance-playbook.md).

## Who owns what

| Role | Responsibility | Deliverable |
|---|---|---|
| **Architect** | Determine coupling; is it a derivative work? | Architecture assessment with diagram |
| **Engineering** | Reproducible builds; maintain source archives | Build scripts, source archive |
| **Legal / Compliance** | Scope of obligations; review public statements; licensing | Written opinion, license certificate |
| **Ops / SRE** | Keep the source endpoint reachable | Source download page, monitoring |
| **Product** | Source link in UI; name compliance | Screenshot, naming confirmation |

**Ops is the most commonly forgotten role.** Many companies get compliance right
at launch, then the source link 404s six months later — which is the same as never
having complied.

---

## Step 1 — Determine whether obligations apply

```
1. Did we give the binary/image/installer to anyone outside our legal entity?
   (customers, contractors, partners, the public)
   → Yes → Section 6: provide Corresponding Source

2. Did we modify the project?
   → Yes → go to 3

3. Is the modified version offered over a network to third parties?
   → Yes → Section 13: provide source to each user

4. Is the project compiled into the same executable/process as our code?
   → Yes → derivative work; the whole work must be AGPL-3.0
        → can't → buy a commercial license

5. Do we use the project name in a product name/domain/image name?
   → Yes → trademark license needed; see ../../TRADEMARK.md
```

### Derivative-work signals

| Signal | Leans |
|---|---|
| Static linking, `#include`, same compilation unit | **Yes** |
| Dynamic linking an AGPL library | **Very likely** |
| Same-process call (FFI, plugin loading) | **Yes** |
| Separate process + standard IPC (pipes, sockets, queues) | Usually **no** |
| Separate process + HTTP/REST/gRPC | Usually **no**, but contested |
| Shared data structure definitions, shared build | **Yes** |
| Merely co-located on one machine | **No** |
| Merely sharing a database | Usually **no** |

**If the answer is "yes" or "can't tell", you have two options: open-source the
whole work, or buy a license.** Do not gamble on "probably not" — the downside
is an entire product line.

---

## Step 2 — Is "internal" really internal?

| Scenario | Internal? | Note |
|---|---|---|
| Employees at their desks | ✅ | — |
| Intranet, employees only | ✅ | — |
| Accounts for a **contractor** | ❌ | Separate legal entity |
| Accounts for a **customer** | ❌ | Clearly external |
| API for a **partner** | ❌ | Clearly external |
| Deployed on customer premises | ❌ | Delivery is distribution |
| Parent ↔ subsidiary | ⚠️ | Separate entities usually external |
| Free public beta / demo | ❌ | Open to unspecified persons |
| Internal system with public signup | ❌ | Effectively external |

**Rule: judge by legal-entity boundary, not by network boundary.** An intranet is
not the same as "internal".

---

## Step 3 — Prepare deliverables

### What the source package must contain

- [ ] The complete source of **the version you distribute** (not upstream)
- [ ] All your modifications
- [ ] Build scripts (Makefile, package.json, CMakeLists, …)
- [ ] Inputs to code generators
- [ ] Installation instructions
- [ ] A copy of `LICENSE`
- [ ] Change notes (what and when)
- [ ] Third-party dependency list with licenses

### Not required

- System libraries, compilers, general toolchains
- Code unrelated to producing that binary
- Customer data, keys, credentials

### Three delivery methods

| Method | Applies to | Note |
|---|---|---|
| Accompany with source | Physical media | Include in the delivery |
| Written offer | Physical media | ≥ 3 years, keep a contact |
| Network access | Network distribution / SaaS | **Same place, free, permanently live** |

Network access is the most common and the most fragile: dead links, login walls,
private repos, partial source — all count as non-compliance.

---

## Templates

### A. Source link on a SaaS UI

Place in "About", "Legal", or the footer — **must be prominent**:

```markdown
## Open Source License

This service is built on agentdev, licensed under the GNU Affero General
Public License v3.0.

In accordance with AGPL-3.0 Section 13, the complete Corresponding Source
of this service is available here:

- Source download: https://example.com/source/agentdev-<version>.tar.gz
- Build instructions: https://example.com/source/BUILD.md
- Full license text: https://example.com/source/LICENSE

Modifications are documented in CHANGES.md inside the source package.

This program is distributed WITHOUT ANY WARRANTY.
```

### B. Written offer accompanying binaries

```
SOURCE CODE OFFER

This product contains software licensed under the GNU Affero General
Public License v3.0.

For three (3) years from delivery, anyone in possession of this product may
obtain the complete Corresponding Source free of charge by:

  Written request: <Company>, <Address>
  Email: <email>
  Download: <URL>

We will provide the source within thirty (30) days, on a durable physical
medium (media cost only) or via network access.

THIS PROGRAM IS DISTRIBUTED WITHOUT ANY WARRANTY.
```

### C. Internal compliance record

```markdown
# AGPL Compliance Record

- Date:
- Assessed by:
- Product/service:
- Component: agentdev <version> <commit>
- Usage: [ ] internal [ ] distribute binaries [ ] SaaS [ ] embedded in closed product
- Modified: [ ] no [ ] yes (see CHANGES.md)
- Architecture: [ ] separate process [ ] dynamic link [ ] static link [ ] same executable
- Conclusion: [ ] no obligation [ ] provide source [ ] buy commercial license
- Basis: (cite specific sections of ../agpl-guide.md)
- Deliverables location:
- Next review: (every 6 months)
```

---

## Audit trail

| Item | Keep | Retention |
|---|---|---|
| SBOM | Name, version, license, introduction date | Product lifetime + 3 years |
| Assessment record | Template C, complete | Same |
| Source package | Per release | Same |
| Delivery records | To whom, when, how | Same |
| License certificates | Commercial agreements | Permanent |
| Build environment | Reproducible build image digests | Same |

**Generate the SBOM automatically.** A hand-maintained inventory is stale within
three months.

---

## Six common violations

### 1. Public image, no source
> Pushed a Docker image to a public registry, README mentions agentdev, no source.

Violates Section 6. Remedy: attach a source download link per image tag.

### 2. SaaS with only a passing mention in docs
> Product docs mention "uses open source agentdev" but provide no source.

Violates Section 13. "Prominent" is required; a buried doc line is not.

### 3. Link points upstream
> Provided the upstream GitHub URL, but modified 200 lines.

Violates Section 13. Must provide *your* modified version's source.

### 4. Contractor access
> Intranet only, but VPN accounts for the outsourced team.

Violates Section 13 — a contractor is a third party.

### 5. Tivoization
> Shipped in custom hardware, source provided, bootloader locked.

Violates Section 6's Installation Information requirement.

### 6. Dead link
> Source page shipped at launch; site refactored six months later; link 404s.

Violates Section 13 (a continuing obligation). Monitor it.

---

## Pre-launch review (5 minutes)

1. Did this release add or upgrade AGPL/GPL components? → check SBOM diff
2. If yes: is the assessment record updated?
3. If source must be provided: is the package generated and archived?
4. Is the source endpoint reachable? → click it now
5. Are the license notices in the UI still accurate?
6. Is the product name still free of trademark conflict?

**Put these six into your release checklist. It is an order of magnitude cheaper
than remediation.**
