# Vendor and Outsourcing Management (English)

> Chinese original: [../vendor-management.md](../vendor-management.md).

## Three categories of external risk

| Type | Risk | Example |
|---|---|---|
| **Purchased software** | Contains a denied license, making your product undistributable | A purchased SDK embeds GPL-2.0-only code |
| **SaaS** | Your data flows into an AGPL component, or the vendor's breach touches you | Vendor's reporting service runs unmodified AGPL without disclosure |
| **Outsourced code** | The vendor copied open source code without declaring it | Delivered module contains AGPL code |

**Common factor**: when something goes wrong, the liability lands on you, because you
are the one distributing the final product.

## Pre-purchase review

### Six questions

1. Does the deliverable contain open source components? Provide an SBOM.
2. What license is each component under?
3. Are there AGPL/GPL or denied-license components? How are they handled?
4. If AGPL is present, have you fulfilled the obligations (provided source)?
5. Does the deliverable contain third-party code you cannot license to us?
6. Will you commit to open source compliance in the contract?

### Flow

```
Vendor submits SBOM
    ↓
Automated comparison against allow/deny lists
    ↓
├─ All pass → commercial negotiation
├─ Review items → legal confirms each
└─ Deny items → require replacement, or accept with a written risk decision
    ↓
Write into the contract (SBOM attached)
```

### Red flags

| Signal | Meaning |
|---|---|
| Cannot provide an SBOM | They don't know what they're using |
| "We don't use open source" | Nearly impossible, and shows ignorance |
| Many `NOASSERTION` entries | Unknown provenance |
| Refuses compliance commitments | Something to hide |
| Obfuscated code | Cannot be audited |

## Contract clauses

### 1. Disclosure

> The Supplier shall provide the Customer with a complete and accurate Software Bill
> of Materials (CycloneDX or SPDX) before delivery, covering all third-party
> components: name, version, SPDX license identifier, and source. The SBOM shall be
> updated with each delivery and whenever the deliverable changes.

### 2. Denied licenses

> The Supplier warrants that the deliverable contains no components under the
> following licenses without prior written consent: GPL-2.0-only and other licenses
> incompatible with GPL-3.0/AGPL-3.0; any license prohibiting commercial use
> (including CC-BY-NC); SSPL, Elastic License, BUSL and other non-open-source
> licenses with use restrictions; code with no license or unknown provenance.
>
> If the deliverable contains AGPL-3.0 components, the Supplier shall document the
> usage, architectural boundaries, and confirm all obligations are fulfilled.

### 3. Compliance warranty and indemnity

> The Supplier warrants that the deliverable does not infringe any third party's
> intellectual property and complies with all open source license terms. The Supplier
> shall indemnify the Customer for any third-party claim, administrative penalty, or
> loss arising from breach of this warranty, including reasonable costs of defence
> (legal fees, forensic fees, settlement amounts).

### 4. Source delivery

> Where the deliverable contains components the Customer must modify, extend, or
> distribute, the Supplier shall provide the complete source code, build scripts, and
> build instructions, and ensure the Customer may use them under the applicable
> license terms.

### 5. Audit right

> The Customer may audit the Supplier's open source compliance after reasonable
> notice, including requesting SBOMs, license inventories, and supporting evidence.
> The Supplier shall cooperate.

### 6. Continuing obligation

> The Supplier shall notify the Customer in writing within ten (10) business days of
> becoming aware of any open source compliance issue in the deliverable, including
> upstream license changes or undisclosed third-party code, and shall provide a
> remediation plan.

## Acceptance

- [ ] SBOM provided in the required format
- [ ] SBOM covers the entire deliverable, including container images
- [ ] No denied licenses, or a written exemption exists
- [ ] AGPL/GPL components documented with usage and architectural boundaries
- [ ] No `NOASSERTION` or empty license entries
- [ ] Deliverable includes `LICENSE` and third-party notices
- [ ] If AGPL is present, source is provided or its availability documented
- [ ] Source package builds (where applicable)
- [ ] Contract contains the open source clauses

### If acceptance fails

| Situation | Handling |
|---|---|
| No SBOM | Request it; withhold acceptance |
| Denied license present | Require replacement and re-delivery |
| Cannot be replaced | Evaluate alternatives, or accept the risk with a written record |
| SBOM inconsistent with reality | Serious; require explanation and re-audit |

## SaaS vendors

### Risk 1: your data enters their AGPL system
Require a written statement of their open source compliance status.

### Risk 2: service interruption
Unrelated to open source, but equally important: SLA, data export, exit terms.

### Risk 3: your data used for model training
Prohibit explicitly unless agreed.

```
The Supplier warrants that the software used to provide the service complies with
all applicable open source license terms, including AGPL-3.0 Section 13 regarding
providing source code to network users.

The Supplier shall not use Customer data to train machine learning models without
prior written consent.
```

## Outsourcing

| Risk | Note |
|---|---|
| **Copied open source without declaring it** | Most common — vendors copy from GitHub to meet deadlines |
| **The vendor becomes a "third party"** | Giving them system accounts may trigger Section 13 |
| **Unclear copyright ownership** | The vendor may own the code they wrote |
| **Staff turnover takes code away** | Hard to pursue without an NDA |

### Contract clauses

```
1. Ownership
   All deliverables developed under this contract shall be owned by the Customer
   from the date of delivery. The Vendor shall assist with registration and
   assignment formalities.

2. Open source disclosure
   The Vendor shall provide a list of open source components (name, version,
   license, source) with each delivery. Components under denied licenses require
   prior written consent.

3. No undeclared copying
   The Vendor warrants the delivered code is original, or that third-party sources
   and licenses are clearly marked. The Vendor bears full liability for disputes
   arising from undeclared third-party code.

4. Access limits
   Vendor personnel accounts are for development and testing only and shall not be
   used to provide external services. The Customer may revoke access at any time.

5. Delivery audit
   The Customer may scan delivered code for open source compliance; the Vendor shall
   cooperate.
```

### Delivery acceptance

- [ ] Code passed the license scan (no denied licenses)
- [ ] Third-party code marked with source
- [ ] Copyright assignment document signed
- [ ] No hardcoded secrets or credentials
- [ ] No undeclared network requests

## Ongoing management

| Stage | Action |
|---|---|
| Onboarding | SBOM review + contract clauses |
| Each delivery | Acceptance checklist |
| Quarterly | Spot-check SBOM against reality |
| Annually | Review contract terms |
| On incident | Invoke audit right and indemnity |

```yaml
suppliers:
  - name: Some Software Vendor
    type: software
    contract_signed: 2026-01-15
    sbom_on_file: true
    last_audit: 2026-12-01
    risk: low
    notes: Contains AGPL components; source access documented

  - name: Some SaaS Vendor
    type: saas
    contract_signed: 2026-03-20
    compliance_statement: true
    last_review: 2026-12-01
    risk: medium
    notes: No SBOM, only a compliance statement
```
