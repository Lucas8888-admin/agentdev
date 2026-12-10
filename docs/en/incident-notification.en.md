# Incident Notification Obligations

> Chinese original: [../incident-notification.md](../incident-notification.md).

Technical incident response and external notification are parallel workstreams, and both have hard clocks. Teams often treat notification as "PR writes something" and lose on the regulatory clock: engineering contains the incident in four hours, the notification goes out three days later. This page turns the notification decision into a decision tree, a deadline table, a content skeleton, and a wording discipline that the incident commander, legal, and communications can share.

Read it **before** an incident. Learning it mid-incident is usually too late.

Scope: whether to speak, to whom, by when, and what to say. Containment and forensics are in the [security incident response plan template](templates/security-incident-response-plan.en.md); leaked credentials are in [secret leak response](secret-leak-response.en.md).

## The decision tree

Three questions set the classification: does it involve personal data, is it high risk, is there a statutory duty to report.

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

The common error is not a branch but the rule that **"cannot rule out exposure" counts as exposure**. Incomplete forensics does not suspend notification; notify in stages, with known facts and the next update time.

## Three dimensions

The duty is set by three dimensions; change any one and recompute.

| Dimension | Value | Effect on notification |
|---|---|---|
| Jurisdiction | EU/EEA | GDPR Art.33: regulator within 72 hours; Art.34: data subjects without undue delay |
| Jurisdiction | China | Remediate immediately; inform individuals and report as required; cross-border incidents also need a transfer analysis |
| Jurisdiction | US states | Trigger, deadline, and recipients vary widely; apply the strictest |
| Incident type | Data breach | Triggers data-subject and regulator notice, usually contractual notice too |
| Incident type | Availability outage | Usually customer notice and a status page only |
| Incident type | Internal only | No external notice; keep records and remediation evidence |
| Affected party | Data subjects | Say what they must do, not how the attack worked |
| Affected party | Regulator | Structured filing per statutory elements; can be supplemented |
| Affected party | Customer (controller) | As processor, you notify the customer; they decide on their data subjects |
| Affected party | Open source community | If a vulnerability affects upstream, use the disclosure process, not incident notification |

### Deadlines

| Duty | Recipient | Deadline | Basis |
|---|---|---|---|
| Regulator report | EU supervisory authority | Within 72 hours of awareness, without undue delay | GDPR Art.33 |
| Data-subject notice | Affected individuals | Without undue delay | GDPR Art.34 (high risk) |
| Processor to controller | Customer | Without undue delay | GDPR Art.33(2); the DPA often sets a shorter clock |
| Report in China | Competent authority | Immediate handling; report as required | Cybersecurity Law Art.42, Data Security Law Art.29, PIPL Art.57 |
| Notice in China | Individuals | Remediate immediately; inform as required | Same |
| US states | Regulator, individuals, credit agencies | Varies; apply the strictest | State law differs too much to generalise |

Chinese law uses statutory phrasing — "immediately", "in a timely manner" — not hour counts. Do not translate "timely" into "72 hours": it has no basis and will be challenged. The operable move is a shorter internal trigger, for example starting the notification assessment within an hour, so "timely" has an evidenced process.

Do not try to enumerate US state law here. One engineering rule: **follow the strictest of every plausibly applicable state**, which usually means the shortest deadline, the widest recipient list, the most detailed content.

## Minimum content

Six elements, for any recipient: what happened, when it was found, the scope, what has been done, what the user must do, how to reach you.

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

The "next update" line lowers anxiety more than a polished retrospective and keeps your own cadence.

## Wording discipline

Three hard rules: do not state what you do not know, do not speculate about the attacker, do not promise a fix that has not shipped.

| Situation | Do not write | Write instead |
|---|---|---|
| Attacker unknown | "Probably an APT group" | "We are working with an external forensics team to confirm the entry path" |
| Root cause undetermined | "Caused by a third-party component vulnerability" | "Initial indications point to a component configuration; still verifying" |
| Impact count unknown | "About 100,000 users affected" | "Initial range X-Y; will update after verification" |
| Fix not deployed | "The issue is fully fixed" | "Mitigations are in place; the root-cause fix ships on `date`" |
| Fault undetermined | "Caused by employee error" | "We have traced a configuration change and are reviewing the process" |

Internal communication is the opposite: give the IC a timeline to the minute, mark confidence on engineering hypotheses, and keep support scripts word-for-word identical to the external text. Inconsistent support answers are the most common source of second harm.

One more rule: **never publish different numbers in two documents**. Three different affected-user counts across a regulatory filing, a customer email, and a blog post read as concealment.

## How this interacts with the license

An incident does not trigger a source obligation. AGPL §13 triggers on "interacting with users over a network", not on "a security incident happened", so being breached creates no extra duty to publish source.

Two actions during response do touch the license:

1. **Distributing the patch.** Once a fixed version is distributed externally, the AGPL distribution terms apply; if the fix is deployed only on a hosted instance, §13 requires the corresponding source — this fix included — for all its network users. Giving the patch only to paying customers does not stand under the AGPL without a separate commercial arrangement.
2. **The source channel during degraded service.** When you take the main application down, do not take the source-offer page with it. Host it separately; the reasoning is in [threat modelling for hosted AGPL services](saas-threat-model.en.md).

Vulnerability details disclosed in an incident notice also have to line up with the disclosure process: public detail cannot precede an available fix, and cannot contradict the regulatory filing. See [vulnerability disclosure](vulnerability-disclosure.en.md).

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

The timeline is a template, not a promise. In a real incident the T+1 decision is often redone three times; keep every version, or you cannot explain later why the first call was "no notice needed".

## Retrospective vs public report

Different audiences, different purposes; do not file one document for both.

| Dimension | Internal retrospective | Public report |
|---|---|---|
| Purpose | Fix process and architecture, prevent recurrence | Meet obligations, keep trust |
| Content | Full timeline, root cause, failed controls, owners | Facts, impact, actions taken, user guidance |
| Tone | Blunt; may name individual and process failures | Restrained; no individuals, no motive speculation |
| Detail | Internal system names, log excerpts | No exploitable detail; avoid a second risk |
| Distribution | Internal wiki, restricted | Public blog or status page, durable |
| Follow-up | Track remediation to closure | Promise only what you will deliver |

Hard requirement: every failed control gets a remediation item, an owner, and a date. A retrospective without remediation items is a press release.

## Checklist

- [ ] Incident severity levels are fixed, including "personal data involved" as a trigger
- [ ] The decision tree is a form, with a "no notification" reason field and approver
- [ ] Internal triggers are shorter than statutory ones (assessment within an hour, draft within 24)
- [ ] As a processor, the customer-notification clock is agreed in the DPA and deliverable
- [ ] The template has all six elements, including a concrete next-update time
- [ ] Support, legal, and engineering use one external text and one set of numbers
- [ ] The regulator filing checklist is ready, submittable within 72 hours
- [ ] China incidents have a separate notice and report path, worded "immediately" or "timely", not invented hour counts
- [ ] US state law applied by the strictest rule, with a legal-confirmed list of states
- [ ] Patch release and source-page update sit in the same release process
- [ ] The retrospective produces remediation items, owners, and dates, tracked to closure

Related: [security incident response plan template](templates/security-incident-response-plan.en.md), [secret leak response](secret-leak-response.en.md), [security and privacy checklist](security-privacy-checklist.en.md), [China PIPL in practice](pipl-china-privacy.en.md).
