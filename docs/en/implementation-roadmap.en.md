# Implementation Roadmap (English)

> 90 days from "no process at all" to a working compliance system.
> Chinese original: [../implementation-roadmap.md](../implementation-roadmap.md).

## Phase 0 — Baseline (week 1)

**Goal**: understand where you are. **Don't change anything yet.**

| # | Action | Output |
|---|---|---|
| 1 | Pick one representative product | Selected product |
| 2 | Generate an SBOM | `sbom.json` |
| 3 | Extract copyleft components | Component list |
| 4 | Check for denied licenses | Risk list |
| 5 | Check source-provision status | Status note |
| 6 | Check whether an owner exists | Org status |

**Acceptance**: you can answer three questions — which copyleft components do we use;
are there denied licenses; when we distribute or offer a service, do we provide source?

**Effort**: about 3 person-days.

## Phase 1 — Stop the bleeding (weeks 2–4)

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

**Acceptance**: scan shows zero D-class licenses; spot-check three services and every
source endpoint opens; monitoring alerts fire.

## Phase 2 — Build process (weeks 5–8)

**Goal**: make compliance part of the process, not something people must remember.

| # | Action | Output |
|---|---|---|
| 1 | Write the open source policy | Policy document |
| 2 | Add a dependency table to the PR template | Template |
| 3 | Add compliance items to the release checklist | Checklist |
| 4 | Define the architecture assessment process | Process doc |
| 5 | Add open source clauses to procurement contracts | Contract template |
| 6 | Run one company-wide briefing | Training record |

**Keep the policy to five pages**: scope; license classes (A/B/C/D); approval flow;
owner; violations. Template: [templates/corporate-policy.md](../templates/corporate-policy.md).

## Phase 3 — Automate (weeks 9–12)

| # | Action | Tool |
|---|---|---|
| 1 | SBOM generation in CI | syft / cdxgen |
| 2 | License allowlist check | custom script |
| 3 | Secret scanning | gitleaks |
| 4 | Automatic source package generation | script |
| 5 | Source link monitoring | monitoring system |
| 6 | Vulnerability scanning tied to the SBOM | trivy / grype |

**Acceptance** — all four must pass:
- Deliberately commit a GPL-2.0-only dependency → CI blocks it
- Deliberately commit a fake secret → CI blocks it
- The release process produces a source package automatically
- Breaking a source link triggers an alert

**If these four fail, automation isn't done.**

Reference: [`.github/workflows/license-check.yml`](https://github.com/Lucas8888-admin/agentdev/blob/main/.github/workflows/license-check.yml).

## Phase 4 — Systematize (months 3–6)

- Cover all product lines, not just the pilot
- Build and close out a historical issue log
- Vendor management (onboarding, acceptance, audit)
- M&A diligence process
- Annual audit cadence
- Ongoing training

**Acceptance**: within one business day you can produce, for any product: its SBOM, the
assessment record for any copyleft component, the source package for any version, and
the policy plus owner list.

**That is exactly what diligence will ask for.**

## Paths by starting point

### A. Nothing in place (most common)
Phase 0 (1 product) → Phase 1 → Phase 2 → Phase 3 → roll out over 3–6 months.

### B. SBOM exists, no process
Skip to Phase 2. Focus on policy, checklists, and a named owner.

### C. Already received a complaint
Immediately: stop the violation, preserve evidence, involve legal. Remediate within 30
days, then run Phase 0 onward with higher priority. See
[templates/incident-response.md](../templates/incident-response.md).

### D. Fundraising or M&A
Weeks 1–2: full baseline. Weeks 3–4: stop the bleeding. Weeks 5–8: complete the file.
Weeks 9–12: mock diligence. See [merger-due-diligence.en.md](merger-due-diligence.en.md).

## Seven common blockers

| Blocker | Fix |
|---|---|
| No dedicated staff | Assign a 0.2 FTE owner; embed checks into existing process |
| Engineering resistance | Automate it — machines block, people don't argue |
| Legal doesn't understand the tech | Give them [architecture-patterns.en.md](architecture-patterns.en.md) |
| Legacy debt is huge | Only process what is still distributed or served |
| The SBOM is inaccurate | Generate from the final artifact, not the source tree |
| Source links keep dying | Ship the source in the release process, not on a separate page |
| Leadership doesn't care | Give them the number: worst case is a product line shut down |

## One-page plan

| Phase | Weeks | Key actions | Deliverables | Owner |
|---|---|---|---|---|
| 0 | 1 | Baseline one product | SBOM + risk list | |
| 1 | 2–4 | Stop the bleeding | Denied licenses at zero + monitoring | |
| 2 | 5–8 | Build process | Policy + checklists + training | |
| 3 | 9–12 | Automate | CI + scripts | |
| 4 | 3–6 mo | Roll out | Full SBOM + inventory | |
