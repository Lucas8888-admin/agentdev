# Template: Compliance Assessment Record

> Purpose: an audit trail evidencing that a reasonable judgment was made at the time.
> Retention: product lifetime + 3 years.

```markdown
# AGPL Compliance Assessment Record

## Basic information
- Record ID: CR-2026-0001
- Assessment date:
- Assessed by:
- Reviewed by:
- Product/service:
- Product version:

## Components used
| Component | Version | Commit | License | Introduced |
|---|---|---|---|---|
| agentdev | | | AGPL-3.0 | |

## Usage
- [ ] Internal use only
- [ ] Distribution of binaries / images / installers
- [ ] Network service offered externally
- [ ] Embedded in a closed-source product
- [ ] Shipped in hardware

## Modification
- [ ] No
- [ ] Yes (see CHANGES.md)

## Architecture assessment
- [ ] Separate process + standard IPC / HTTP
- [ ] Dynamic linking
- [ ] Static linking
- [ ] Same executable / in-process plugin
- [ ] Container isolation (separate deployment unit)

**Basis**: (cite the specific pattern number from architecture-patterns)

## Conclusion
- [ ] No obligations
- [ ] Provide Corresponding Source (Section 6)
- [ ] Provide source to network users (Section 13)
- [ ] Open-source the whole work (derivative work)
- [ ] Acquire a commercial license

## Fulfilment
| Obligation | How fulfilled | Location | Verified on |
|---|---|---|---|
| Provide Corresponding Source | | | |
| UI source endpoint | | | |
| Preserve copyright notices | | | |
| Mark modifications | | | |

## Deliverables
- Source package:
- SBOM:
- Build instructions:
- Archive path:

## Review
- Review cycle: every 6 months
- Next review date:
- Review conclusion:

## Attachments
- [ ] CHANGES.md
- [ ] sbom.json
- [ ] Architecture diagram
- [ ] UI screenshot (showing the source endpoint)

## Sign-off
| Role | Name | Date |
|---|---|---|
| Engineering lead | | |
| Legal | | |
| Product lead | | |
```

## Completion rules

| Field | Requirement |
|---|---|
| Basis | Must cite a specific section or document chapter, not "assessed as OK" |
| Architecture | Must select one; cannot be left blank |
| Fulfilment | Must state a location that can be found in practice |
| Next review | Must have a date; otherwise the record becomes stale |
| Sign-off | At least the engineering lead and legal |

**A record without signatures and dates has no value in an audit.**
