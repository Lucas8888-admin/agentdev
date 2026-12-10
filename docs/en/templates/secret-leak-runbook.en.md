# Template: Credential Leak Runbook

> Chinese original: [../../templates/secret-leak-runbook.md](../../templates/secret-leak-runbook.md).

A key, token, or password has appeared in a public repository, a log, an image layer, or a release
artifact. This runbook is what you do next, in minutes. Print it and keep it within reach — during
an incident nobody reconstructs a process from memory.

The order matters more than the thoroughness. Revocation takes one click and stops the bleeding;
investigation takes hours. Do the cheap thing first, and do not let a tidy git history stand in for
a rotated credential.

The people who need this are whoever is on call when the scanner fires, plus the engineer who owns
the affected system and the person who will speak to customers if it comes to that.

## 0. Non-negotiables

1. **Any credential that has been public is compromised.** Rewriting git history does not substitute
   for rotation.
2. **Revoke first, investigate second.** Investigation takes time; revocation takes one click.
3. **Do not destroy evidence.** Screenshot and export logs before cleaning anything up.
4. **One person speaks externally.** Everyone else contributes facts internally and says nothing in
   public.

## 1. Triage (first 5 minutes)

| Question | Yes | No |
|---|---|---|
| Has the credential reached a public repository or public image? | Treat as leaked | Check the other exposure surfaces: logs, CI artifacts, ticket attachments |
| Is the credential still valid? | Revoke now | Still run the full process and record it |
| Has it been exposed for more than an hour? | Assume use; check abuse logs | Check anyway; do not assume safety |
| Has the repository been forked or mirrored? | History rewrite is futile; rotate and notify | A rewrite is still an option |
| Does it grant production data or release rights? | Escalate to P0 | Handle as P2 |
| Does it belong to a third party (customer, supplier)? | Notify them immediately | Handle internally |

## 2. Timeline

### T+0 to T+15 minutes

- [ ] Appoint one incident commander and one external spokesperson
- [ ] Open an incident channel with security, operations, the engineering lead, and legal (for P0)
- [ ] Revoke the credential: ________________ (list the revocation entry point for each platform)
- [ ] Record: discovery time, how it was found, credential type, exposure surface, exposure window
- [ ] Decide whether to take the service down — only if the credential allows data exfiltration or
      financial loss

### T+15 to T+60 minutes

- [ ] Issue a replacement credential and deploy it through the secret manager, never through a file
      in the repository
- [ ] Verify the service is healthy
- [ ] Pull abuse logs: ________________ (cloud audit trail / API gateway / database audit)
- [ ] Determine whether any unauthorized action occurred
- [ ] If the repository is public: remove the release artifact, the image tag, and the release
      attachment

### T+1 to T+24 hours

- [ ] Scan the whole repository for the same class of credential:
      `gitleaks detect --source . --report-format json --report-path leaks.json`
- [ ] Scan history as well: `gitleaks detect --source . --log-opts="--all"`
- [ ] Check CI variables, image layers, documentation examples, and test fixtures
- [ ] If abuse is confirmed, scope the impact and move to the
      [security incident response plan](security-incident-response-plan.en.md)
- [ ] Brief internally only — no external statements yet

### T+1 to T+7 days

- [ ] Decide whether to rewrite git history (only when unforked and genuinely necessary)
- [ ] Close the gap that let it through: pre-commit hook, CI scan, release gate
- [ ] Complete the post-mortem with actions and named owners
- [ ] If external notice is needed, run the incident response plan

## 3. Where to revoke what

| Platform | Action | Notes |
|---|---|---|
| GitHub PAT / deploy key | Settings → Developer settings → revoke | Check Actions secrets at the same time |
| Cloud provider access key | IAM → disable → delete | Disable before delete; keep the audit trail |
| Database account | `ALTER USER ... PASSWORD ...` / revoke grants | Check connection pool configuration too |
| TLS private key | Reissue, then revoke the old certificate | Check whether it was distributed downstream |
| Third-party API key | Rotate in the vendor console | Watch for quota and rate-limit resets |
| SSH private key | Remove the matching public key from `authorized_keys` | Sweep every host that key was added to |

## 4. History cleaning (only when warranted)

```bash
  # install
  pip install git-filter-repo

  # remove a file from all history
  git filter-repo --path path/to/leaked.env --invert-paths

  # replace a literal string throughout history
  git filter-repo --replace-text <(echo 'literal:ACTUAL_SECRET==>REDACTED')
```

Tell the affected parties the cost before you do it:

- every commit hash changes and downstream forks break
- every existing clone must be re-cloned
- published tags must be re-cut
- copies on mirrors, caches, and search engines **will not** disappear

## 5. Investigation commands

```bash
  # find the commit that introduced a string
  git log -S 'AKIA' --oneline --all

  # full history of one path
  git log --all --full-history -- '**/*.env'

  # list suspicious files that ever existed in the repository
  git log --all --diff-filter=A --name-only --pretty=format: | sort -u | grep -Ei '\.env|secret|credential|\.pem|\.p12'
```

## 6. Record sheet (archive after the fact)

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
| Third-party leak | A supplier posts your configuration publicly | Contractual terms plus scheduled rotation |

## 8. Preventive gates

```yaml
  # fragment of .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.0
    hooks:
      - id: gitleaks
```

- [ ] pre-commit installed on every developer machine
- [ ] CI runs a secret scan on every pull request and blocks on failure
- [ ] The release pipeline scans once more before packaging
- [ ] Secrets live in a secret manager; the repository holds only references
- [ ] Long-lived credentials rotated quarterly
