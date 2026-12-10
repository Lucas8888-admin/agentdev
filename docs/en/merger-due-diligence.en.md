# Open Source Review in M&A Due Diligence (English)

> Chinese original: [../merger-due-diligence.md](../merger-due-diligence.md).

## Status as a standard diligence item

| Characteristic | Consequence |
|---|---|
| **Latent** | Discovered years after launch |
| **Hard to remedy** | Once the license terminates, it cannot be retroactively restored |
| **Broad impact** | One product line, sometimes the whole company |
| **May force open-sourcing** | Core assets exposed |
| **May force service shutdown** | Business interruption |

For the buyer, an invisible liability. For the seller, a price reduction before closing,
or an indemnity claim afterwards.

## Typical liability forms

### 1. GPL code inside a closed product
A product statically links a GPL-2.0-only library, with the consequence that the product
cannot lawfully be distributed. **Quantification**: replacement, testing and release risk.

### 2. SaaS not fulfilling Section 13
The core SaaS is based on an AGPL component without provision of source.
**Quantification**: competitive loss from disclosure, or commercial license cost.

### 3. Code of unknown provenance
An early outsourced module with no development record. **Quantification**: rewrite cost,
or litigation exposure.

### 4. Contributors without a CLA
Copyright is dispersed, and the holder can neither relicense the work nor offer commercial
licenses. **Quantification**: the commercial path is permanently lost.

### 5. Trademark conflict
The product name matches an open source project. **Quantification**: renaming and brand
rebuilding.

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
- [ ] The endpoint is live (**to be opened during diligence**)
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
1. A complete SBOM is generated across all product lines.
2. Copyleft components are extracted and each is assessed architecturally.
3. Obligation fulfilment is checked: links live, source packages archived.
4. CLA sign-off records are completed.
5. Obvious issues are fixed: dead links, missing LICENSE, naming conflicts.

### 3 months out
6. The compliance file is prepared: SBOM, assessments, delivery records, source archives.
7. The dispute history is compiled.
8. Exposure is assessed; unfixable issues are raised with the buyer at an early stage.

### 1 month out
9. Q&A material is prepared for the 20 questions below.
10. Representations and warranties are reviewed: nothing that cannot be proved is to be
    warranted.

### The 20 questions buyers will ask

1. Does the seller have an SBOM? What does it cover?
2. Which AGPL components are in use?
3. In which products, and in what manner?
4. Are there architecture assessment records?
5. Has Section 13 been fulfilled? Where is the source?
6. Can the source link be opened at present?
7. Are there any GPL-2.0-only components?
8. Are there any non-commercial-licensed components?
9. Is there any code of unknown provenance?
10. Who owns the copyright in outsourced deliverables?
11. Have external contributions been accepted? Are CLAs signed?
12. Have compliance notices been received? How were they handled?
13. Is any IP litigation pending?
14. Do customer contracts promise "no open source"?
15. Are there any "source may not be disclosed" clauses?
16. Is there an open source policy? Who owns it?
17. Are licenses checked in CI?
18. Have employees been trained?
19. Do product names conflict with open source project names?
20. If issues are found, how will they be handled?

## Valuation impact

| Mechanism | Applies to | Effect |
|---|---|---|
| **Book as a liability** | Quantifiable issues (replacement cost, license fees) | Deducted from valuation |
| **Special indemnity** | Unquantifiable issues (litigation risk) | Seller caps liability, released over time |
| **Closing condition** | Must-fix issues | Closing only after remediation |

| Issue | Quantification |
|---|---|
| Replace a GPL-2.0-only module | Rewrite + test + release |
| SaaS must open-source | Competitive loss / license fee × remaining years |
| Buy a commercial license | Direct cost |
| Rename due to trademark conflict | Brand rebuild cost |
| Rewrite code of unknown provenance | Lines × unit cost |

## Post-closing

### 30 days
- [ ] Takeover of the SBOM and compliance file
- [ ] Verification that source links still work
- [ ] Confirmation that the responsible owner has been handed over
- [ ] Review of the accuracy of assessment records

### 90 days
- [ ] Re-assessment of high-risk components
- [ ] Merger of the acquired entity's process into the parent's
- [ ] Standardization of SBOM tooling and format
- [ ] Resolution of pre-closing legacy issues

### Common pitfalls

| Pitfall | Note |
|---|---|
| Review limited to the main product | Sub-products, internal tools and historical versions missed |
| Reliance on the SBOM alone | It may be inaccurate; actual artifacts are to be spot-checked |
| Reliance on verbal assurances | Obtain everything in writing |
| Omission of SaaS | Only distributed software reviewed |
| Omission of trademarks | Code licenses checked, product names not |
| No assigned owner | The file is handed over, but not maintained |
