# Template: Compliance Audit Report

```markdown
# Open Source Compliance Audit Report

## Report information
| Item | Content |
|---|---|
| Subject | |
| Scope | [ ] single product [ ] product line [ ] company-wide |
| Reference date | |
| Auditor | |
| Reviewer | |
| Report version | v1.0 |
| Checklist version | audit-checklist v1 |

## Executive summary

- **Overall risk**: [ ] Low [ ] Medium [ ] High [ ] Critical
- **Blocking findings**: <count>
- **Remediation items**: <count>
- **Recommendation**: [ ] Proceed [ ] Proceed after remediation [ ] Pause

### Key findings (maximum 5)
1.
2.

## 1. Asset inventory
| Metric | Result |
|---|---|
| SBOM exists | [ ] Yes [ ] No |
| SBOM generated on | |
| Products covered | |
| Total components | |
| Components without a license | |
| `NOASSERTION` entries | |

## 2. License distribution
| Class | Components | Share | Risk |
|---|---|---|---|
| A (permissive) | | | Low |
| B (conditional) | | | Medium |
| C (strong copyleft) | | | High |
| D (prohibited) | | | Critical |

### Key components
| Component | Version | License | Product | Usage | Verdict |
|---|---|---|---|---|---|

## 3. Obligation fulfilment

### Distribution scenarios
| Product | Distributed | LICENSE shipped | Corresponding Source | Source link | Status |
|---|---|---|---|---|---|

### Network service scenarios
| Service | Modified | UI endpoint | Points to this version | Link live | Status |
|---|---|---|---|---|---|

## 4. Blocking findings
| # | Issue | Impact | Recommendation | Owner | Due |
|---|---|---|---|---|---|

## 5. Items of concern
| # | Issue | Impact | Recommendation | Priority |
|---|---|---|---|---|

## 6. Passed items
| Checklist # | Note |
|---|---|

## 7. Process maturity
| Dimension | Current state | Rating |
|---|---|---|
| Policy document | | |
| Named owner | | |
| Approval process | | |
| Automated checks | | |
| Training | | |
| Historical issue closure | | |

## 8. Conclusions and recommendations

### Short term (30 days)
1.

### Medium term (90 days)
1.

### Long term (within a year)
1.

## Attachments
- [ ] SBOM snapshot (`sbom-<date>.json`)
- [ ] License inventory
- [ ] Assessment records
- [ ] Source archive location
- [ ] Sampling records

## Sign-off
| Role | Name | Date |
|---|---|---|
| Auditor | | |
| Reviewer | | |
| Department head | | |
```

## Completion rules

| Section | Requirement |
|---|---|
| Executive summary | One page, for management |
| Key findings | Maximum 5, ordered by severity |
| Blocking findings | Must have an owner and a deadline |
| Passed items | Must not be omitted; they evidence work done |
| Recommendations | Split into short, medium, and long term, all actionable |
| Attachments | Must be actual files, not descriptions |

**A report without attachments and signatures has no value in diligence.**
