# Checklist Index (English)

> Consolidated index of all checklists. Chinese original:
> [../checklist-index.md](../checklist-index.md).

## 1. Pre-launch (5 minutes)

- [ ] Whether this release adds or upgrades AGPL/GPL components (SBOM diff)
- [ ] If so, whether the assessment record has been updated
- [ ] If source must be provided, whether the package has been generated and archived
- [ ] Whether the source endpoint is reachable (verified at the time of release)
- [ ] Whether the UI license notices remain accurate
- [ ] Whether the artifact contains `LICENSE`
- [ ] Whether the product name is free of trademark conflict
- [ ] Whether any secret has been committed (detection by CI is expected)

## 2. Pre-distribution

### Source package contents
- [ ] Complete source of the distributed version
- [ ] All modifications made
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
- [ ] The package has been manually inspected once

### Delivery method
- [ ] Network: equivalent access from the same place, free of charge
- [ ] Physical media: source accompanying, or a written offer (≥ 3 years)
- [ ] The source link requires no login
- [ ] The source link is monitored

## 3. SaaS launch

### Assessment
- [ ] Whether the project has been modified
- [ ] Whether it is offered externally (including customer, contractor, or public beta accounts)
- [ ] Whether frontend and backend constitute one work (shared code / built together)

### Fulfilment
- [ ] A source endpoint is prominently visible in the UI
- [ ] It points to the source of **this version**
- [ ] It is free of charge, requires no login, and is permanently live
- [ ] The UI displays a copyright notice
- [ ] The UI displays a no-warranty notice
- [ ] API services link to it in the documentation as well
- [ ] The link is monitored with alerting

### Ongoing
- [ ] Source updated with each release
- [ ] Assessment record reviewed every 6 months
- [ ] Link checked during site refactors

## 4. Embedded shipping

### Assessment
- [ ] Whether the product is a User Product (consumer product / for incorporation into a dwelling)
- [ ] Whether doubtful cases have been resolved in favor of coverage
- [ ] Whether it is conveyed in, with, or specifically for use in a User Product
- [ ] Whether possession and use are transferred perpetually or for a fixed term

### Fulfilment
- [ ] Complete Corresponding Source provided
- [ ] Installation Information: flashing methods and procedures
- [ ] Signing keys or an unlock path provided
- [ ] Users can technically install modified versions
- [ ] No "detect unofficial firmware and refuse to boot" mechanism
- [ ] Appropriate Legal Notices displayed on-device
- [ ] Bootloader unlocked, or an official unlock path provided

### Exception
- [ ] If installed in ROM and no party is able to modify it, Installation Information may be
      exempt (source is still required)

## 5. Procurement acceptance

- [ ] SBOM provided in the required format (CycloneDX / SPDX)
- [ ] SBOM covers the entire deliverable, including container images
- [ ] No denied licenses, or a written exemption exists
- [ ] AGPL/GPL components documented with usage and architectural boundaries
- [ ] No `NOASSERTION` or empty license entries
- [ ] Deliverable includes `LICENSE` and third-party notices
- [ ] Where AGPL is present, source provided or availability documented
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
- [ ] No unknown-license entries, or each such entry investigated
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
- [ ] Source links are live (verified by clicking them)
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
- [ ] Retain remediation timestamps and screenshots
- [ ] Reply in writing
- [ ] Record the handling

### Do not
- [ ] ❌ Claim non-receipt of the notice
- [ ] ❌ Delete repositories or history
- [ ] ❌ Attribute fault to a contractor or employee
- [ ] ❌ Expand usage

## 9. Before opening a PR

- [ ] CLA signed and the statement pasted
- [ ] Branch based on the latest `main`
- [ ] One PR addresses one problem
- [ ] Local build passes
- [ ] Tests pass; new logic has tests
- [ ] No secrets, tokens, personal data, or local paths
- [ ] No unrelated formatting changes
- [ ] New dependencies justified and license-compatible
- [ ] Documentation updated
- [ ] Commit message follows Conventional Commits

## 10. Before changing the license

- [ ] Ownership confirmed (sole author / all consent / CLA)
- [ ] Problem clearly defined (not on the ground that "AGPL sounds stricter")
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
