# Template: Credential Leak Runbook

> Chinese original: [../../templates/secret-leak-runbook.md](../../templates/secret-leak-runbook.md).

A key, token, or password has appeared in a public repository, a log, an image layer, or a release
artifact. This runbook specifies the subsequent actions, in order of minutes. It should be printed
and kept within reach: during an incident, no process is reconstructed from memory.

Sequence matters more than thoroughness. Revocation requires a single action and halts the exposure;
investigation requires hours. The inexpensive action is taken first, and a tidy git history is not
accepted as a substitute for a rotated credential.

The document is addressed to the on-call responder at the time the scanner reports, the engineer
responsible for the affected system, and the person designated to speak to customers should that
become necessary.

## 0. Non-negotiables

1. **Any credential that has been public is compromised.** A git history rewrite is not a substitute
   for rotation.
2. **Revocation precedes investigation.** Investigation takes time; revocation requires a single
   action.
3. **Evidence shall not be destroyed.** Logs are screenshotted and exported before any cleanup.
4. **A single person speaks externally.** All other participants contribute facts internally and
   make no public statement.

## 1. Triage (first 5 minutes)

| Question | Yes | No |
|---|---|---|
| Has the credential reached a public repository or public image? | Treat as leaked | Check the other exposure surfaces: logs, CI artifacts, ticket attachments |
| Is the credential still valid? | Revoke now | Run the full process regardless and record it |
| Has it been exposed for more than an hour? | Assume use; check abuse logs | Verify regardless; safety is not assumed |
| Has the repository been forked or mirrored? | A history rewrite is futile; rotate and notify | A rewrite remains an option |
| Does it grant production data or release rights? | Escalate to P0 | Handle as P2 |
| Does it belong to a third party (customer, supplier)? | Notify immediately | Handle internally |

## 2. Timeline

### T+0 to T+15 minutes

- [ ] Appointment of one incident commander and one external spokesperson
- [ ] Opening of an incident channel with security, operations, the engineering lead, and legal (for
      P0)
- [ ] Revocation of the credential: ________________ (revocation entry point for each platform to be
      listed)
- [ ] Record of discovery time, method of discovery, credential type, exposure surface, and exposure
      window
- [ ] Decision on whether to take the service down, taken only where the credential permits data
      exfiltration or financial loss

### T+15 to T+60 minutes

- [ ] Issue of a replacement credential, deployed through the secret manager and never through a
      file in the repository
- [ ] Verification that the service is healthy
- [ ] Retrieval of abuse logs: ________________ (cloud audit trail / API gateway / database audit)
- [ ] Determination of whether any unauthorized action occurred
- [ ] If the repository is public: removal of the release artifact, the image tag, and the release
      attachment

### T+1 to T+24 hours

- [ ] Scan of the whole repository for the same class of credential:
      `gitleaks detect --source . --report-format json --report-path leaks.json`
- [ ] Scan of history as well: `gitleaks detect --source . --log-opts="--all"`
- [ ] Check of CI variables, image layers, documentation examples, and test fixtures
- [ ] If abuse is confirmed, scoping of the impact and transition to the
      [security incident response plan](security-incident-response-plan.en.md)
- [ ] Internal briefing only; no external statement at this stage

### T+1 to T+7 days

- [ ] Decision on whether to rewrite git history (only where the repository is unforked and the
      rewrite is genuinely necessary)
- [ ] Closure of the gap through which the credential passed: pre-commit hook, CI scan, release gate
- [ ] Completion of the post-mortem with actions and named owners
- [ ] Where external notice is required, execution of the incident response plan

## 3. Revocation points

| Platform | Action | Notes |
|---|---|---|
| GitHub PAT / deploy key | Settings → Developer settings → revoke | Check Actions secrets at the same time |
| Cloud provider access key | IAM → disable → delete | Disable before delete; keep the audit trail |
| Database account | `ALTER USER ... PASSWORD ...` / revoke grants | Check connection pool configuration too |
| TLS private key | Reissue, then revoke the old certificate | Check whether it was distributed downstream |
| Third-party API key | Rotate in the vendor console | Watch for quota and rate-limit resets |
| SSH private key | Remove the matching public key from `authorized_keys` | Sweep every host that key was added to |

## 4. History cleaning (where warranted)

```bash
  # install
  pip install git-filter-repo

  # remove a file from all history
  git filter-repo --path path/to/leaked.env --invert-paths

  # replace a literal string throughout history
  git filter-repo --replace-text <(echo 'literal:ACTUAL_SECRET==>REDACTED')
```

Affected parties shall be informed of the cost before the rewrite is performed:

- every commit hash changes and downstream forks break
- every existing clone must be re-cloned
- published tags must be re-cut
- copies on mirrors, caches, and search engines **do not** disappear

## 5. Investigation commands

```bash
  # find the commit that introduced a string
  git log -S 'AKIA' --oneline --all

  # full history of one path
  git log --all --full-history -- '**/*.env'

  # list suspicious files that ever existed in the repository
  git log --all --diff-filter=A --name-only --pretty=format: | sort -u | grep -Ei '\.env|secret|credential|\.pem|\.p12'
```

## 6. Record sheet (archived after closure)

| Item | Content |
|---|---|
| Incident ID | ________________ |
| Discovery time / discoverer / method | ________________ |
| Credential type and scope of permission | ________________ |
| Exposure surface and window | ________________ |
| Exploited? | yes / no / unknown, basis: ________________ |
| Revoked at | ________________ |
| Replacement live at | ________________ |
| Customers affected | ________________ |
| External notice required | yes / no, basis: ________________ |
| Root cause | ________________ |
| Actions (each with owner and due date) | ________________ |
| Post-mortem completed | ________________ |

## 7. Root cause patterns

| Root cause | Typical symptom | Corresponding fix |
|---|---|---|
| Local debugging code committed | `.env` swept in by `git add -A` | `.gitignore` plus a pre-commit scan |
| Hard-coded secret | A key written into a constant | Environment variables, validated at startup |
| CI log output | `echo $TOKEN`, or `set -x` left on | Disable xtrace; redact logs in CI |
| Image layer residue | Secret copied during build | Multi-stage build; keep it out of the final layer |
| Documentation example | A real token pasted into the README | Placeholders in docs, and scan the docs directory |
| Third-party leak | A supplier publishes the configuration publicly | Contractual terms plus scheduled rotation |

## 8. Preventive gates

```yaml
  # fragment of .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.0
    hooks:
      - id: gitleaks
```

- [ ] pre-commit installed on every developer workstation
- [ ] CI runs a secret scan on every pull request and blocks on failure
- [ ] The release pipeline scans once more before packaging
- [ ] Secrets reside in a secret manager; the repository holds references only
- [ ] Long-lived credentials are rotated quarterly
