# Incident Notification Obligations

> Chinese original: [../incident-notification.md](../incident-notification.md).

Technical incident response and external notification are parallel workstreams, and both are subject to hard deadlines. Teams frequently treat notification as a task for the communications function and then fail against the regulatory clock: engineering contains the incident within four hours, while the notification is issued three days later. This page reduces the notification decision to a decision tree, a deadline table, a content skeleton, and a wording discipline that the incident commander, legal, and communications functions can share.

The page should be read **before** an incident occurs; acquiring this material during an incident is usually too late.

Scope: whether to notify, to whom, by when, and what to state. Containment and forensics are addressed in the [security incident response plan template](templates/security-incident-response-plan.en.md); leaked credentials are addressed in [secret leak response](secret-leak-response.en.md).

## The decision tree

Three questions determine the classification: whether personal data are involved, whether the risk is high, and whether a statutory duty to report exists.

```text
Incident detected
  │
  ├─ Internal availability only, no data exposure?
  │     └─ yes → notify: customers (SLA, status page); regulator: usually not
  │              timing: per contract SLA; no data-subject notice
  │
  └─ Personal data involved (breach, alteration, loss, unauthorised access)
        │
        ├─ Confirmed exposure, or exposure cannot be ruled out?
        │     ├─ no (internal misconfiguration, closed, provably no access) → record, no notice yet
        │     └─ yes ↓
        │
        ├─ High risk to data subjects' rights and freedoms?
        │     ├─ yes → notify: regulator + data subjects + customers
        │     │         timing: regulator within 72 hours (GDPR); subjects "without undue delay"
        │     └─ no  → notify: regulator (GDPR requires a record and the reason for not
        │              notifying) + customers
        │
        └─ Data subjects in China?
              └─ yes → remediate immediately; inform individuals and report to the authority
                       as required (Cybersecurity Law Art.42, Data Security Law Art.29,
                       PIPL Art.57)
```

The common error lies not in any branch but in the rule that **an inability to rule out exposure counts as exposure**. Incomplete forensics does not suspend notification; notification proceeds in stages, with the facts known at the time and the time of the next update.

## The three dimensions

The duty is determined by three dimensions; a change to any one requires recomputation.

| Dimension | Value | Effect on notification |
|---|---|---|
| Jurisdiction | EU/EEA | GDPR Art.33: regulator within 72 hours; Art.34: data subjects without undue delay |
| Jurisdiction | China | Remediate immediately; inform individuals and report as required; cross-border incidents also need a transfer analysis |
| Jurisdiction | US states | Trigger, deadline, and recipients vary widely; apply the strictest |
| Incident type | Data breach | Triggers data-subject and regulator notice, usually contractual notice too |
| Incident type | Availability outage | Usually customer notice and a status page only |
| Incident type | Internal only | No external notice; keep records and remediation evidence |
| Affected party | Data subjects | State what they must do, not how the attack worked |
| Affected party | Regulator | Structured filing per statutory elements; can be supplemented |
| Affected party | Customer (controller) | As processor, the supplier notifies the customer; the customer decides on its data subjects |
| Affected party | Open source community | Where a vulnerability affects upstream, the disclosure process applies, not incident notification |

### Deadlines

| Duty | Recipient | Deadline | Basis |
|---|---|---|---|
| Regulator report | EU supervisory authority | Within 72 hours of awareness, without undue delay | GDPR Art.33 |
| Data-subject notice | Affected individuals | Without undue delay | GDPR Art.34 (high risk) |
| Processor to controller | Customer | Without undue delay | GDPR Art.33(2); the DPA often sets a shorter clock |
| Report in China | Competent authority | Immediate handling; report as required | Cybersecurity Law Art.42, Data Security Law Art.29, PIPL Art.57 |
| Notice in China | Individuals | Remediate immediately; inform as required | Same |
| US states | Regulator, individuals, credit agencies | Varies; apply the strictest | State law differs too much to generalise |

Chinese law uses statutory phrasing such as immediately and in a timely manner, not hour counts. Timely must not be translated into 72 hours: that reading has no basis and will be challenged. The operable measure is a shorter internal trigger, for example commencing the notification assessment within one hour, so that timely corresponds to an evidenced process.

US state law is not enumerated here. One operational rule applies: **the strictest requirement of every plausibly applicable state governs**, which usually means the shortest deadline, the widest recipient list, and the most detailed content.

## Minimum content of a notification

Six elements apply to every recipient: what occurred, when it was discovered, the scope, the measures taken, the action required of the recipient, and the contact channel.

```text
Subject: [Security notice] <incident type> — <product/service> — <date>

1. What happened
   <One factual sentence, no speculation. Example: an external endpoint lacked a
    tenant check between <time range>, which may have let tenant A read some of
    tenant B's records.>

2. When it was found and contained
   Found: <UTC>; contained: <UTC>; status: <contained/monitoring>

3. Scope
   Data categories: <email, name, log identifiers...>
   Number of subjects: <confirmed count, or "still verifying, initial range X-Y">
   Special-category data: <yes/no>

4. What has been done
   <Completed actions only>

5. What you need to do
   <Concrete steps: change password, rotate API keys, watch for phishing...>

6. Contact
   <Security mailbox, incident line, status page>

7. Next update
   <A specific time: within 24 hours, or "before 10:00 UTC tomorrow">
```

The next-update line reduces concern more effectively than a polished retrospective and preserves the organisation's own cadence.

## Wording discipline

Three strict rules apply: nothing unknown may be stated, no speculation about the attacker may be offered, and no fix may be promised that has not shipped.

| Situation | Do not write | Write instead |
|---|---|---|
| Attacker unknown | "Probably an APT group" | "We are working with an external forensics team to confirm the entry path" |
| Root cause undetermined | "Caused by a third-party component vulnerability" | "Initial indications point to a component configuration; still verifying" |
| Impact count unknown | "About 100,000 users affected" | "Initial range X-Y; will update after verification" |
| Fix not deployed | "The issue is fully fixed" | "Mitigations are in place; the root-cause fix ships on `date`" |
| Fault undetermined | "Caused by employee error" | "We have traced a configuration change and are reviewing the process" |

Internal communication follows the opposite rule: the incident commander receives a timeline accurate to the minute, confidence is marked on engineering hypotheses, and support scripts are kept word-for-word identical to the external text. Inconsistent answers from support staff are the most common source of secondary harm.

One further rule applies: **different figures must never be published in two documents**. Three different affected-user counts across a regulatory filing, a customer email, and a blog post are read as concealment.

## Interaction with the license

An incident does not trigger a source obligation. AGPL §13 is triggered by interaction with users over a network, not by the occurrence of a security incident, so a breach creates no additional duty to publish source.

Two actions taken during the response do affect the license:

1. **Distributing the patch.** Once a fixed version is distributed externally, the AGPL distribution terms apply; where the fix is deployed only on a hosted instance, §13 requires the corresponding source, including this fix, for all its network users. Supplying the patch only to paying customers does not stand under the AGPL without a separate commercial arrangement.
2. **The source channel during degraded service.** When the main application is taken down, the source-offer page must not be taken down with it. It should be hosted separately; the reasoning is set out in [threat modelling for hosted AGPL services](saas-threat-model.en.md).

Vulnerability details disclosed in an incident notice must also be consistent with the disclosure process: public detail cannot precede an available fix and cannot contradict the regulatory filing. See [vulnerability disclosure](vulnerability-disclosure.en.md).

## A worked timeline

| Time | Action | Owner | Output |
|---|---|---|---|
| T+0 | Alert confirmed, incident channel opened, IC named | On-call SRE | Incident ID, timeline start |
| T+1 | First call: personal data? notification needed? | IC + legal | Decision record, including reasons for not notifying |
| T+4 | Escalation: CTO, DPO, legal lead informed; forensics started | IC | Draft scope |
| T+8 | Containment complete, mitigations verified | Engineering | Change record, evidence |
| T+24 | Initial notice to affected customers | Customer success + legal | Notice email, status page update |
| T+72 | Regulator filing (GDPR), or a documented reason for delay | Legal/DPO | Copy of the filing |
| T+7d | Patch released, source page updated | Engineering | Release record, source page check |
| T+30 | Retrospective complete, public report if applicable | IC + comms | Retrospective, public statement |

The timeline is a template, not a commitment. In a real incident the T+1 decision is often revised three times; every version should be retained, otherwise the basis for the initial conclusion of no notification required cannot later be explained.

## Retrospective vs public report

The audiences and purposes differ; a single document should not be filed for both.

| Dimension | Internal retrospective | Public report |
|---|---|---|
| Purpose | Fix process and architecture, prevent recurrence | Meet obligations, keep trust |
| Content | Full timeline, root cause, failed controls, owners | Facts, impact, actions taken, user guidance |
| Tone | Blunt; may name individual and process failures | Restrained; no individuals, no motive speculation |
| Detail | Internal system names, log excerpts | No exploitable detail; avoid a second risk |
| Distribution | Internal wiki, restricted | Public blog or status page, durable |
| Follow-up | Track remediation to closure | Commit only to what will be delivered |

A strict requirement applies: every failed control receives a remediation item, an owner, and a date. A retrospective without remediation items is a press release.

## Checklist

- [ ] Incident severity levels are fixed, with the involvement of personal data as a trigger
- [ ] The decision tree exists as a form, with a reason field for no notification and an approver
- [ ] Internal triggers are shorter than statutory ones (assessment within an hour, draft within 24)
- [ ] Where acting as processor, the customer-notification deadline is agreed in the DPA and achievable
- [ ] The template has all six elements, including a concrete next-update time
- [ ] Support, legal, and engineering use one external text and one set of numbers
- [ ] The regulator filing checklist is ready, submittable within 72 hours
- [ ] China incidents follow a separate notice and report path, worded immediately or in a timely manner, not invented hour counts
- [ ] US state law applied under the strictest rule, with a list of states confirmed by legal
- [ ] Patch release and source-page update sit in the same release process
- [ ] The retrospective produces remediation items, owners, and dates, tracked to closure

Related pages: [security incident response plan template](templates/security-incident-response-plan.en.md), [secret leak response](secret-leak-response.en.md), [security and privacy checklist](security-privacy-checklist.en.md), [China PIPL in practice](pipl-china-privacy.en.md).
