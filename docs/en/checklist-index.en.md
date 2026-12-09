# Checklist Index (English)

> All checklists collected in one place. Chinese original:
> [../checklist-index.md](../checklist-index.md).

## 1. Pre-launch (5 minutes)

- [ ] Did this release add or upgrade AGPL/GPL components? (SBOM diff)
- [ ] If so: is the assessment record updated?
- [ ] If source must be provided: is the package generated and archived?
- [ ] Is the source endpoint reachable? (click it now)
- [ ] Are the UI license notices still accurate?
- [ ] Does the artifact contain `LICENSE`?
- [ ] Is the product name free of trademark conflict?
- [ ] Were any secrets committed? (CI should catch this)

## 2. Pre-distribution

### Source package contents
- [ ] Complete source of the version you distribute
- [ ] All your modifications
- [ ] Build scripts (Makefile / package.json / CMakeLists / build.gradle)
- [ ] Code generator inputs
- [ ] Installation instructions
- [ ] A copy of `LICENSE`
- [ ] Change notes (what and when)
- [ ] Third-party dependency list with licenses
- [ ] `BUILD.md` (how to produce that binary)

### Exclusions
- [ ] No keys, tokens, or credentials
- [ ] No customer data
- [ ] No internal addresses or accounts
- [ ] No `.env` files
- [ ] No references to private repositories

### Verification
- [ ] Unpacking and following `BUILD.md` produces an equivalent artifact
- [ ] The source matches the distributed binary
- [ ] The package was manually inspected once

### Delivery method
- [ ] Network: equivalent access from the same place, free
- [ ] Physical media: source accompanying, or a written offer (≥ 3 years)
- [ ] The source link requires no login
- [ ] The source link is monitored

## 3. SaaS launch

### Assessment
- [ ] Was the project modified?
- [ ] Is it offered externally (including customer, contractor, or public beta accounts)?
- [ ] Are frontend and backend one work (shared code / built together)?

### Fulfilment
- [ ] A source endpoint is prominently visible in the UI
- [ ] It points to **this version's** source
- [ ] It is free, requires no login, and is permanently live
- [ ] The UI shows a copyright notice
- [ ] The UI shows a no-warranty notice
- [ ] API services also link it in the documentation
- [ ] The link is monitored with alerting

### Ongoing
- [ ] Source updated with each release
- [ ] Assessment record reviewed every 6 months
- [ ] Link checked during site refactors

## 4. Embedded shipping

### Assessment
- [ ] Is the product a User Product (consumer product / for incorporation into a dwelling)?
- [ ] Were doubtful cases resolved in favor of coverage?
- [ ] Is it conveyed in, with, or specifically for use in a User Product?
- [ ] Is possession and use transferred perpetually or for a fixed term?

### Fulfilment
- [ ] Complete Corresponding Source provided
- [ ] Installation Information: flashing methods and procedures
- [ ] Signing keys or an unlock path provided
- [ ] Users can technically install modified versions
- [ ] No "detect unofficial firmware and refuse to boot" mechanism
- [ ] Appropriate Legal Notices displayed on-device
- [ ] Bootloader unlocked, or an official unlock path provided

### Exception
- [ ] If installed in ROM and nobody can modify it, Installation Information may be
      exempt (source is still required)

## 5. Procurement acceptance

- [ ] SBOM provided in the required format (CycloneDX / SPDX)
- [ ] SBOM covers the entire deliverable, including container images
- [ ] No denied licenses, or a written exemption exists
- [ ] AGPL/GPL components documented with usage and architectural boundaries
- [ ] No `NOASSERTION` or empty license entries
- [ ] Deliverable includes `LICENSE` and third-party notices
- [ ] If AGPL is present, source provided or availability documented
- [ ] Source package builds (where applicable)
- [ ] Contract contains the open source clauses

### Contract clauses
- [ ] SBOM disclosure obligation
- [ ] Denied license list
- [ ] Compliance warranty and indemnity
- [ ] Source delivery requirement
- [ ] Audit right
- [ ] Continuing notification obligation

## 6. M&A due diligence

### Assets
- [ ] SBOM across all product lines
- [ ] Covers container images, firmware, third-party deliverables
- [ ] No unknown-license entries, or each investigated
- [ ] Hand-maintained inventory matches the SBOM

### Compliance
- [ ] All copyleft components listed with their products
- [ ] Each has an architecture assessment
- [ ] No denied licenses
- [ ] All copyright notices and NOTICEs preserved

### Obligations
- [ ] Artifacts ship with `LICENSE`
- [ ] Corresponding Source provided (distribution scenarios)
- [ ] SaaS provides a source endpoint
- [ ] Source links are live (click them)
- [ ] Source packages archived

### Ownership
- [ ] CLA or DCO in place
- [ ] Contributor list with sign-offs
- [ ] Outsourcing copyright assignment documents
- [ ] Work-for-hire ownership confirmed

### Disputes
- [ ] No pending litigation
- [ ] Compliance notices received and resolved
- [ ] Settled disputes and terms

### Contract risk
- [ ] No "contains no open source" commitments
- [ ] No "source may not be disclosed" clauses conflicting with AGPL
- [ ] IP indemnity commitments assessed

## 7. Annual audit

### Organization
- [ ] Policy document exists
- [ ] Approval process defined
- [ ] Named owner
- [ ] Integrated into procurement
- [ ] Integrated into M&A diligence
- [ ] Training in the last 12 months
- [ ] CI automation in place
- [ ] Historical issue log closed out

### Technical
- [ ] SBOM under 90 days old
- [ ] No unknown-license entries
- [ ] No denied licenses
- [ ] All copyright notices preserved
- [ ] Apache NOTICEs complete
- [ ] All source links reachable
- [ ] All source packages archived

### Contracts
- [ ] No conflicting customer contract terms
- [ ] Supplier contracts require an SBOM
- [ ] Tender statements accurate

## 8. After receiving a notice

### Within 24 hours
- [ ] Stop the violating activity
- [ ] Record when and how the notice arrived
- [ ] Notify legal and the owner
- [ ] Reply "received, verifying"

### Within 3 days
- [ ] Verify the facts
- [ ] Identify the violated section (5 / 6 / 13)
- [ ] Scope the impact (products, versions, customers)
- [ ] Preserve evidence

### Within 30 days
- [ ] Complete remediation (provide source / stop use)
- [ ] Keep remediation timestamps and screenshots
- [ ] Reply in writing
- [ ] Record the handling

### Do not
- [ ] ❌ Pretend you didn't receive it
- [ ] ❌ Delete repos or history
- [ ] ❌ Blame a contractor or employee
- [ ] ❌ Expand usage

## 9. Before opening a PR

- [ ] CLA signed and the statement pasted
- [ ] Branch based on the latest `main`
- [ ] One PR solves one problem
- [ ] Local build passes
- [ ] Tests pass; new logic has tests
- [ ] No secrets, tokens, personal data, or local paths
- [ ] No unrelated formatting changes
- [ ] New dependencies justified and license-compatible
- [ ] Documentation updated
- [ ] Commit message follows Conventional Commits

## 10. Before changing the license

- [ ] Ownership confirmed (sole author / all consent / CLA)
- [ ] Problem clearly defined (not "AGPL sounds stricter")
- [ ] Downstream impact assessed
- [ ] Official license text obtained (byte count verified)
- [ ] LICENSE replaced
- [ ] README updated with substantive text
- [ ] Source file headers updated
- [ ] Package metadata updated (SPDX identifier)
- [ ] Supporting docs added (CLA / CONTRIBUTING / COMMERCIAL / TRADEMARK)
- [ ] Existing contributors' CLAs handled
- [ ] GitHub `licenseInfo` verified
- [ ] Downstream notified in release notes
- [ ] Recorded in CHANGELOG
