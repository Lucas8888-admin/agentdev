# Credential Leak Response Runbook

> Chinese original: [../secret-leak-response.md](../secret-leak-response.md).

The source is already public and contains a working key. Every minute from that point widens the exposure window. The order of operations is fixed: triage, rotation, and only then investigation and history cleanup. If the order is inverted, the later work is wasted.

The intended readers are the on-call engineer, the security lead, and the technical manager called in to sign. The page assumes that the leak has already occurred and that the credential has left the control boundary of the organisation; for prevention, see [Hardening a source release](source-release-hardening.en.md).

One rule admits no debate: **any credential that has touched a public network is treated as copied.**

## Triage before action

The reflex response is to delete the commit, force-push, and return the repository to private. None of these actions shortens the exposure window, and all of them destroy the evidence required. The first ten minutes should be spent filling in the following dimensions.

| Dimension | Values | Effect on response |
|---|---|---|
| Repository visibility | Private / internal / public | Public means treat as leaked; private means assess collaborator and CI log visibility |
| Exposure duration | Commit to discovery | Sizes the abuse window and how far back the audit trail must go |
| Forked / mirrored / indexed | Yes / no / unknown | Treat "unknown" as yes; indexed means automated systems already have it |
| Credential still valid | Live / expired / revoked | The only dimension that decides urgency; highest priority |
| Privilege scope | Read / write / admin / can escalate | Sizes the investigation and the notification level |
| Audit logs available | Yes and retained / yes but short / none | With no logs, absence of abuse cannot be proved; notification must be more conservative |

Three conclusions are possible: **urgent rotation (the default)**, **routine rotation (already expired, or never left the internal network)**, **false positive (record why)**. The third requires written reasoning; otherwise the postmortem cannot explain it.

## Governing rule: rewriting history does not constitute rotation

**Rewriting git history does not change the fact that the key leaked.** A credential that was public is leaked; the only action that makes it safe again is rotation: revoke the old value, issue a new one, deploy, and confirm that the old one fails.

The rule is broken because rewriting appears cleaner: after `git filter-repo`, `git log -S` finds nothing and the scanner stops reporting. The copies, however, are not confined to the repository:

- Other people's clones and forks still hold the original commit; `git cat-file` returns it on demand
- Public event archives, source archives, code-search indexes, and search snapshots have held the content
- Secret-scanning bots scraped it within minutes of the push, some of them run by attackers
- CI logs, build caches, image layers, and issue or PR threads may hold other copies of the same value

The relationship is therefore this: **rotation stops the bleeding, rewriting limits further spread.** The first is mandatory, the second is situational, and the second never substitutes for the first. Any decision to postpone rotation on the ground that "history is clean now" should be recorded, with the name of the approver attached.

## Timeline by phase

The roles are named for a small team; in a larger team they may be split, but every cell requires exactly one owner.

| Phase | Actions | Owner |
|---|---|---|
| T+0–15 min | Confirm the leak is real and the credential is live; **revoke** it at the issuer; open a dedicated channel and incident record; freeze pushes to the repository | On-call + security lead |
| T+0–15 min | Map the credential's privilege scope and reachable resources; decide on read-only degradation or temporary IP blocking for production | Security lead |
| T+0–15 min | If the credential reaches customer data, start the [incident notification assessment](incident-notification.en.md) now, not after the investigation | Legal + tech lead |
| T+15–60 min | Issue the new credential, deploy, verify the old value returns unauthorised; backfill every consumer (cron jobs, integrations, partners) | On-call |
| T+15–60 min | Walk the audit logs by credential identifier; flag anomalous sources and timestamps | Security lead |
| T+15–60 min | Return the repository to private if applicable, delete visible copies, request platform-side cleanup | On-call |
| T+1–24 h | Complete the blast-radius review: what was read, whether anything was written or deleted, signs of lateral movement | Security lead |
| T+1–24 h | Rewrite git history, notify fork owners and downstream teams; rebuild tags and SHA-pinned references | On-call |
| T+1–24 h | If access is confirmed or cannot be excluded, notify in accordance with the applicable duties; otherwise log an internal note | Legal |
| T+1–7 days | Postmortem; add detection (pre-commit hooks, CI gates, repo alerts); revise the process | Tech lead |
| T+1–7 days | Close the incident record; archive evidence (scan reports, log exports, decision records) | Security lead |

## Rotation order: revocation precedes investigation

This is not a matter of style. The exposure window is the interval from leak to credential death. Investigation (reading logs, scoping impact, confirming abuse) takes hours; revocation takes minutes. Where investigation comes first, the credential remains live throughout.

The price of revoking first is possible downtime. The mitigation is preparation, not delay: keep critical credentials dual-active (old and new side by side) so revoking the old one has a rollback path, and rehearse the cutover for credentials that cannot be dual-active, such as a single-instance database superuser.

```bash
openssl rand -hex 32                                          # 32 random bytes, hex
openssl rand -base64 48                                       # URL-safe / higher entropy
openssl genpkey -algorithm ed25519 -out new-signing-key.pem   # key pair for signing
```

Generic revoke-and-reissue sequence; the commands are to be adapted to the cloud or self-hosted service in use:

```text
1. revoke   kill the old value at the issuer (API console, IAM, database ALTER USER)
2. reissue  issue the new value into the secret manager, never as plaintext in chat
3. deploy   roll out instances that read the new value; check startup logs for auth failures
4. verify   call the service with the old value; expect 401 / 403 / AccessDenied
5. backfill update every consumer: cron, backup scripts, integrations, partner systems
6. record   note the revocation time, verification result, and operator; this is your notice evidence
```

Step 4 is not optional. Postmortems routinely find "rotated" incidents in which the old value still worked: the wrong copy was revoked, a second credential shared the name, or a cache layer continued to use the old token.

## Scoping the blast radius

Two questions are pursued in parallel: where the value appeared in code and history, and where it was used in the real world.

```bash
git log -S 'AKIA' --oneline --all                    # match commits by occurrence count
git log -p --all -G 'svc_tok_[0-9a-f]{32}' -- .      # regex match with the diff
git log --all -S 'password' -- 'config/*' 'deploy/*' # restrict to paths
git rev-list --all --objects | grep -F 'prod.env'    # post-cleanup: is the object still reachable
```

Use in the real world is visible only in audit logs. Filter by credential identifier on the provider side (AWS CloudTrail `userIdentity.accessKeyId`, GCP Cloud Audit Logs principal, Alibaba Cloud ActionTrail AccessKeyId), and by `Authorization` header or username on self-hosted services. Four signals matter:

- Source IP or ASN outside the usual range
- Timing clustered in off-hours or the first minutes after the leak
- Enumeration behaviour (listing buckets, instances, users), usually automation
- Writes or privilege changes: new keys, modified policies, exported data

Short log retention is the common blind spot. If audit logs cover seven days and the leak happened thirty days ago, the conclusion is "abuse cannot be excluded", and notification follows that conclusion.

## Notification duties

The test is whose data the credential could reach, not whether abuse was observed. Absence of evidence is not evidence of absence.

| Situation | Conclusion |
|---|---|
| Credential reaches customer personal data, no proof of non-access | Must notify, per contract and statutory deadlines in the [incident notification process](incident-notification.en.md); assess regulator reporting in parallel |
| Credential reaches customer data but is read-only, and complete logs show no anomalous access | Usually a written notice under the contract; statutory duty depends on the contract and the data category |
| Credential reaches only internal non-production resources, no customer data | Internal record plus a debrief to the affected teams; external notice generally not required |
| Credential was already expired at commit time and never used in production | Internal record; keep the reasoning and the verification evidence |
| Credential was issued by a third party (cloud provider, partner) | Rotate as usual and notify per their requirements; they may require support for their investigation |

Three disciplines apply to external notices: no promise of "unaffected" before the logs support it; no notification of direct customers that omits downstream parties in the processing chain; no substitution of "fixed" for an account of what happened, who was affected, and what was done.

## Post-incident review template

Completed within a week of closure, with fixed fields so that it does not become a narrative. It must answer a single question: by how much the detection of the next incident could be advanced.

```yaml
incident_id: SEC-YYYY-NNN
summary: one line on what leaked, how long it was exposed, and the impact
detected_by: human / scanner / external report / customer report
timeline:
  - {time: "T+0", event: "detected", actor: "on-call"}
  - {time: "T+12m", event: "old credential revoked", actor: "security lead"}
  - {time: "T+48m", event: "new credential deployed; old value returns 403", actor: "on-call"}
root_cause: direct cause (why the value entered the repo) and systemic cause (why nothing stopped it)
blast_radius: reachable resources, data categories, confirmed or unexcludable access
detection_gap: why it was not caught earlier; what existing detection covered and missed
remediation:
  - fixes completed and how they were verified
improvements:
  - {item: "custom rules in the pre-commit hook", owner: "platform", due: "YYYY-MM-DD"}
  - {item: "extend audit log retention", owner: "ops", due: "YYYY-MM-DD"}
notification: whether sent, to whom, when, on what basis
evidence: where the scan reports, log exports, and revocation records live
```

One item lies beyond the fields: the exposure window should be recorded in minutes. It is the only metric comparable across incidents, and the only one that demonstrates that an improvement has taken effect.

## Checklist

- [ ] Leaked credential revoked at the issuer, not merely deleted from code
- [ ] Old value tested against the service, returning 401 / 403, with the result recorded
- [ ] New value exists only in the secret manager — never chat, tickets, or email bodies
- [ ] Every consumer backfilled: cron, backups, integrations, partner systems
- [ ] Audit logs walked by credential identifier; anomalous access flagged or excluded
- [ ] Where log retention was short, the conclusion states "abuse cannot be excluded"
- [ ] Notification duties assessed and the reasoning recorded
- [ ] History rewrite and fork-owner notification scheduled, not treated as rotation
- [ ] Pre-commit hook and CI gate updated with a rule for this credential's shape
- [ ] Incident record, scan reports, and revocation evidence archived; postmortem scheduled and owned
