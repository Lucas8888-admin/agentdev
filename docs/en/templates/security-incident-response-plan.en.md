# Template: Security Incident Response Plan

> Chinese original: [../../templates/security-incident-response-plan.md](../../templates/security-incident-response-plan.md).

This plan determines in advance who performs which function when an incident occurs, and who must be
notified within what period. It covers security and data incidents (a leaked database, a compromised
host, a poisoned dependency), not license breaches, which are addressed by the
[compliance incident template](incident-response.en.md). A single event may trigger both, and the
two documents shall be kept cross-referenced.

The template shall be completed before it is required. Every blank left empty is a decision that
will otherwise be taken at 2 a.m., with incomplete information, under pressure, and while a
customer waits.

Owners: the on-call responder, the incident commander pool, legal, and the person authorized to
speak publicly. If these individuals cannot be named at present, that is the first gap this plan
exposes.

## 1. Roles

| Role | Responsibility | Primary | Backup |
|---|---|---|---|
| Incident commander (IC) | Overall decisions, resourcing, no hands-on technical work | ________________ | ________________ |
| Technical response | Containment, forensics, remediation | ________________ | ________________ |
| Communications lead | Single external voice: regulators, customers, press | ________________ | ________________ |
| Legal | Notification duties, review of wording | ________________ | ________________ |
| Scribe | Timeline throughout, decisions recorded | ________________ | ________________ |

> The IC and the communications lead must be different persons, and technical responders do not
> speak to the outside.

## 2. Severity and activation

| Level | Criteria | Who is activated | First response |
|---|---|---|---|
| P0 | Data already exfiltrated / production down / financial loss / credential with write access to production | Everyone plus executives | ________________ |
| P1 | Possible exposure but unconfirmed / degraded functionality / single customer affected | IC, technical, communications | ________________ |
| P2 | Found internally, no external impact | Technical plus scribe | ________________ |
| P3 | Hardening, or suspicious but unevidenced | On-call engineer | ________________ |

## 3. Decision tree: notification requirement

```text
Incident detected
  │
  ├─ Personal data involved?
  │    ├─ No → internal handling only; if availability is affected, notify per contract
  │    └─ Yes
  │         ├─ Risk of harm to individuals' rights?
  │         │    ├─ No → record internally; after assessment, notification may be skipped
  │         │    └─ Yes
  │         │         ├─ EU data subjects involved → report to the supervisory authority within
  │         │         │   72 hours (GDPR Art.33)
  │         │         ├─ Personal data of people in mainland China → remediate immediately and
  │         │         │   notify the regulator and the individuals as required
  │         │         └─ US state law subjects → use the shortest applicable state deadline
  │         └─ Data controlled by the customer as controller? → notify the customer, which decides
  │             on regulatory reporting
  │
  └─ Service availability affected?
       ├─ Yes → notify customers per SLA and post on the status page
       └─ No → record internally
```

> A processor does not report a customer's data incident to a regulator. The function of the
> processor is to enable the customer to report on time.

## 4. Response phases

### 4.1 Containment (from T+0)

- [ ] Affected systems are isolated, not by powering them off, which loses memory and connection
      state
- [ ] The relevant credentials and tokens are revoked
- [ ] Suspicious sources are blocked while access logs are retained
- [ ] The affected data flows are stopped (exports, sync jobs, backups)
- [ ] Containment is confirmed not to widen the impact; a block that fails health checks can cascade

### 4.2 Forensics (in parallel with containment)

- [ ] Preservation of system snapshots, exported logs, process lists, network connections, and image
      digests
- [ ] Record of who did what and when, so that the chain of custody holds
- [ ] Analysis is not performed on the production host; a copy is used
- [ ] Definition of the forensic scope: the starting timestamp and the retention period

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

- [ ] The root cause is fixed, not merely the entry point
- [ ] Restoration proceeds in stages: read-only first, then writes
- [ ] Heightened monitoring is maintained for 24 hours after recovery
- [ ] The fix is verified by re-running the original attack path

### 4.5 Notification

| Audience | Deadline | Owner | Content |
|---|---|---|---|
| Regulator | ________________ | Legal | Statutory elements, see section 5 |
| Data subjects | ________________ | Communications | Plain language: impact and self-protection steps |
| Business customers | ________________ | Communications | Technical detail, scope, recommended actions |
| Open source community | As appropriate | Maintainers | Patch and credit, without unfixed detail |
| Public / press | As appropriate | Communications | Same line as the regulatory filing |

### 4.6 Closure and review

- [ ] The closure criteria are documented, and are not "it feels over"
- [ ] Post-mortem completed within ________________ days
- [ ] Actions entered into the task tracker with owners and due dates
- [ ] This plan is revised; every incident should produce at least one revision

## 5. Notification content skeleton

```text
[Incident notice] <id> · <severity>

1. Event
   <one or two factual sentences, no speculation>

2. Time of discovery
   <time and time zone>; scope confirmed at <time>

3. Data and systems affected
   Data categories: <list>
   Scope: <range / customer list / tenant identifiers>
   Sensitive personal data: <yes / no>

4. Measures taken
   <containment, remediation, added monitoring>

5. Action required of recipients
   <rotate passwords, check logs, notify your users>

6. Subsequent steps
   Further information will be provided at <time>; contact <email / phone>
```

Wording requirements:

- Hedging such as "possibly" or "may have" shall not be applied to established facts, and "fully
  resolved" shall not be claimed before it has been verified
- No speculation about the identity or motive of the attacker
- No commitment to a remediation date that has not been achieved
- No full technical detail in the first notice; it invites a second exploitation

## 6. Interaction with license obligations

| Question | Answer |
|---|---|
| Does a security incident trigger AGPL source obligations? | No. The obligation arises from offering the software over a network, not from the incident |
| May the fix be provided only to paying customers? | No. The patch is software that is conveyed, and therefore falls under the AGPL |
| May reporters be required to sign an NDA before receiving the patch? | A disclosure date may be agreed, but restrictions beyond the license cannot be attached |
| May the notice omit vulnerability detail? | Yes, and it should; no exploit detail during coordinated disclosure |

## 7. Exercises

| Item | Requirement |
|---|---|
| Frequency | at least ________________ tabletop exercises per year |
| Scenarios | credential leak / database exposure / dependency poisoning / tampered source-offer page |
| Participants | IC, technical, communications, legal |
| Output | list of gaps found, and a revised plan |
| Verification | spot check: every role can be reached within ________________ minutes |

## 8. Appendix: contacts

| Purpose | Contact |
|---|---|
| Internal on-call | ________________ |
| Cloud provider security support | ________________ |
| External counsel | ________________ |
| PR / crisis communications | ________________ |
| Insurance claim line | ________________ |

## Pre-launch checklist

- [ ] Every role has a named primary and backup, and both are aware of the assignment
- [ ] Notification templates have been through legal review
- [ ] Deadlines for each jurisdiction are verified and recorded in the table, not recalled from
      memory
- [ ] Forensic tooling and permissions are ready; requesting access mid-incident costs hours
- [ ] At least one exercise has been run and its gaps are closed
- [ ] Cross-referenced with the compliance incident template and the
      [credential leak runbook](secret-leak-runbook.en.md)
