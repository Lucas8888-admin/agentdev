# Template: Replying to a Compliance Notice

> **No delay and no pretence of non-receipt.** If the 30-day window is missed, permanent
> reinstatement is lost.

## Case A: Confirmed, open-sourcing possible

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Dear Sir or Madam,

We acknowledge receipt of the notice. We have verified the issue and taken the following
steps:

1. <the violating activity> was stopped on <date>;
2. The complete Corresponding Source was published on <date>:
   - Download: <URL>
   - Build instructions: <URL>
   - Version: <version>, commit: <hash>
3. A source endpoint was added to the product interface (location: <page>, screenshot
   attached).

We had misunderstood the obligation and have since revised our internal process to
prevent recurrence.

Any further material required for verification will be provided on request.

We are grateful for the notification.

<signature>
<date>
```

## Case B: Confirmed, open-sourcing not possible

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Dear Sir or Madam,

We acknowledge receipt of the notice. We have verified and confirmed the issue.

Because <customer contract requirements / trade secrets / regulatory constraints>, we
are unable to publish the source under AGPL-3.0.

We would like to continue using the software lawfully and therefore wish to discuss a
**commercial license**. We request details of the available licensing options and
process.

In the meantime, to limit impact, we have:
1. Suspended <the relevant distribution/service> on <date>;
2. Frozen further distribution of the affected versions.

We look forward to a reply.

<signature>
<date>
```

## Case C: No violation

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Dear Sir or Madam,

We acknowledge receipt of the notice. We have carefully reviewed the situation and
consider that our product is not a derivative work under AGPL-3.0, for the following
reasons:

## Architecture

  <diagram>

This project runs as a **separate process** (<container/service name>), communicating
with our own code only over standard <HTTP/gRPC/queue>. Specifically:

1. Separate compilation, separate builds, separate releases;
2. No shared code, no shared build pipeline;
3. No shared memory or internal data structures;
4. Communication over publicly documented standard protocols.

Under AGPL-3.0 Section 0's definitions of "propagate" and "convey", and Section 5's
definition of derivative works, we consider these independent programs.

## Obligations fulfilled

1. The project is used verbatim, unmodified;
2. All copyright notices and the license are preserved;
3. <other>

## Request

Should concerns remain, we would welcome a technical discussion. We can share the
architecture documentation and would welcome the specific reasoning behind the
assessment.

We respect the rights of the notifying party and hope to resolve this matter on the
facts.

<signature>
<date>
```

## Case D: Past the deadline

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Dear Sir or Madam,

The notice was received on <date>, and a prompt reply was not provided owing to an
internal process gap. We apologize.

We confirm the issue and completed remediation on <date>:
- Source: <URL>
- What was changed: <description>

We understand that the 30-day window has passed. We ask that consideration be given to
the fact that this is our first violation and that it has been substantively cured, and
that an opportunity be given to remedy the situation. We are willing to discuss the
impact during the intervening period.

Further material will be provided on request.

<signature>
<date>
```

## General rules

| Rule | Why |
|---|---|
| **Reply immediately** | Even "received, verifying" gains time |
| **Preserve evidence** | Remediation timestamps, deployment logs, screenshots |
| **Never destroy evidence** | Deletion of repositories or history may be an aggravating factor |
| **No deflection** | "It was a contractor" or "an employee did it" does not transfer liability |
| **Written only** | Keep the trail; do not rely on phone calls |
| **Consult a lawyer** | For material amounts, obtain advice before replying |

## Timeline

```
Day 0    Notice received
Day 1–3  Internal verification
Day 3–7  Reply to the sender (progress update)
Day 7–30 Complete remediation
Day 30   Reply confirming remediation + evidence
```

**Completing remediation and replying within 30 days** is what preserves the permanent
reinstatement.
