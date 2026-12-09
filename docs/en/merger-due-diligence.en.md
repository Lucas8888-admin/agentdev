# Open Source Review in M&A Due Diligence (English)

> Chinese original: [../merger-due-diligence.md](../merger-due-diligence.md).

## Why it is a standard diligence item

| Characteristic | Consequence |
|---|---|
| **Latent** | Discovered years after launch |
| **Hard to remedy** | Once the license terminates, it cannot be retroactively restored |
| **Broad impact** | One product line, sometimes the whole company |
| **May force open-sourcing** | Core assets exposed |
| **May force service shutdown** | Business interruption |

For the buyer: an invisible liability. For the seller: a price reduction before
closing, or an indemnity claim after.

## Typical liability forms

### 1. GPL code inside a closed product
A product statically links a GPL-2.0-only library → the product cannot be lawfully
distributed. **Quantify**: replacement + testing + release risk.

### 2. SaaS not fulfilling Section 13
The core SaaS is based on an AGPL component without providing source. **Quantify**:
competitive loss from disclosure, or commercial license cost.

### 3. Code of unknown provenance
An early outsourced module with no development record. **Quantify**: rewrite cost, or
litigation exposure.

### 4. Contributors without a CLA
Copyright is dispersed; you cannot relicense or offer commercial licenses.
**Quantify**: the commercial path is permanently lost.

### 5. Trademark conflict
The product name matches an open source project. **Quantify**: rename + brand rebuild.

## Buyer's checklist

### Assets
- [ ] SBOM for all product lines
- [ ] Covers container images, firmware, third-party deliverables
- [ ] No "unknown license" entries, or each investigated
- [ ] Hand-maintained inventory matches the SBOM

### License compliance
- [ ] All copyleft components listed with the products they appear in
- [ ] Each has an architecture assessment record
- [ ] No denied licenses
- [ ] All copyright notices and NOTICEs preserved

### Obligations
- [ ] Artifacts ship with `LICENSE`
- [ ] Corresponding Source provided (distribution scenarios)
- [ ] SaaS provides a source endpoint
- [ ] The endpoint is live (**click it during diligence**)
- [ ] Source packages archived

### Ownership clarity
- [ ] CLA or DCO in place
- [ ] Contributor list with sign-off records
- [ ] Outsourcing copyright assignment documents
- [ ] Work-for-hire ownership confirmed

### Dispute history
- [ ] No pending litigation
- [ ] Any compliance notices received and their resolution
- [ ] Settled disputes and their terms

### Process maturity
- [ ] Policy document exists
- [ ] Named owner
- [ ] License checks in CI
- [ ] Training performed
- [ ] Historical issue log

### Contract risk
- [ ] No "contains no open source" commitments to customers
- [ ] No "source may not be disclosed" clauses conflicting with AGPL
- [ ] IP indemnity commitments assessed

### Scoring

| Dimension | Weight |
|---|---|
| Denied licenses | 30% (potential veto) |
| AGPL obligation fulfilment | 25% |
| Ownership clarity | 20% |
| Process maturity | 15% |
| Dispute history | 10% |

**A denied license that cannot be quickly replaced is a material adverse finding.**

## Seller's preparation

### 6 months out
1. Generate a complete SBOM across all product lines.
2. Extract copyleft components and assess each architecturally.
3. Check obligation fulfilment: links live, source packages archived.
4. Complete CLA sign-off records.
5. Fix obvious issues: dead links, missing LICENSE, naming conflicts.

### 3 months out
6. Prepare the compliance file: SBOM, assessments, delivery records, source archives.
7. Compile the dispute history.
8. Assess exposure; discuss unfixable issues with the buyer early.

### 1 month out
9. Prepare Q&A material for the 20 questions below.
10. Review representations and warranties — don't warrant what you can't prove.

### The 20 questions buyers will ask

1. Do you have an SBOM? What does it cover?
2. Which AGPL components do you use?
3. In which products, and how?
4. Do you have architecture assessment records?
5. Have you fulfilled Section 13? Where is the source?
6. Can the source link be opened right now?
7. Any GPL-2.0-only components?
8. Any non-commercial-licensed components?
9. Any code of unknown provenance?
10. Who owns the copyright in outsourced deliverables?
11. Have you accepted external contributions? Are CLAs signed?
12. Have you received compliance notices? How were they handled?
13. Any pending IP litigation?
14. Do customer contracts promise "no open source"?
15. Any "source may not be disclosed" clauses?
16. Do you have an open source policy? Who owns it?
17. Do you check licenses in CI?
18. Have you trained employees?
19. Do product names conflict with open source project names?
20. If issues are found, how will you handle them?

## Valuation impact

| Mechanism | Applies to | Effect |
|---|---|---|
| **Book as a liability** | Quantifiable issues (replacement cost, license fees) | Deduct from valuation |
| **Special indemnity** | Unquantifiable issues (litigation risk) | Seller caps liability, released over time |
| **Closing condition** | Must-fix issues | Close only after remediation |

| Issue | Quantification |
|---|---|
| Replace a GPL-2.0-only module | Rewrite + test + release |
| SaaS must open-source | Competitive loss / license fee × remaining years |
| Buy a commercial license | Direct cost |
| Rename due to trademark conflict | Brand rebuild cost |
| Rewrite code of unknown provenance | Lines × unit cost |

## Post-closing

### 30 days
- [ ] Take over the SBOM and compliance file
- [ ] Verify source links still work
- [ ] Confirm the responsible owner has been handed over
- [ ] Review the accuracy of assessment records

### 90 days
- [ ] Re-assess high-risk components
- [ ] Merge the acquired entity's process into the parent's
- [ ] Standardize SBOM tooling and format
- [ ] Resolve pre-closing legacy issues

### Common traps

| Trap | Note |
|---|---|
| Only reviewing the main product | Sub-products, internal tools, historical versions missed |
| Only reading the SBOM | It may be inaccurate — spot-check actual artifacts |
| Trusting verbal assurances | Get everything in writing |
| Ignoring SaaS | Reviewing only distributed software |
| Ignoring trademarks | Checking code licenses but not product names |
| Nobody takes over | The file is handed over, but nobody maintains it |
