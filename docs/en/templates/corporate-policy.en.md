# Template: Corporate Open Source Policy

> Adapt to the organization concerned. Recommended owners: legal (lead), engineering,
> security, procurement.

```markdown
# <Company> Open Source Software Policy

Version: 1.0
Effective: <date>
Owner: <Legal / Technology Compliance>
Scope: all software products and services of the Company and its controlled subsidiaries

## Chapter 1: General

### Article 1: Purpose
To regulate the use, modification, and distribution of open source software, manage
legal and security risk, and ensure products can be delivered.

### Article 2: Scope
Self-developed products; custom development delivered to customers; internal systems
and tools; purchased third-party software; outsourced deliverables; open source AI models.

### Article 3: Principles
1. **Review before use**: no unreviewed component may enter a product.
2. **Traceability**: every component is recorded in an SBOM.
3. **Obligations must be fulfillable**: confirmation is required before adoption.
4. **Risk must be quantified**: every risk has a written conclusion and an owner.

## Chapter 2: Organization

### Article 4: Open Source Compliance Committee
| Role | Held by | Duty |
|---|---|---|
| Chair | Head of Legal | Final decisions, external communication |
| Technical member | Chief Architect | Architecture assessment |
| Security member | Head of Security | Vulnerabilities, supply chain |
| Procurement member | Head of Procurement | Supplier terms |
| Secretary | Compliance specialist | Daily review, inventory |

### Article 5: Responsibilities
| Department | Responsibility |
|---|---|
| Engineering | Declare new dependencies, maintain the SBOM, keep builds reproducible |
| Legal | Assess obligations, review public statements, handle disputes |
| Security | Vulnerability scanning, supply chain assessment |
| Procurement | Contract clauses, delivery acceptance |
| Operations | Source endpoint availability, monitoring |
| Product | UI legal notices, naming compliance |

## Chapter 3: License classification

### Article 6: Classes
| Class | Licenses | Requirement |
|---|---|---|
| **A (free use)** | MIT, BSD, ISC, Apache-2.0, CC0 | Preserve notices |
| **B (conditional)** | MPL-2.0, LGPL-3.0 | Review required |
| **C (strong copyleft)** | GPL-3.0, AGPL-3.0 | Committee approval + assessment record |
| **D (prohibited)** | GPL-2.0-only, CDDL, SSPL, Elastic, BUSL, any NC, no license | Must not be introduced |

### Article 7: Class A
May be introduced directly, provided the PR states the SPDX identifier, notices are
preserved, and the component enters the SBOM.

### Article 8: Class B
Requires review by the compliance specialist covering usage mode (dynamic link /
static link / separate process), whether the library itself is modified, and whether
obligations can be fulfilled.

### Article 9: Class C
Requires committee approval with: an architecture assessment including a diagram; an
obligation-fulfilment plan; an owner; and a review cycle. **Introduction without
approval is prohibited.**

### Article 10: Class D
**Prohibited.** Any exception requires written approval from the Head of Legal with the
risk acceptance documented.

## Chapter 4: SBOM

### Article 11: Generation
Every release must generate an SBOM in CycloneDX or SPDX covering all artifacts,
including container images and firmware, with component name, version, SPDX license
identifier, purl, and dependency relationships. No unlicensed or `NOASSERTION` entries.

### Article 12: Retention
| Material | Period |
|---|---|
| SBOM | Product lifetime + 3 years |
| Source package | Same |
| Build environment snapshot | Same |
| Assessment records | Same |
| Commercial license agreements | Permanent |

### Article 13: Updates
Regenerate on dependency changes, base image changes, build process changes, and every
new release.

## Chapter 5: Release

### Article 14: Pre-release check
Every release must complete the Pre-Release Compliance Checklist, signed by the
engineering lead.

### Article 15: Source provision
Products that distribute or offer network services must generate a complete
Corresponding Source package, expose an endpoint in the release page or UI, monitor its
availability, and archive it.

### Article 16: UI notices
Products containing Class C components must display a copyright notice, a no-warranty
notice, and how to obtain the license.

## Chapter 6: Procurement and outsourcing

### Article 17: Supplier requirements
Provide an SBOM before delivery; no Class D components; written documentation of Class C
usage and fulfilment; acceptance of compliance audits.

### Article 18: Contract clauses
Procurement and outsourcing contracts must include SBOM disclosure, the prohibited
license list, compliance warranty and indemnity, source delivery (where applicable),
audit rights, and continuing notification.

### Article 19: Acceptance
Delivery acceptance requires the Supplier Compliance Acceptance Form; no payment without it.

## Chapter 7: Disputes

### Article 20: Receiving a notice
Within 24 hours: new violations are stopped and legal is notified. Within 3 business
days: the matter is verified and a reply is given. Within 30 days: remediation is
completed and a written reply is given. Records are kept throughout.

### Article 21: Assertion of rights
Evidence is gathered; a compliance notice is sent; a 30-day cure period is allowed;
escalation follows where required.

## Chapter 8: Training

### Article 22: Training
New-hire onboarding includes at least 1 hour; engineers at least 2 hours per year;
product and marketing at least 1 hour per year.

### Article 23: Assessment
Compliance execution is part of the engineering department's annual review.

## Chapter 9: Final provisions

### Article 24: Violations
Violations causing loss are handled under the Company's disciplinary rules.

### Article 25: Interpretation and amendment
Interpreted by the Committee; reviewed annually.

## Attachments
- Attachment 1: Pre-Release Compliance Checklist
- Attachment 2: Contract Clause Library
- Attachment 3: Supplier Compliance Acceptance Form
- Attachment 4: Compliance Notice Letter Template
- Attachment 5: Open Source Component Inventory Template
```

## Implementation notes

| Step | Action |
|---|---|
| 1 | Adapt the chapters to the organization concerned (especially Articles 4–5) |
| 2 | Attach the actual checklists and templates |
| 3 | Obtain sign-off from legal, engineering, security, procurement |
| 4 | Run a company-wide briefing after publication |
| 5 | Review annually and record the revision history |

**The most common failure**: a well-written policy with no checklists and no automation.
**A policy must become a process; otherwise it remains a document only.**
