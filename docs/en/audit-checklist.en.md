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
| 1.1 | SBOM maintained | Search for `sbom.json` / `bom.xml` / `cyclonedx.json` | Exists and < 90 days old |
| 1.2 | Coverage of all artifacts | Compare against image layers, release packages, lockfiles | No gaps |
| 1.3 | License recorded per component | Check the `license` field | Every component has one |
| 1.4 | Direct dependency license list | Check lockfile-derived lists | Exists |
| 1.5 | Inclusion of transitive dependencies | Check whether the tool recurses | Yes |
| 1.6 | Entries marked "unknown license" | Filter empty or `NOASSERTION` | Zero, or each has a written conclusion |

Tools: `syft`, `cdxgen`, `trivy`, `fossa`, `license-checker`, `pip-licenses`,
`cargo-license`, `go-license`.

## 2. License compliance ★

| # | Check | Method | Pass criteria |
|---|---|---|---|
| 2.1 | AGPL/GPL components present | Filter the SBOM | Listed, each with an assessment record |
| 2.2 | Architecture assessment for each | Check assessment docs | Exists |
| 2.3 | Denied licenses present | Compare against the deny list | Zero |
| 2.4 | Unlicensed components present | Filter empty license | Zero |
| 2.5 | License conflicts present | Check for GPL-2.0-only alongside GPL-3.0 | None |
| 2.6 | Preservation of all copyright notices | Check `LICENSES/` or `third_party/` | Complete |
| 2.7 | Preservation of NOTICE files (Apache) | Search for NOTICE | Exists and complete |

### Deny list

`GPL-2.0-only`, `AGPL-3.0` (without assessment or license), any `-NC` variant,
`SSPL-1.0`, `Elastic-2.0`, `BUSL-1.1`, `CDDL`, no license.

## 3. Distribution obligations ★

| # | Check | Method | Pass criteria |
|---|---|---|---|
| 3.1 | `LICENSE` shipped with artifacts | Unpack a release | Present |
| 3.2 | Corresponding Source provided | Check the source package/page | Reachable, complete, version-matched |
| 3.3 | Reproducibility of the source package | Build once | Produces an equivalent artifact |
| 3.4 | Changes and dates marked | Check CHANGES / commit log | Present |
| 3.5 | Source link live | Open it | HTTP 200, no login |
| 3.6 | Monitoring of the link | Check monitoring config | Alerting configured |
| 3.7 | Validity of the written offer | Check the offer date | Not expired |
| 3.8 | Receipt of the source by every recipient | Sample delivery records | No exceptions |

## 4. Network service obligations (Section 13) ★

| # | Check | Method | Pass criteria |
|---|---|---|---|
| 4.1 | Modification of the AGPL component | Diff against upstream | Documented |
| 4.2 | Network offering of the modified version | Check the service topology | Conclusion recorded |
| 4.3 | Visibility of the source link in the UI | Visit the service | Prominently visible |
| 4.4 | Points to the **audited entity's** version | Follow the link | Matches |
| 4.5 | Display of legal notices | Check the UI | Copyright + no-warranty |
| 4.6 | Existence of an About / Legal page | Check the UI | Exists |
| 4.7 | Link from the API documentation | Check the API docs | Present |

## 5. Trademark and branding

| # | Check | Pass criteria |
|---|---|---|
| 5.1 | Product name free of conflict with open source project names | No conflict |
| 5.2 | No third-party logos used | None |
| 5.3 | No implied endorsement | No "official"/"certified" claims |
| 5.4 | Forks renamed | Non-confusing |
| 5.5 | No conflicting domains | None |

## 6. Pre-launch (5 minutes) ★

- [ ] Addition or upgrade of AGPL/GPL components in this release verified (SBOM diff)
- [ ] Assessment record updated where applicable
- [ ] Source package generated and archived where source must be provided
- [ ] Source endpoint reachable (verified now)
- [ ] License notices in the UI still accurate
- [ ] `LICENSE` present in the artifact
- [ ] Product name still free of trademark conflict
- [ ] No secrets committed (CI should catch this)

## 7. Embedded systems

| # | Check | Pass criteria |
|---|---|---|
| 7.1 | AGPL components in firmware | Inventory exists |
| 7.2 | Corresponding Source provided | Present on the release page |
| 7.3 | Installation Information provided | Flashing docs exist |
| 7.4 | Bootloader lock state | Unlockable, or official unlock path |
| 7.5 | Provision of signing keys | Provided, or bypass documented |
| 7.6 | "User Product" classification | Written conclusion |
| 7.7 | Display of legal notices on-device | Present |

## 8. Organization and process

| # | Check | Pass criteria |
|---|---|---|
| 8.1 | Existence of an open source policy | Document exists |
| 8.2 | Existence of an approval process | Documented |
| 8.3 | A named owner | Yes |
| 8.4 | Inclusion in procurement | Contract template includes it |
| 8.5 | Inclusion in M&A diligence | Checklist includes it |
| 8.6 | Training within the last 12 months | Records exist |
| 8.7 | Automation of CI | License check step present |
| 8.8 | Existence of a historical issue log | Exists, closed out |

## 9. Contracts

| # | Check | Pass criteria |
|---|---|---|
| 9.1 | Customer contracts with "no source disclosure" clauses | No conflict, or a license is in place |
| 9.2 | Contracts claiming all IP belongs to the customer | Conflict identified |
| 9.3 | Supplier contracts require an SBOM | Yes |
| 9.4 | Indemnity commitments assessed | Yes |
| 9.5 | Tender statements accurate | Match reality |

**Typical conflict**: the contract states that "deliverables contain no open source" or
that "source may not be disclosed to third parties", while the deliverable contains AGPL
components. That is a guaranteed breach, which should be identified before signing.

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
