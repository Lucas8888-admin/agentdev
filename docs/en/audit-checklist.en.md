# Audit Checklist (English)

> For M&A due diligence, customer vendor reviews, annual internal audits, and
> pre-launch reviews. Chinese original: [../audit-checklist.md](../audit-checklist.md).

## Usage

- **Full audit**: every item, 2–4 person-days depending on codebase size
- **Quick audit**: items marked ★ only, about 2 hours
- **Pre-launch**: section 6 only, 5 minutes

## 1. Asset inventory ★

| # | Check | Method | Pass criteria |
|---|---|---|---|
| 1.1 | Is an SBOM maintained? | Look for `sbom.json` / `bom.xml` / `cyclonedx.json` | Exists and < 90 days old |
| 1.2 | Does it cover all artifacts? | Compare against image layers, release packages, lockfiles | No gaps |
| 1.3 | Is a license recorded per component? | Check the `license` field | Every component has one |
| 1.4 | Direct dependency license list | Check lockfile-derived lists | Exists |
| 1.5 | Are transitive dependencies included? | Check whether the tool recurses | Yes |
| 1.6 | Any "unknown license" entries? | Filter empty or `NOASSERTION` | Zero, or each has a written conclusion |

Tools: `syft`, `cdxgen`, `trivy`, `fossa`, `license-checker`, `pip-licenses`,
`cargo-license`, `go-license`.

## 2. License compliance ★

| # | Check | Method | Pass criteria |
|---|---|---|---|
| 2.1 | Any AGPL/GPL components? | Filter the SBOM | Listed, each with an assessment record |
| 2.2 | Does each have an architecture assessment? | Check assessment docs | Exists |
| 2.3 | Any denied licenses? | Compare against the deny list | Zero |
| 2.4 | Any unlicensed components? | Filter empty license | Zero |
| 2.5 | Any license conflicts? | Check for GPL-2.0-only alongside GPL-3.0 | None |
| 2.6 | Are all copyright notices preserved? | Check `LICENSES/` or `third_party/` | Complete |
| 2.7 | Are NOTICE files preserved (Apache)? | Look for NOTICE | Exists and complete |

### Deny list

`GPL-2.0-only`, `AGPL-3.0` (without assessment or license), any `-NC` variant,
`SSPL-1.0`, `Elastic-2.0`, `BUSL-1.1`, `CDDL`, no license.

## 3. Distribution obligations ★

| # | Check | Method | Pass criteria |
|---|---|---|---|
| 3.1 | Is `LICENSE` shipped with artifacts? | Unpack a release | Present |
| 3.2 | Is Corresponding Source provided? | Check the source package/page | Reachable, complete, version-matched |
| 3.3 | Is the source package reproducible? | Build it once | Produces an equivalent artifact |
| 3.4 | Are changes and dates marked? | Check CHANGES / commit log | Present |
| 3.5 | Is the source link live? | Click it | HTTP 200, no login |
| 3.6 | Is the link monitored? | Check monitoring config | Alerting configured |
| 3.7 | Is the written offer still valid? | Check the offer date | Not expired |
| 3.8 | Did every recipient receive the source? | Sample delivery records | No exceptions |

## 4. Network service obligations (Section 13) ★

| # | Check | Method | Pass criteria |
|---|---|---|---|
| 4.1 | Was the AGPL component modified? | Diff against upstream | Documented |
| 4.2 | Is the modified version offered over a network? | Check the service topology | Conclusion recorded |
| 4.3 | Is the source link visible in the UI? | Visit the service | Prominently visible |
| 4.4 | Does it point to **your** version? | Click through | Matches |
| 4.5 | Are legal notices displayed? | Check the UI | Copyright + no-warranty |
| 4.6 | Is there an About / Legal page? | Check the UI | Exists |
| 4.7 | Does the API documentation link it? | Check the API docs | Present |

## 5. Trademark and branding

| # | Check | Pass criteria |
|---|---|---|
| 5.1 | Product name free of conflict with open source project names | No conflict |
| 5.2 | No third-party logos used | None |
| 5.3 | No implied endorsement | No "official"/"certified" claims |
| 5.4 | Forks renamed | Non-confusing |
| 5.5 | No conflicting domains | None |

## 6. Pre-launch (5 minutes) ★

- [ ] Did this release add or upgrade AGPL/GPL components? (SBOM diff)
- [ ] If so: is the assessment record updated?
- [ ] If source must be provided: is the package generated and archived?
- [ ] Is the source endpoint reachable? (click it now)
- [ ] Are the license notices in the UI still accurate?
- [ ] Does the artifact contain `LICENSE`?
- [ ] Is the product name still free of trademark conflict?
- [ ] Were any secrets committed? (CI should catch this)

## 7. Embedded systems

| # | Check | Pass criteria |
|---|---|---|
| 7.1 | Any AGPL components in firmware? | Inventory exists |
| 7.2 | Is Corresponding Source provided? | Present on the release page |
| 7.3 | Is Installation Information provided? | Flashing docs exist |
| 7.4 | Is the bootloader locked? | Unlockable, or official unlock path |
| 7.5 | Are signing keys provided? | Provided, or bypass documented |
| 7.6 | Is it a "User Product"? | Written conclusion |
| 7.7 | Are legal notices displayed on-device? | Present |

## 8. Organization and process

| # | Check | Pass criteria |
|---|---|---|
| 8.1 | Is there an open source policy? | Document exists |
| 8.2 | Is there an approval process? | Documented |
| 8.3 | Is there a named owner? | Yes |
| 8.4 | Is it in procurement? | Contract template includes it |
| 8.5 | Is it in M&A diligence? | Checklist includes it |
| 8.6 | Training in the last 12 months? | Records exist |
| 8.7 | Is CI automated? | License check step present |
| 8.8 | Is there a historical issue log? | Exists, closed out |

## 9. Contracts

| # | Check | Pass criteria |
|---|---|---|
| 9.1 | Customer contracts with "no source disclosure" clauses | No conflict, or a license is in place |
| 9.2 | Contracts claiming all IP belongs to the customer | Conflict identified |
| 9.3 | Supplier contracts require an SBOM | Yes |
| 9.4 | Indemnity commitments assessed | Yes |
| 9.5 | Tender statements accurate | Match reality |

**Typical conflict**: the contract says "deliverables contain no open source" or
"source may not be disclosed to third parties", while the deliverable contains AGPL
components. That is a guaranteed breach — it should be caught before signing.

## 10. Common findings and handling

| Finding | Severity | Handling |
|---|---|---|
| SBOM missing | Medium | Generate now; automate it |
| GPL-2.0-only introduced | High | Replace or remove |
| AGPL with no assessment | High | Assess; refactor if needed |
| Source link 404 | High | Fix now; add monitoring |
| Artifact missing LICENSE | Medium | Add to the release process |
| Product name uses a project name | Medium | Rename or obtain a trademark license |
| Contract conflicts with AGPL | Critical | Legal review; consider a commercial license |
| No named owner | Medium | Assign one |

## Report template

```markdown
# Open Source Compliance Audit Report

- Subject:
- Date:
- Scope: (codebase / product line / company-wide)
- Auditor:
- Checklist version:

## Conclusion
- Overall risk: [ ] Low [ ] Medium [ ] High [ ] Critical
- Blocking findings:
- Remediation items:

## Blocking findings
| # | Issue | Impact | Recommendation | Owner | Due |
|---|---|---|---|---|---|

## Items of concern
| # | Issue | Impact | Recommendation |
|---|---|---|---|

## Passed items
(list checklist item numbers)

## Attachments
- SBOM snapshot
- Assessment records
- Source archive location
```
