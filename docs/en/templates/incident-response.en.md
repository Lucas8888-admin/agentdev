# Template: Compliance Incident Response

> Prepare this document before an incident occurs. When an incident occurs, follow it.

## Severity levels

| Level | Criteria | Response time |
|---|---|---|
| **P0 Critical** | Demand letter / litigation / platform takedown / ordered to stop service | Immediate |
| **P1 High** | Self-discovered clear violation (denied license, no source provided) | 24 hours |
| **P2 Medium** | Potential risk (unclear architecture boundary, dead links) | 1 week |
| **P3 Low** | Process gaps, incomplete documentation | 1 month |

## P0 response

### First hour
- [ ] Notify legal, engineering leadership, CEO/CTO
- [ ] Stop the violating activity (takedown, stop service, stop distribution)
- [ ] Preserve evidence (the notice, timestamps, system state)
- [ ] Open an incident channel; designate one external spokesperson

**The following are prohibited**: deletion of repositories or history; public response;
public admission or denial of any fact.

### Day 1
- [ ] Verify the facts: whether a violation exists, and of which section
- [ ] Scope the impact: products, versions, customers
- [ ] Assess exposure: business impact, potential damages
- [ ] Choose a strategy: remediate / negotiate / defend

### Day 3
- [ ] Reply in writing (see [reply-to-complaint.en.md](reply-to-complaint.en.md))
- [ ] Internal communication (limited distribution)
- [ ] Remediation plan

### Day 30
- [ ] Remediation complete
- [ ] Preserve remediation evidence
- [ ] Written confirmation
- [ ] Retrospective; update the process

## P1 response

- Day 1: the facts are confirmed, the impact is scoped, and new violations are stopped
- Week 1: remediation plan (open-source / replace / buy), cost estimate, escalation for decision
- Day 30: remediation complete, records archived

## Incident record

```markdown
# Compliance Incident Record

## Basic information
- Incident ID: INC-2026-001
- Discovered on:
- How: [ ] self-audit [ ] received notice [ ] internal report [ ] third-party report
- Severity: [ ] P0 [ ] P1 [ ] P2 [ ] P3
- Reported by:
- Owner:

## Description
<objective account of what happened, without judgment>

## Scope
| Product | Version | Customer | Impact |
|---|---|---|---|

## Sections violated
- [ ] Section 4 (verbatim distribution)
- [ ] Section 5 (modified source distribution)
- [ ] Section 6 (binary distribution)
- [ ] Section 13 (network interaction)
- [ ] Trademark policy
- [ ] Other: ______

## Timeline
| Time | Event |
|---|---|

## Actions
| Action | Owner | Completed | Status |
|---|---|---|---|

## Evidence
- [ ] The notice itself
- [ ] System screenshots
- [ ] Before/after remediation
- [ ] Communication records

## Retrospective
### Root cause

### Process improvements
| Improvement | Owner | Deadline |
|---|---|---|

## Sign-off
| Role | Name | Date |
|---|---|---|
| Incident owner | | |
| Legal | | |
| Engineering lead | | |
```

## Communication templates

### To management
```
Subject: Open source compliance incident

Impact: <one sentence on business impact>

Status: stopped <the violating activity>; currently <action>

Decision needed: <the specific thing to decide>

Recommendation: <the recommendation and its rationale>

Estimated cost: <people / money / time>
```

### To the customer (if disclosure is needed)
```
Regarding the open source compliance matter on <product>

We identified a compliance defect in our use of <component> and have taken the
following action:

1. Remediation completed on <date>;
2. The complete Corresponding Source is available here: <URL>;
3. The issue does not affect the functionality or security of <product>.

Further detail is available from <contact>.
```

**Nothing should be concealed, and no over-explanation should be offered.** The facts,
the action, and the impact should be stated.

## Prevention

| Measure | Effect |
|---|---|
| License checks in CI | Blocks new violations |
| Pre-release checklist | Blocks omissions |
| Source link monitoring | Blocks dead-link issues |
| Periodic SBOM audits | Early detection |
| Employee training | Reduces ignorance-driven violations |
| Contract clauses | Transfers vendor risk |
