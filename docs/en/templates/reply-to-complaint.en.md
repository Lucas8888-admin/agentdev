# Template: Replying to a Compliance Notice

> **Don't delay, don't pretend you didn't see it.** Miss the 30-day window and the
> permanent reinstatement is gone.

## Case A — Confirmed, can open-source

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Hello,

Thank you for the notice. We have verified the issue and taken the following steps:

1. **Stopped <the violating activity> on <date>**;
2. **Published the complete Corresponding Source on <date>**:
   - Download: <URL>
   - Build instructions: <URL>
   - Version: <version>, commit: <hash>
3. **Added a source endpoint to the product UI** (location: <page>, screenshot attached).

We had misunderstood the obligation and have since revised our internal process to
prevent recurrence.

Please let us know if you need any additional material to verify.

Thank you again for flagging this.

<signature>
<date>
```

## Case B — Confirmed, cannot open-source

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Hello,

Thank you for the notice. We have verified and confirmed the issue.

Because <customer contract requirements / trade secrets / regulatory constraints>, we
are unable to publish the source under AGPL-3.0.

We would like to continue using the software lawfully and therefore wish to discuss a
**commercial license**. Please let us know your licensing options and process.

In the meantime, to limit impact, we have:
1. Suspended <the relevant distribution/service> on <date>;
2. Frozen further distribution of the affected versions.

We look forward to your reply.

<signature>
<date>
```

## Case C — No violation

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Hello,

Thank you for the notice. We have carefully reviewed the situation and believe our
product is not a derivative work under AGPL-3.0, for the following reasons:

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

## Obligations we do fulfil

1. The project is used verbatim, unmodified;
2. All copyright notices and the license are preserved;
3. <other>

## Request

If you still have concerns, we would welcome a technical discussion. We can share the
architecture documentation and would appreciate your specific reasoning.

We respect your rights and hope to resolve this on the facts.

<signature>
<date>
```

## Case D — Past the deadline

```
Subject: Re: [Compliance Notice] AGPL-3.0 compliance of <product>

Hello,

We received your notice on <date> and failed to reply promptly due to an internal
process gap. We apologize.

We confirm the issue and completed remediation on <date>:
- Source: <URL>
- What was changed: <description>

We understand we are past the 30-day window. We ask that you consider that this is our
first violation and that we have substantively cured it, and give us the opportunity to
remedy the situation. We are willing to discuss the impact during the intervening period.

Please let us know if you need additional material.

<signature>
<date>
```

## General rules

| Rule | Why |
|---|---|
| **Reply immediately** | Even "received, verifying" buys time |
| **Preserve evidence** | Remediation timestamps, deployment logs, screenshots |
| **Never destroy evidence** | Deleting repos or history may be an aggravating factor |
| **Don't deflect** | "It was a contractor" or "an employee did it" doesn't transfer liability |
| **Written only** | Keep the trail; don't rely on phone calls |
| **Consult a lawyer** | For material amounts, get advice before replying |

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
