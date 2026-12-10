# Sales Playbook (English)

> Chinese original: [../sales-playbook.md](../sales-playbook.md).
> Goal: explain the licensing clearly, not to create fear.

## Core script

### One sentence

> This project is open source. Commercial use is permitted at no charge. The only
> condition is that where the software is offered as a service or distributed, the
> modifications must be open-sourced. Where open-sourcing is not possible, a commercial
> license can be purchased.

### Three sentences

1. **Free**: anyone can download, modify, and use it commercially, at no cost.
2. **Condition**: once the software is provided externally (distribution or service),
   modifications must be open-sourced.
3. **Choice**: where open-sourcing is not acceptable, a commercial license can be
   purchased.

### Key point

**The statement "commercial use is not permitted" is never to be made.** It is factually
wrong and destroys credibility.

Correct formulation: **"Commercial use is permitted, but open-sourcing is required."**

## Customer FAQ

**"Is AGPL non-commercial?"**
No. AGPL explicitly permits commercial use; revenue can be earned without payment to the
author. The only additional requirement is source disclosure where the software is
provided externally.

**"We use it internally only. Must we open-source?"**
No. Internal use is neither distribution nor a network service. The boundary requires
attention, however: contractor, customer and partner accounts count as external.

**"We are buying the service; why does the license matter to us?"**
Where the deliverable contains AGPL components and is delivered to the customer, that
constitutes distribution. The source is provided together with the delivery, which is both
a license requirement and a protection for the customer.

**"Can the contract state 'contains no open source'?"**
No. Where the deliverable does contain AGPL components, that statement is false and will
inevitably be breached. The correct approach is to declare the components and licenses
accurately, attach an SBOM, and document that the obligations are fulfilled.

**"Our policy prohibits AGPL. What are the options?"**
Two paths are available: purchase a commercial license, which provides a non-AGPL
authorization document that passes compliance review; or use an alternative.

**"If the source is released, will our trade secrets be disclosed?"**
Only the part derived from the open source project must be published. Unrelated code,
data and algorithms need not be. Where the two are inseparable, a commercial license is
usually the appropriate solution.

**"Is the license perpetual?"**
This depends on the agreement. Common structures: perpetual license plus annual
maintenance, or subscription.

**"We have already received a complaint; can a license still be purchased?"**
Yes; this can be negotiated. The infringement period that has already occurred does not,
however, disappear. The earlier the approach is made, the greater the room for
negotiation.

## Internal communication

### To the technical lead

> This library saves the team roughly X person-months. The cost: if the product is offered
> as a service, the part derived from it must be open-sourced.
>
> Three options:
> A. Refactor to a separate process: about X person-weeks
> B. Accept open-sourcing: no extra cost, but legal must sign off
> C. Purchase a commercial license: about X per year
>
> Recommendation: A, on grounds of lowest cost and no product impact.

### To legal

> Component: `<name>` `<version>`, license AGPL-3.0.
>
> Usage: deployed as a separate process, communicating with the main system over HTTP.
> No shared code, no shared build, no shared memory.
>
> Assessment: not a derivative work (per Section 0's definition of propagate/convey
> and Section 5's definition of derivative works).
>
> Obligations: unmodified, so Section 13 is not triggered; binaries not distributed,
> so Section 6 is not triggered.
>
> Risk: low. Assessment record on file (ID CR-2026-0001).

### To management

> **Problem**: an open source component is in use that imposes source-disclosure
> obligations when offered as a service.
>
> **Impact**: in the worst case, the organization could be required to stop the service
> and pay damages.
>
> **Three options**:
> | Option | Cost | Risk |
> |---|---|---|
> | Refactor architecture | 2 person-weeks | Low |
> | Open-source the relevant code | 0 | Low (needs legal sign-off) |
> | Purchase a license | X per year | None |
>
> **Recommendation**: refactor; one-time cost, no ongoing obligations.

## Statements to avoid

| ❌ | Why |
|---|---|
| "AGPL prohibits commercial use" | Factually wrong |
| "Open source means free" | Conflates concepts |
| "Nobody will notice" | A risk, not a plan |
| "Everyone does it" | Not a defense |
| "Our lawyer said it is fine" (when no advice was sought) | Fabrication |
| "We guarantee no open source" (when uncertain) | False statement |
| "Once purchased, anything is permitted" | Licenses have scope limits |

## Pricing

### Dimensions

Deployment scale; number of product lines; OEM redistribution; trademark use; support
requirements; industry.

### Tiers

| Type | Applies to |
|---|---|
| Evaluation | 30-day internal evaluation, free |
| Single project | One named product, per product line |
| Enterprise | Whole company, per legal entity |
| OEM | Embedded in third-party products for resale |

### Principles

1. **Prices are never published**: every counterparty negotiates at the lowest tier.
2. **The scenario is to be established before a quotation is given.**
3. **A range is to be given, not a single figure.**
4. **License fees are to be separated from service fees.**

### Negotiation boundaries

| Negotiable | Not negotiable |
|---|---|
| Deployment scale | The definition of the license scope |
| Payment schedule | Rights under the open source license |
| Support scope | Trademark use (priced separately) |
| Multi-year discounts | Exclusivity (generally not granted) |

## Objection handling

**"Too expensive."**
> The objection is understandable. The alternative is also to be costed: what effort would
> be required to clean up and open-source the code, or to refactor? In many cases the
> license is the least expensive option.

**"We can refactor it ourselves."**
> That evaluation is appropriate: where the architecture can avoid the component, payment
> is genuinely unnecessary. The assessment documentation can be shared.

**A counterparty is never to be obstructed from avoiding the license.** The license
permits it; obstruction appears dishonest.

**"Other projects are free."**
> Each project's strategy differs. This project uses AGPL plus commercial licensing to
> sustain development while remaining open. Where free use is the only requirement, the
> AGPL version is fully sufficient, provided the obligations are fulfilled.

**"Our legal department will not accept AGPL."**
> That is precisely the scenario for which commercial licensing exists. The authorization
> document passes compliance review and includes terms that can be handed to legal.

**"Let us trial it first."**
> Evaluation licenses are available free of charge for 30 days, for internal evaluation
> only and not for production. Where commercial use is subsequently decided, the formal
> license can be discussed.

## Compliance reminders

No commitment is to be made to any of the following:

- ❌ Use in closed-source form (unless a license is signed)
- ❌ Non-pursuit
- ❌ A judgment on whether the counterparty's architecture is compliant (the reference
  documentation is to be shared; the conclusion is the counterparty's)
- ❌ Exclusivity (unless explicitly authorized)

**The role is to explain the rules, not to absorb the counterparty's risk.**
