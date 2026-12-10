# Implementation Roadmap (English)

> A 90-day path from the absence of any process to a functioning compliance system.
> Chinese original: [../implementation-roadmap.md](../implementation-roadmap.md).

## Phase 0 — Baseline (week 1)

**Goal**: establishment of the current position. No change is made at this stage.

| # | Action | Output |
|---|---|---|
| 1 | Pick one representative product | Selected product |
| 2 | Generate an SBOM | `sbom.json` |
| 3 | Extract copyleft components | Component list |
| 4 | Check for denied licenses | Risk list |
| 5 | Check source-provision status | Status note |
| 6 | Check whether an owner exists | Org status |

**Acceptance criterion**: the organization is able to answer three questions: which
copyleft components are in use; whether denied licenses are present; and whether source is
provided when the software is distributed or offered as a service.

**Effort**: approximately 3 person-days.

## Phase 1 — Containment of immediate risk (weeks 2–4)

Priorities:

```
P0: denied licenses (GPL-2.0-only, NC variants, no license) → replace or remove now
P1: SaaS without a source endpoint → add it now
P2: artifacts missing LICENSE → fix at the next release
P3: dead links → fix now + add monitoring
```

| # | Action | Owner |
|---|---|---|
| 1 | Replace denied-license components | Engineering |
| 2 | Add SaaS source endpoints | Engineering + Ops |
| 3 | Fix dead links | Ops |
| 4 | Add link monitoring | Ops |
| 5 | Appoint a compliance owner | Management |
| 6 | Build the component inventory | Compliance |

**Acceptance criteria**: the scan reports zero D-class licenses; a spot-check of three
services confirms that every source endpoint opens; and monitoring alerts are raised.

## Phase 2 — Process construction (weeks 5–8)

**Goal**: compliance is embedded in the process rather than dependent on individual
recollection.

| # | Action | Output |
|---|---|---|
| 1 | Write the open source policy | Policy document |
| 2 | Add a dependency table to the PR template | Template |
| 3 | Add compliance items to the release checklist | Checklist |
| 4 | Define the architecture assessment process | Process doc |
| 5 | Add open source clauses to procurement contracts | Contract template |
| 6 | Run one company-wide briefing | Training record |

**The policy is limited to five pages**: scope; license classes (A/B/C/D); approval flow;
owner; violations. Template: [templates/corporate-policy.md](../templates/corporate-policy.md).

## Phase 3 — Automation (weeks 9–12)

| # | Action | Tool |
|---|---|---|
| 1 | SBOM generation in CI | syft / cdxgen |
| 2 | License allowlist check | custom script |
| 3 | Secret scanning | gitleaks |
| 4 | Automatic source package generation | script |
| 5 | Source link monitoring | monitoring system |
| 6 | Vulnerability scanning tied to the SBOM | trivy / grype |

**Acceptance criteria**. All four conditions must be satisfied:
- A GPL-2.0-only dependency is deliberately committed → CI blocks it
- A fake secret is deliberately committed → CI blocks it
- The release process produces a source package automatically
- A broken source link triggers an alert

**Where any of these four conditions fails, the automation work is not complete.**

Reference: [`.github/workflows/license-check.yml`](https://github.com/Lucas8888-admin/agentdev/blob/main/.github/workflows/license-check.yml).

## Phase 4 — Systematization (months 3–6)

- Coverage of all product lines, not only the pilot
- Construction and closure of a historical issue log
- Vendor management (onboarding, acceptance, audit)
- M&A diligence process
- Annual audit cadence
- Ongoing training

**Acceptance criterion**: within one business day, the following can be produced for any
product: its SBOM, the assessment record for any copyleft component, the source package for
any version, and the policy together with the owner list.

**These are precisely the items requested in due diligence.**

## Paths by starting point

### A. No process in place (most common)
Phase 0 (one product) → Phase 1 → Phase 2 → Phase 3 → rollout over 3–6 months.

### B. SBOM exists, no process
Proceed directly to Phase 2. The focus is the policy, the checklists, and a named owner.

### C. Complaint already received
Immediate steps: stop the violation, preserve evidence, and involve legal. Remediation is
completed within 30 days; Phase 0 onwards is then executed at higher priority. Refer to
[templates/incident-response.md](../templates/incident-response.md).

### D. Fundraising or M&A
Weeks 1–2: full baseline. Weeks 3–4: containment. Weeks 5–8: completion of the
documentation set. Weeks 9–12: mock due diligence. Refer to
[merger-due-diligence.en.md](merger-due-diligence.en.md).

## Seven common blockers

| Blocker | Fix |
|---|---|
| No dedicated staff | Assign a 0.2 FTE owner; embed checks into the existing process |
| Engineering resistance | Automation performs the block; no argument arises |
| Limited legal understanding of the technology | Provide [architecture-patterns.en.md](architecture-patterns.en.md) |
| Extensive legacy debt | Process only what is still distributed or served |
| Inaccurate SBOM | Generate from the final artifact, not the source tree |
| Recurring source link failures | Ship the source in the release process, not on a separate page |
| Limited leadership engagement | Present the figure: the worst case is a discontinued product line |

## One-page plan

| Phase | Weeks | Key actions | Deliverables | Owner |
|---|---|---|---|---|
| 0 | 1 | Baseline one product | SBOM + risk list | |
| 1 | 2–4 | Containment of immediate risk | Denied licenses at zero + monitoring | |
| 2 | 5–8 | Process construction | Policy + checklists + training | |
| 3 | 9–12 | Automation | CI + scripts | |
| 4 | 3–6 mo | Rollout | Full SBOM + inventory | |
