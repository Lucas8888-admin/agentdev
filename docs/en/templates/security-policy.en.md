# Template: Security Policy

> Chinese original: [../../templates/security-policy.md](../../templates/security-policy.md).

A security policy is the document that states, without ambiguity, the security position of a project
or product line: the contact channels, the versions that receive fixes, the response times, and the
engineering baseline. The same form serves an open source repository, an internal product, and a
hosted SaaS; sections that do not apply are removed rather than left vague.

The completed document is placed at the repository root as `SECURITY.md`, or at
`docs/security-policy.md` and linked from the README. Its readers are downstream users assessing
whether to depend on the project, researchers assessing whether to report to it, and the project's
own engineers, who require a concrete reference during review.

## 0. Instructions for completion

- Every underscore run marks a blank that must be completed. The template shall not be published
  with blanks remaining.
- Where an answer is not known, the entry shall read "not yet covered" together with a target date.
  The status "implemented" shall not be recorded for any control that cannot be demonstrated.
- The whole document shall be reviewed every 12 months, and the review date recorded at the end.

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

> A single channel is equivalent to no channel. At least one private path and one public path shall
> be maintained.

## 3. Supported versions

| Release line | Status | Security fixes | End of support |
|---|---|---|---|
| ________________ | Primary | Yes | — |
| ________________ | Maintenance | Critical only | ________________ |
| ________________ | End of life | No | ________________ |

> Downstream users frequently carry local patches and cannot upgrade promptly; the support window
> must therefore be stated explicitly and shall not be left to inference.

## 4. Reporting and response timelines

| Stage | Target | Owner |
|---|---|---|
| Acknowledgement of receipt | ________________ | ________________ |
| Initial triage (validity, blast radius) | ________________ | ________________ |
| Fix decided | ________________ | ________________ |
| Patch released | ________________ | ________________ |
| Coordinated disclosure | ________________ | ________________ |

> A small project should not undertake a 24-hour commitment. A missed commitment costs more
> credibility than the absence of a commitment.

## 5. Safe harbour for researchers

No legal action will be pursued, and no platform complaint filed, in respect of security research
that satisfies all of the following conditions:

- [ ] Testing is confined to ________________ (exact domains, instances, or versions to be listed)
- [ ] No real user data is accessed, modified, or downloaded; any data accessed inadvertently is
      released immediately and deleted
- [ ] No denial-of-service testing, no physical testing, and no social engineering or phishing
- [ ] Third-party services and infrastructure (CDNs, cloud providers) are excluded from testing
- [ ] A coordinated disclosure period of ________________ days is granted before any public write-up
- [ ] Only the researcher's own test accounts and test data are used

Activity outside these limits is not covered by this commitment. No rights of any third party are
waived by this commitment.

## 6. Security baseline

### 6.1 Identity and access

- [ ] Least privilege, deny by default
- [ ] Multi-factor authentication enforced for administrative actions
- [ ] No shared service accounts; credentials are rotatable
- [ ] Access is revoked within 24 hours of an employee's departure or change of role

### 6.2 Data

- [ ] Encryption in transit (TLS 1.2 or later)
- [ ] Encryption at rest (databases, object storage, backups)
- [ ] No sensitive fields in logs (passwords, tokens, identity document numbers, full card numbers)
- [ ] Backups are encrypted and restores rehearsed on a defined schedule

### 6.3 Dependencies and builds

Deterministic installs form part of the baseline and are not an optional addition:

```bash
npm ci
pip install --require-hashes -r requirements.txt
```

- [ ] Dependencies are pinned and installed by the commands above, not by a floating resolver
- [ ] New dependencies reviewed for license, vulnerabilities, and maintenance activity
- [ ] Build outputs are traceable: each release is tied to a commit and its build log
- [ ] Every release is accompanied by a signed SBOM

### 6.4 Release

- [ ] Release credentials are never written to disk or into scripts
- [ ] The published package matches the source (reproducible build, or at minimum reconcilable)

Every release passes a secret scan before publication:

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

> Grading takes account of CVSS and of reachability in the shipped configuration. A high score on a
> code path that no default deployment reaches should be ranked lower.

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

Every exception carries an expiry date. An exception that lapses without renewal is void.

## 10. Review log

| Date | Reviewer | Summary of changes |
|---|---|---|
| ________________ | ________________ | ________________ |
| ________________ | ________________ | ________________ |

## Pre-publication checklist

- [ ] At least two security contact channels are defined, and a test message has been sent through
      each
- [ ] The supported-versions table matches the releases actually published
- [ ] Every timeline names a role rather than "the team"
- [ ] The safe harbour wording matches the published vulnerability disclosure page
- [ ] No entry records "implemented" for a control that cannot be demonstrated
- [ ] The review date is recorded and the next review is scheduled
