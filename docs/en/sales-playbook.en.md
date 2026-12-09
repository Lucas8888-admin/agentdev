# Sales Playbook (English)

> Chinese original: [../sales-playbook.md](../sales-playbook.md).
> Goal: explain the licensing clearly, not to create fear.

## Core script

### One sentence

> This project is open source. You can use it commercially for free. The only
> condition is: if you offer it as a service or distribute it, you must open-source
> your modifications. If you can't open-source, you can buy a commercial license.

### Three sentences

1. **Free**: anyone can download, modify, and use it commercially, at no cost.
2. **Condition**: once it goes external (distribution or service), your modifications
   must be open-sourced.
3. **Choice**: if open-sourcing isn't acceptable, buy a commercial license.

### Key point

**Never say "you can't use it commercially."** That is factually wrong and destroys
credibility.

Correct: **"You can use it commercially, but you must open-source."**

## Customer FAQ

**"Isn't AGPL non-commercial?"**
No. AGPL explicitly permits commercial use. You can make money with it without
paying the author. The only extra requirement is source disclosure when you go external.

**"We only use it internally — must we open-source?"**
No. Internal use is neither distribution nor a network service. But be careful about
the boundary: contractor, customer, and partner accounts count as external.

**"We're buying your service — why do we care about the license?"**
If our deliverable contains AGPL components and we deliver it to you, that is
distribution. We provide the source along with the delivery — that is both a license
requirement and a protection for you.

**"Can the contract say 'contains no open source'?"**
No. If the deliverable does contain AGPL components, that statement is false and will
inevitably be breached. The correct approach: declare the components and licenses
accurately, attach an SBOM, and document that obligations are fulfilled.

**"Our policy bans AGPL. What now?"**
Two paths: buy a commercial license, which provides a non-AGPL authorization document
that passes compliance review; or use an alternative.

**"If the source is released, won't our trade secrets leak?"**
Only the part derived from the open source project must be published. Unrelated code,
data, and algorithms need not be. If the two are inseparable, a commercial license is
usually the answer.

**"Is the license perpetual?"**
Depends on the agreement. Common structures: perpetual license + annual maintenance,
or subscription.

**"We already received a complaint — can we still buy?"**
Yes, that can be negotiated. But the infringement period that already occurred does
not disappear. The earlier you reach out, the more room there is.

## Internal communication

### To the technical lead

> This library saves us roughly X person-months. The cost: if our product is offered
> as a service, the part derived from it must be open-sourced.
>
> Three options:
> A. Refactor to a separate process — about X person-weeks
> B. Accept open-sourcing — no extra cost, but legal must sign off
> C. Buy a commercial license — about X per year
>
> My recommendation is A: lowest cost, no product impact.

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

> **Problem**: we use an open source component that imposes source-disclosure
> obligations when offered as a service.
>
> **Impact**: worst case, we could be required to stop the service and pay damages.
>
> **Three options**:
> | Option | Cost | Risk |
> |---|---|---|
> | Refactor architecture | 2 person-weeks | Low |
> | Open-source the relevant code | 0 | Low (needs legal sign-off) |
> | Buy a license | X per year | None |
>
> **Recommendation**: refactor. One-time cost, no ongoing obligations.

## Never say

| ❌ | Why |
|---|---|
| "AGPL prohibits commercial use" | Factually wrong |
| "Open source means free" | Conflates concepts |
| "Nobody will notice" | That's a risk, not a plan |
| "Everyone does it" | Not a defense |
| "Our lawyer said it's fine" (when you didn't ask) | Fabrication |
| "We guarantee no open source" (when unsure) | False statement |
| "Once you buy, you can do anything" | Licenses have scope limits |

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

1. **Never publish prices** — everyone negotiates at the lowest tier.
2. **Ask about the scenario before quoting.**
3. **Give a range, not a point.**
4. **Separate license fees from service fees.**

### Negotiation boundaries

| Negotiable | Not negotiable |
|---|---|
| Deployment scale | The definition of the license scope |
| Payment schedule | Rights under the open source license |
| Support scope | Trademark use (priced separately) |
| Multi-year discounts | Exclusivity (generally not granted) |

## Objection handling

**"Too expensive."**
> Understandable. Let's also price the alternative: how much effort to clean up and
> open-source the code, or to refactor? In many cases the license is the cheapest option.

**"We can refactor it ourselves."**
> You should evaluate that — if the architecture can avoid it, you genuinely don't
> need to pay. I'm happy to share the assessment documentation.

**Never obstruct someone from avoiding the license.** The license permits it;
obstructing looks dishonest.

**"Other projects are free."**
> Each project's strategy differs. This one uses AGPL plus commercial licensing to
> sustain development while staying open. If free use is all you need, the AGPL
> version is fully sufficient — as long as you fulfil the obligations.

**"Our legal department won't accept AGPL."**
> That is precisely the scenario commercial licensing exists for. Our authorization
> document passes compliance review and includes terms you can hand to legal.

**"Let's trial it first."**
> Sure. Evaluation licenses are free for 30 days, internal evaluation only, not for
> production. If you decide to go commercial, we'll discuss the formal license.

## Compliance reminders

Do **not** commit to:

- ❌ That they may use it closed-source (unless a license is signed)
- ❌ That they won't be pursued
- ❌ Judging whether their architecture is compliant (share the reference docs; the
  conclusion is theirs)
- ❌ Exclusivity (unless explicitly authorized)

**Your role is to explain the rules, not to absorb their risk.**
