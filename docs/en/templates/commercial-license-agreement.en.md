# Template: Commercial License Agreement Framework

> **This is a framework, not a signable contract.** The final agreement should be
> drafted or reviewed by a qualified lawyer.

## Decisions required before drafting

| Item | Options |
|---|---|
| License type | Single project / Enterprise / OEM / Evaluation |
| Scope | Which product, which version, which territory |
| Deployment scale | Users / instances / nodes |
| Term | Perpetual / annual subscription |
| Support included | Yes / No |
| Trademark license included | Yes / No |
| Transferable | No / With consent |
| Payment | Lump sum / installments / subscription |

## Clause framework

```markdown
# Software Commercial License Agreement

Licensor: <name/company>
Licensee: <company>

## 1. Definitions
1.1 "Software" means <project> <version> and updates provided by the Licensor.
1.2 "Licensed Product" means the Licensee's <product> <version>.
1.3 "Affiliate" means any entity controlling, controlled by, or under common control
    with the Licensee.
1.4 "Deployment Scale" means <MAU / instances / nodes>.

## 2. Grant
2.1 The Licensor grants the Licensee a **non-exclusive, non-transferable,
    non-sublicensable** license to:
    (a) use the Software in the Licensed Product;
    (b) modify the Software;
    (c) distribute the Licensed Product in object code form without disclosing source.

2.2 This license covers **only** the Licensed Product. Other products require a
    separate license.

2.3 This license extends to Affiliates only as described in <Schedule A>.

## 3. Scope limits
3.1 Deployment Scale cap: <number>. Excess requires additional purchase.
3.2 Territory: <worldwide / specified regions>.
3.3 The Licensee shall not:
    (a) sell, rent, or sublicense the Software as a standalone product;
    (b) use it to provide a hosted service substantially equivalent to the Software,
        unless separately agreed;
    (c) remove copyright notices from the Software.

## 4. Term
4.1 Term: <perpetual / <N> years from <date>>.
4.2 Renewal requires written confirmation <N> days before expiry.
4.3 On expiry the Licensee shall cease use or renew at the then-current rate.

## 5. Fees
5.1 License fee: <amount>, payable <terms>.
5.2 Maintenance (if applicable): <amount/year>, covering <services>.
5.3 Late payment accrues interest at <rate>.
5.4 Taxes are borne by <party>.

## 6. Delivery
6.1 Within <N> business days of the first payment, the Licensor provides:
    (a) the Software in <form: source / binary / container image>;
    (b) an authorization document suitable for compliance audits;
    (c) documentation.

## 7. Intellectual property
7.1 All intellectual property in the Software **remains with the Licensor**.
7.2 This agreement transfers no ownership, only a right of use.
7.3 Copyright in the Licensee's modifications belongs to <Licensee / Licensor / as
    agreed>. If to the Licensee, the Licensee grants the Licensor a perpetual,
    royalty-free, sublicensable license to use those modifications.
7.4 The Licensor warrants it has the right to grant all rights under this agreement.

## 8. Open source components
8.1 The Software may include third-party open source components listed in Schedule B.
8.2 Those components remain governed by their own licenses; the Licensee must comply.
8.3 This agreement **does not** relieve the Licensee of obligations to third-party
    open source components.

## 9. Warranty
9.1 The Licensor warrants the Software substantially conforms to its documentation at
    delivery.
9.2 Except as stated in 9.1, the Software is provided "AS IS" **without any other
    warranty**, express or implied, including merchantability and fitness for a
    particular purpose.
9.3 Warranty period: <N> days. Non-conformance reported within the period will be
    fixed or replaced.

## 10. IP indemnity
10.1 If a third party claims the Software infringes its copyright, the Licensor shall
     <defend / indemnify / both>, provided the Licensee gives prompt notice and
     cooperates.
10.2 The Licensor is **not liable** for claims arising from:
     (a) the Licensee's modifications;
     (b) combination with products not provided by the Licensor;
     (c) failure to use an update the Licensor provided;
     (d) the Licensee's breach of this agreement.
10.3 Indemnity cap: <amount / fees paid>.

## 11. Limitation of liability
11.1 Except for Section 10 and for wilful misconduct, neither party is liable for
     indirect, incidental, special, or consequential damages.
11.2 The Licensor's aggregate liability is capped at <amount / fees paid>.

## 12. Confidentiality
12.1 Each party keeps the other's trade secrets confidential.
12.2 This obligation survives termination for <N> years.

## 13. Audit
13.1 The Licensor may audit the Licensee's use for compliance with the scope, on
     reasonable notice.
13.2 Audits occur no more than <once per year> and must not disrupt the Licensee's
     business.
13.3 Any excess use found must be paid for.

## 14. Termination
14.1 Either party may terminate for material breach not cured within <30> days of notice.
14.2 On termination the Licensee shall cease use and destroy or return all copies.
14.3 Termination does not affect rights and obligations accrued before it.

## 15. General
15.1 Entire agreement.
15.2 Severability.
15.3 No assignment without written consent.
15.4 Governing law: <jurisdiction>.
15.5 Dispute resolution: <arbitration / courts>.

Licensor: ______________  Licensee: ______________
Signatory: _____________  Signatory: _____________
Date: ________________    Date: ________________
```

## Clause notes

| Clause | Why it matters | Common pushback |
|---|---|---|
| 2.1 non-exclusive, non-transferable | Protects other customers | Customers ask for exclusivity |
| 2.2 only the Licensed Product | Prevents company-wide use on one license | Customers argue for "whole company" |
| 3.1 deployment scale | The pricing basis | The metric must be unambiguous |
| 7.3 ownership of modifications | Prevents claims of rights by the customer | Customers usually want their changes |
| 8 open source components | Defines the boundary | Customers may demand "no open source" |
| 9.2 disclaimer | Consistent with AGPL Sections 15–16 | Customers ask for a full warranty |
| 10 indemnity | A bounded IP warranty | Customers ask for unlimited |
| 11.2 liability cap | Risk control | Customers ask to raise it |

## Negotiation boundaries

| Negotiable | Not negotiable |
|---|---|
| Deployment scale | The **definition** of the license scope |
| Payment schedule | Rights under the open source license |
| Support scope | Trademark use (priced separately) |
| Multi-year discounts | Exclusivity |
| The liability cap amount | Waiver of claims against the open source version |
