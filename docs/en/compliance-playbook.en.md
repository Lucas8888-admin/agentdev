# Compliance Playbook (English)

> For enterprises adopting this project in production. Roles, decision flow,
> deliverables, and audit trail. Not legal advice.
> Chinese original: [../compliance-playbook.md](../compliance-playbook.md).

## Allocation of responsibilities

| Role | Responsibility | Deliverable |
|---|---|---|
| **Architect** | Determine coupling; whether a derivative work arises | Architecture assessment with diagram |
| **Engineering** | Reproducible builds; maintain source archives | Build scripts, source archive |
| **Legal / Compliance** | Scope of obligations; review public statements; licensing | Written opinion, license certificate |
| **Ops / SRE** | Keep the source endpoint reachable | Source download page, monitoring |
| **Product** | Source link in UI; name compliance | Screenshot, naming confirmation |

**Ops is the most commonly forgotten role.** Many companies achieve compliance at
launch, after which the source link returns 404 six months later, which is equivalent to
never having complied.

---

## Step 1: Applicability of obligations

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
        → cannot → obtain a commercial license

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

**Where the answer is "yes" or "cannot be determined", two options exist: open-source
the whole work, or obtain a commercial license.** Reliance on "probably not" is not
advisable, the downside being an entire product line.

---

## Step 2: Whether "internal" is internal

| Scenario | Internal | Note |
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

**Rule: judgment follows the legal-entity boundary, not the network boundary.** An
intranet is not the same as "internal".

---

## Step 3: Preparation of deliverables

### Required contents of the source package

- [ ] The complete source of **the version distributed** (not upstream)
- [ ] All modifications made
- [ ] Build scripts (Makefile, package.json, CMakeLists, …)
- [ ] Inputs to code generators
- [ ] Installation instructions
- [ ] A copy of `LICENSE`
- [ ] Change notes (what and when)
- [ ] Third-party dependency list with licenses

### Items not required

- System libraries, compilers, general toolchains
- Code unrelated to producing that binary
- Customer data, keys, credentials

### Three delivery methods

| Method | Applies to | Note |
|---|---|---|
| Accompany with source | Physical media | Include in the delivery |
| Written offer | Physical media | ≥ 3 years, keep a contact |
| Network access | Network distribution / SaaS | **Same place, free, permanently live** |

Network access is the most common method and the most fragile: dead links, login
walls, private repositories, and partial source all count as non-compliance.

---

## Templates

### A. Source link on a SaaS UI

Placement is in "About", "Legal", or the footer, and the link **must be
prominent**:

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

**Generation of the SBOM is automated.** A hand-maintained inventory is stale within
three months.

---

## Six common violations

### 1. Public image without source
> A Docker image was pushed to a public registry, the README mentions agentdev, and no
> source is provided.

Violates Section 6. Remedy: a source download link attached per image tag.

### 2. SaaS with only a passing mention in docs
> Product docs mention "uses open source agentdev" but provide no source.

Violates Section 13. "Prominent" is required; a buried doc line is not sufficient.

### 3. Link points upstream
> The upstream GitHub URL was provided, but 200 lines were modified.

Violates Section 13. The source of the *modified* version must be provided.

### 4. Contractor access
> Intranet only, but VPN accounts for the outsourced team.

Violates Section 13, a contractor being a third party.

### 5. Tivoization
> Shipped in custom hardware, source provided, bootloader locked.

Violates Section 6's Installation Information requirement.

### 6. Dead link
> Source page shipped at launch; site refactored six months later; link returns 404.

Violates Section 13 (a continuing obligation). Monitoring is required.

---

## Pre-launch review (5 minutes)

1. Whether this release added or upgraded AGPL/GPL components, checked against the SBOM diff
2. If so, whether the assessment record has been updated
3. Where source must be provided, whether the package has been generated and archived
4. Whether the source endpoint is reachable, verified at the time of review
5. Whether the license notices in the UI remain accurate
6. Whether the product name remains free of trademark conflict

**These six items should be incorporated into the release checklist; doing so is an
order of magnitude cheaper than remediation.**
