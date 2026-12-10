# Template: Security Incident Response Plan

> Chinese original: [../../templates/security-incident-response-plan.md](../../templates/security-incident-response-plan.md).

This plan fixes in advance who does what when something breaks, and who must be told within how
many hours. It covers security and data incidents — a leaked database, a compromised host, a
poisoned dependency — not license breaches, which have their own
[compliance incident template](incident-response.en.md). A single event can trigger both, so keep
the two documents cross-referenced.

Fill it in before you need it. The blanks you leave empty are the decisions you will be making at
2 a.m. with incomplete information, under pressure, while a customer waits.

Owners: whoever is on call, the incident commander pool, legal, and the person authorized to speak
publicly. If nobody can name those people today, that is the first gap this plan exposes.

## 1. Roles

| Role | Responsibility | Primary | Backup |
|---|---|---|---|
| Incident commander (IC) | Overall decisions, resourcing, no hands-on technical work | ________________ | ________________ |
| Technical response | Containment, forensics, remediation | ________________ | ________________ |
| Communications lead | Single external voice: regulators, customers, press | ________________ | ________________ |
| Legal | Notification duties, review of wording | ________________ | ________________ |
| Scribe | Timeline throughout, decisions recorded | ________________ | ________________ |

> The IC and the communications lead must be different people, and technical responders do not
> speak to the outside.

## 2. Severity and activation

| Level | Criteria | Who is activated | First response |
|---|---|---|---|
| P0 | Data already exfiltrated / production down / financial loss / credential with write access to production | Everyone plus executives | ________________ |
| P1 | Possible exposure but unconfirmed / degraded functionality / single customer affected | IC, technical, communications | ________________ |
| P2 | Found internally, no external impact | Technical plus scribe | ________________ |
| P3 | Hardening, or suspicious but unevidenced | On-call engineer | ________________ |

## 3. Decision tree: do we have to notify anyone?

```text
Incident detected
  │
  ├─ Does it involve personal data?
  │    ├─ No → internal handling only; if availability is affected, notify per contract
  │    └─ Yes
  │         ├─ Could it harm individuals' rights?
  │         │    ├─ No → record internally; after assessment, notification may be skipped
  │         │    └─ Yes
  │         │         ├─ EU data subjects involved → report to the supervisory authority within
  │         │         │   72 hours (GDPR Art.33)
  │         │         ├─ Personal data of people in mainland China → remediate immediately and
  │         │         │   notify the regulator and the individuals as required
  │         │         └─ US state law subjects → use the shortest applicable state deadline
  │         └─ Is it data the customer controls as controller? → notify the customer and let them
  │             decide on regulatory reporting
  │
  └─ Is service availability affected?
       ├─ Yes → notify customers per SLA and post on the status page
       └─ No → record internally
```

> A processor does not report a customer's data incident to a regulator. The processor's job is to
> make it possible for the customer to report on time.

## 4. Response phases

### 4.1 Containment (from T+0)

- [ ] Isolate affected systems — not by powering them off, which loses memory and connection state
- [ ] Revoke the relevant credentials and tokens
- [ ] Block suspicious sources while retaining access logs
- [ ] Stop the affected data flows (exports, sync jobs, backups)
- [ ] Confirm the containment itself does not widen the impact — a block that fails health checks
      can cascade

### 4.2 Forensics (in parallel with containment)

- [ ] Preserve: system snapshots, exported logs, process lists, network connections, image digests
- [ ] Record who did what and when, so the chain of custody holds
- [ ] Do not analyse on the production host; work from a copy
- [ ] Define the forensic scope: the starting timestamp and the retention period

### 4.3 Assessment (within T+24)

| Question | Finding |
|---|---|
| Data categories and fields affected | ________________ |
| Approximate number of data subjects | ________________ |
| Sensitive personal data involved | yes / no |
| Could the data already have been copied or published | yes / no / unknown |
| Is the attacker still inside their access | yes / no |
| Customer data involved | yes / no, customer: ________________ |

### 4.4 Remediation and recovery

- [ ] Fix the root cause, not just the entry point
- [ ] Restore in stages: read-only first, then writes
- [ ] Keep heightened monitoring for 24 hours after recovery
- [ ] Verify the fix by re-running the original attack path

### 4.5 Notification

| Audience | Deadline | Owner | Content |
|---|---|---|---|
| Regulator | ________________ | Legal | Statutory elements, see section 5 |
| Data subjects | ________________ | Communications | Plain language: impact and self-protection steps |
| Business customers | ________________ | Communications | Technical detail, scope, recommended actions |
| Open source community | As appropriate | Maintainers | Patch and credit, without unfixed detail |
| Public / press | As appropriate | Communications | Same line as the regulatory filing |

### 4.6 Closure and review

- [ ] Write down the closure criteria — not "it feels over"
- [ ] Post-mortem completed within ________________ days
- [ ] Actions entered into the task tracker with owners and due dates
- [ ] Revise this plan; every incident should produce at least one revision

## 5. Notification content skeleton

```text
[Incident notice] <id> · <severity>

1. What happened
   <one or two factual sentences, no speculation>

2. When we found out
   <time and time zone>; we confirmed the scope at <time>

3. What was affected
   Data categories: <list>
   Scope: <range / customer list / tenant identifiers>
   Sensitive personal data: <yes / no>

4. What we have done
   <containment, remediation, added monitoring>

5. What you should do
   <rotate passwords, check logs, notify your users>

6. What happens next
   We will update you at <time>; contact <email / phone>
```

Wording discipline:

- Do not use "possibly" or "may have" to soften facts you know, and do not claim "fully resolved"
  before you have verified it
- Do not speculate about who the attacker is or why
- Do not commit to a remediation date you have not achieved
- Do not put full technical detail in the first notice; it invites a second exploitation

## 6. Interaction with license obligations

| Question | Answer |
|---|---|
| Does a security incident trigger AGPL source obligations? | No. The obligation comes from offering the software over a network, not from the incident |
| May the fix be given only to paying customers? | No. The patch is software you convey, so it goes out under the AGPL |
| May we require reporters to sign an NDA before getting the patch? | You may agree a disclosure date, but you cannot attach restrictions beyond the license |
| May the notice omit vulnerability detail? | Yes, and it should; no exploit detail during coordinated disclosure |

## 7. Exercises

| Item | Requirement |
|---|---|
| Frequency | at least ________________ tabletop exercises per year |
| Scenarios | credential leak / database exposure / dependency poisoning / tampered source-offer page |
| Participants | IC, technical, communications, legal |
| Output | list of gaps found, and a revised plan |
| Verification | spot check: can you reach every role within ________________ minutes |

## 8. Appendix: contacts

| Purpose | Contact |
|---|---|
| Internal on-call | ________________ |
| Cloud provider security support | ________________ |
| External counsel | ________________ |
| PR / crisis communications | ________________ |
| Insurance claim line | ________________ |

## Pre-launch checklist

- [ ] Every role has a named primary and backup, and both know it
- [ ] Notification templates have been through legal review
- [ ] Deadlines for each jurisdiction are verified and written into the table, not recalled
- [ ] Forensic tooling and permissions are ready; requesting access mid-incident costs hours
- [ ] At least one exercise has run and its gaps are closed
- [ ] Cross-referenced with the compliance incident template and the
      [credential leak runbook](secret-leak-runbook.en.md)
