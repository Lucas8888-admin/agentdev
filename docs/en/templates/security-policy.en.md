# Template: Security Policy

> Chinese original: [../../templates/security-policy.md](../../templates/security-policy.md).

A security policy is the document that answers, without debate, what this project or product line
does about security: who to contact, which versions get fixes, how fast, and what the engineering
baseline is. The same form works for an open source repository, an internal product, and a hosted
SaaS — cut the parts that do not apply instead of leaving them vague.

Fill it in and put it at the repository root as `SECURITY.md`, or at `docs/security-policy.md` and
link it from the README. Its readers are downstream users deciding whether to depend on you,
researchers deciding whether to report to you, and your own engineers who need something concrete
to point at during review.

## 0. How to fill this in

- Every underscore run is a blank you must fill. Do not ship the template with blanks left in.
- When you do not know an answer, write "not yet covered" plus a target date. Never write
  "implemented" for something you cannot demonstrate.
- Review the whole document every 12 months and record the review date at the end.

## 1. Scope

| Item | Content |
|---|---|
| Organization / project | ________________ |
| Covered assets | ________________ (e.g. all code in this repository, images, CI pipelines) |
| Out of scope | ________________ (e.g. customer-run deployments, internals of third-party dependencies) |
| Effective date | ________________ |
| Owner | ________________ (name / role / contact) |
| Review cadence | ________________ |

## 2. Security contacts

| Channel | Address | Response commitment | Encrypted |
|---|---|---|---|
| Vulnerability reports | ________________ | ________________ | yes / no |
| GitHub Security Advisory | ________________ | ________________ | yes |
| General enquiries | ________________ | ________________ | no |
| PGP key fingerprint | ________________ | — | — |

> One channel is the same as no channel. Keep at least one private path and one public path.

## 3. Supported versions

| Release line | Status | Security fixes | End of support |
|---|---|---|---|
| ________________ | Primary | Yes | — |
| ________________ | Maintenance | Critical only | ________________ |
| ________________ | End of life | No | ________________ |

> Downstream users often carry local patches and cannot upgrade quickly, so the support window has
> to be stated. It cannot be left to inference.

## 4. Reporting and response timelines

| Stage | Target | Owner |
|---|---|---|
| Acknowledgement of receipt | ________________ | ________________ |
| Initial triage (validity, blast radius) | ________________ | ________________ |
| Fix decided | ________________ | ________________ |
| Patch released | ________________ | ________________ |
| Coordinated disclosure | ________________ | ________________ |

> A small project should not promise 24 hours. A missed promise costs more credibility than no
> promise at all.

## 5. Safe harbour for researchers

We will not pursue legal action or file platform complaints against security research that meets
all of the following:

- [ ] Testing is limited to ________________ (list the exact domains, instances, or versions)
- [ ] No real user data is accessed, modified, or downloaded; anything touched by accident is
      dropped immediately and deleted
- [ ] No denial of service, no physical testing, no social engineering or phishing
- [ ] Third-party services and infrastructure (CDNs, cloud providers) are not tested
- [ ] We are given ________________ days of coordinated disclosure before any public write-up
- [ ] Only the researcher's own test accounts and test data are used

Activity outside these limits is not covered by this commitment. This commitment waives no rights
belonging to any third party.

## 6. Security baseline

### 6.1 Identity and access

- [ ] Least privilege, deny by default
- [ ] Multi-factor authentication enforced for administrative actions
- [ ] No shared service accounts; credentials can be rotated
- [ ] Access revoked within 24 hours of an employee leaving or changing role

### 6.2 Data

- [ ] Encryption in transit (TLS 1.2 or later)
- [ ] Encryption at rest (databases, object storage, backups)
- [ ] No sensitive fields in logs (passwords, tokens, identity document numbers, full card numbers)
- [ ] Backups encrypted and restores rehearsed on a schedule

### 6.3 Dependencies and builds

Deterministic installs are part of the baseline, not an optional extra:

```bash
npm ci
pip install --require-hashes -r requirements.txt
```

- [ ] Dependencies pinned and installed by the commands above, not by a floating resolver
- [ ] New dependencies reviewed for license, vulnerabilities, and maintenance activity
- [ ] Build outputs traceable: each release is tied to a commit and its build log
- [ ] Every release ships an SBOM with a signature

### 6.4 Release

- [ ] Release credentials never written to disk or into scripts
- [ ] The published package matches the source (reproducible build, or at least reconcilable)

Every release passes a secret scan before it is published:

```bash
gitleaks detect --source . --redact --report-format json --report-path leaks.json
```

## 7. Severity levels

| Level | Criteria | Internal response | Public disclosure |
|---|---|---|---|
| Critical | Unauthenticated remote execution / bulk data exposure / authentication bypass | ________________ | ________________ |
| High | Privilege escalation / stored injection / sensitive data exposure | ________________ | ________________ |
| Medium | Exploits requiring preconditions / limited-impact information exposure | ________________ | ________________ |
| Low | Hardening, informational, configuration advice | ________________ | ________________ |

> Grade on CVSS **and** on reachability in the shipped configuration. A high score on a code path
> that no default deployment reaches should be ranked down.

## 8. Incident response

- Trigger condition: ________________
- Single external spokesperson: ________________
- Notification duties: see the [security incident response plan](security-incident-response-plan.en.md)
- Post-mortem: completed within ________________ days of closure, producing actions with named
  owners

## 9. Exceptions and waivers

| Exception | Justification | Approver | Expires |
|---|---|---|---|
| ________________ | ________________ | ________________ | ________________ |

Every exception carries an expiry date. When it lapses without renewal, it is void.

## 10. Review log

| Date | Reviewer | Summary of changes |
|---|---|---|
| ________________ | ________________ | ________________ |
| ________________ | ________________ | ________________ |

## Pre-publication checklist

- [ ] At least two security contact channels, and a test message has been sent through each
- [ ] The supported-versions table matches the releases you actually publish
- [ ] Every timeline names a role, not "the team"
- [ ] The safe harbour wording matches the published vulnerability disclosure page
- [ ] No entry claims "implemented" that nobody can demonstrate
- [ ] Review date recorded and the next review is on the calendar
