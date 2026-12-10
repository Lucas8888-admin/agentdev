# Hardening a Source Release

> Chinese original: [../source-release-hardening.md](../source-release-hardening.md).

AGPL §13 requires the Corresponding Source to be offered to users who interact with the service over a network. Most teams implement this by switching the internal repository to public, an action that cannot be undone. From that moment the code is globally readable, mirrorable, and indexable, regardless of any subsequent decision.

This page addresses the maintainer about to make that change, the engineer who owns the release pipeline, and the lawyer who signs off beforehand. It covers one matter: **removing what should not leave, before it leaves.** Where a leak has already occurred, see [Credential leak response](secret-leak-response.en.md), which runs on a clock measured in minutes.

The test for "should not leave" is not "looks sensitive" but "once this is permanently readable, who is harmed, and when": internal topology drawn by another party, credentials used for lateral movement, the customer list converted into a competitor's sales leads, staff targeted by social engineering.

## Threat model: publication is irreversible

A public repository should be assumed readable forever. After a push, at least three locations retain copies that cannot be deleted.

**Forks and mirrors.** GitHub's fork network, event archives, source-archiving projects, and internal vendor mirrors retain old objects after a force-push. What is deleted is a ref in the repository, not a commit on another party's disk; for as long as anyone remembers the SHA, `git cat-file` still returns it from that clone.

**Caches and indexes.** Search snapshots, code-search services, web archives, CDN edges, "trending repository" aggregators. Deletion is delayed, coverage is not guaranteed, and it cannot be verified.

**Crawlers.** A public repository is scraped by secret-scanning bots within minutes, some run by attackers. "Publish, retract if something is wrong" is, in practice, "already leaked".

Conclusion: **the pre-publication window is the only controllable one.** Every subsequent cleanup limits further spread; none of it recalls what has already spread. This should be recorded in the release decision record, not in a wiki.

## What leaks: eight categories

These eight categories account for most findings in actual cleanups. The third column states a required pre-publication action, not a recommendation.

| Category | Typical examples | Action |
|---|---|---|
| Hardcoded credentials | `postgres://app:S3cret@10.0.3.14:5432/prod`, `AKIA...`, `sk_live_...`, JWT signing keys | Revoke and rotate first, then remove from code and history; read from env or a secret manager; block in CI |
| Internal hosts and IPs | `db-prod-01.corp.internal`, `10.0.3.0/24`, `*.svc.cluster.local`, jump hosts | Placeholders (`db.example.internal`); examples use RFC 5737 ranges and `example.com` |
| Staff emails, employee IDs | `zhang.wei@corp.internal`, `EMP-10231`, the `@corp.internal` domain | Use `dev@example.com`; commit authorship stays, but comments, test data, and docs must be cleaned |
| Customer identifiers | `tenant_id: acme-cn-prod`, names in migrations or fixtures, logos, contract numbers | `tenant-a` / `example-customer`; a name can be a trade secret or a contract breach; the clause should be checked |
| Debug switches | `DEBUG=true`, `ALLOW_INSECURE_TLS=1`, `AUTH_BYPASS=1`, `--skip-verify` | Off by default, opt-in with a startup warning; strip at compile time in release builds |
| TODOs and complaints | `// TODO: bypass auth for now, fix next week`, `// boss wants this, don't touch`, `// known SSRF, ship it` | Remove all of it: a public repository turns these into a vulnerability roadmap and litigation material |
| Secret references in CI | `secrets.PROD_DEPLOY_KEY`, internal registry hosts, runner labels like `gpu-prod-03` | The name alone exposes deployment shape; rename where possible. The real risk is `echo`, `set -x`, logs printing values, and PR workflows reading secrets |
| Personal data in fixtures | Phone numbers, national IDs, real addresses, production exports in `fixtures/users.json` | Generate synthetic data; committed personal data needs separate assessment and possibly the breach process |

## Secret scanning: scanning precedes editing

The two tools perform different functions. `gitleaks` has broad rules and runs fast; it serves as the blocking gate. `trufflehog` attempts to **verify** whether a credential still works; it serves to prioritise, because a revoked AWS key and a live production password are not the same emergency.

```bash
gitleaks detect --source . --no-git --redact -v   # working tree, including untracked files
gitleaks detect --source . --redact -v \          # full git history, archived as JSON
  --report-format json --report-path gitleaks-history.json
gitleaks detect --source . --redact -v \
  --log-opts="origin/main..HEAD"                  # only the new range
```

```bash
trufflehog git file://. --only-verified                      # full history, verified hits only
trufflehog git file://. --since-commit <sha> --only-verified # incremental
```

Generic rules never catch internal patterns: domains, employee-ID prefixes, in-house token formats, customer codenames. The rules must be written in-house, or a clean result signifies nothing:

```toml
[extend]
useDefault = true

[[rules]]
id = "internal-hostname"
description = "internal hostname"
regex = '''[a-z0-9-]+\.corp\.internal'''
tags = ["internal"]

[[rules]]
id = "internal-token"
description = "in-house service token prefix"
regex = '''svc_tok_[0-9a-f]{32}'''
tags = ["internal"]
```

Gating should occur in two places: the local `pre-commit` hook, which is the cheapest and keeps secrets out of history entirely, and the CI check on pull requests, which catches bypassed hooks. Scanning once before publication is the worst option, since the problem is then in history and requires `git filter-repo`.

## Cleaning git history: cost and method

Once sensitive content is committed, deleting the file is insufficient: `git log -p` still yields it. `git filter-repo` is the current tool (`git filter-branch` is no longer recommended). A mirror backup should be taken and all pushes frozen beforehand.

```bash
git clone --mirror git@example.com:org/repo.git repo-backup.git   # prerequisite: mirror backup
git filter-repo --path config/prod.env --invert-paths             # drop a path from all history
git filter-repo --replace-text replacements.txt                   # literal or regex replacement
```

`replacements.txt` holds one rule per line, interpreted as a regex unless prefixed with `literal:`:

```text
literal:sk_live_51H8xQ2EXAMPLE==>***REMOVED***
literal:db-prod-01.corp.internal==>db.example.internal
regex:(?i)10\.\d{1,3}\.\d{1,3}\.\d{1,3}==>10.0.0.0
```

The cost should be stated in advance:

- Every affected hash changes and every later commit is recomputed; signed commits and tags break and must be re-signed
- Downstream forks diverge; open pull requests can no longer merge; CI pinned to SHAs, submodule pointers, and short SHAs in changelogs break
- Published tarballs, registry versions, and internal vendor branches do not update themselves
- **Notification is mandatory**: fork owners, downstream teams, mirror maintainers. The fork network does not vanish; platform cleanup is a separate request
- Rewriting does not make a leaked credential safe; it only limits further spread

The order is: **rotate credentials → clean history → notify → then publish.** If the order is reversed, a history containing keys is published before cleaning has finished.

## Reproducible, minimal builds

The structure of the release script is itself a security property. Semi-automatic scripts ("run `./release.sh` locally, push by hand") depend on a personal `~/.aws/credentials`, an uncommitted `.env`, or a "remember to change this" comment, and such dependencies are eventually committed.

Release should be a single command in CI, with a tag and controlled secrets as its only inputs, producing a reproducible output. Two lines are held: **never echo secrets in CI**, and **never give the release job more permission than it requires**.

```yaml
name: release
on:
  push:
    tags: ['v*']
permissions:
  contents: read
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - run: npm ci
      - run: npm run build
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

Artifact minimisation is usually overlooked: sourcemaps carry absolute paths and internal hosts, build output carries internal API domains, `.env.example` is filled with real values, and Docker layers retain build-time credentials. A mechanical check is preferable to visual inspection:

```bash
git status --ignored --short          # untracked files that might get added by mistake
git ls-files | grep -Ei '\.(pem|key|p12|pfx|jks)$|(^|/)\.env'   # typical key files
grep -rIl --exclude-dir=node_modules \
  -E '(corp\.internal|\.svc\.cluster\.local)' dist/ 2>/dev/null   # internal hosts in build output
```

## Pre-publication checklist

Run by group, each with a named signatory. If any item fails, the repository is not to be made public.

### Code

- [ ] Searched the whole repository for `password`, `secret`, `token`, `apikey`, `BEGIN PRIVATE KEY`, and adjudicated every hit
- [ ] Hardcoded credentials rotated (not merely deleted) and read from env vars or a secret manager
- [ ] Internal hostnames, IPs, and private domains replaced with `example.com` / documentation ranges
- [ ] Debug switches off by default; release builds contain no auth bypass or TLS-skip branch
- [ ] TODOs, known-vulnerability notes, and internal complaints in comments removed

### History

- [ ] `gitleaks detect` passes on full history, or every hit is adjudicated a false positive with a recorded reason
- [ ] `trufflehog` verification mode finds no live credentials
- [ ] Deleted historical files (`.env`, `*.pem`, production config, customer exports) are unreachable from every commit

### Configuration

- [ ] CI config has no secret echo, no `set -x`, and passes no secret to PR-triggered workflows
- [ ] Release job `permissions` are minimal; prefer OIDC short-lived tokens over long-lived keys
- [ ] `.gitignore` covers `.env*`, `*.pem`, `*.key`, and local data directories

### Docs and metadata

- [ ] README, deployment docs, and diagrams contain no real topology, internal addresses, or customer names
- [ ] Repository metadata (description, topics, wiki, issue templates, sample configs) reviewed
- [ ] `SECURITY` and a disclosure entry point exist, see [Vulnerability disclosure](vulnerability-disclosure.en.md)
- [ ] Release decision recorded: who approved, where scan reports live, who carries residual risk

## The 30-minute decision table

The checklist may still miss an item. When one is found, it should be triaged with this table before anything is deleted.

| Pushed | Forked / indexed | Credential live | Action within 30 minutes |
|---|---|---|---|
| No | No | Yes | Remove from working tree and index, rotate, rescan; no history rewrite needed |
| No | No | No | Remove, log an internal note, record when it expired |
| Yes (private) | No | Yes | Rotate immediately; assess collaborator and CI log visibility; rewrite history if warranted |
| Yes (private) | Yes (internal fork) | Yes | Rotate immediately, tell fork owners to clean up; rewrite history |
| Yes (public) | No | Yes | Rotate within minutes and start the [runbook](secret-leak-response.en.md); rewrite and notify in parallel |
| Yes (public) | Yes | Yes | Treat as leaked: rotate first, ask the host to clean up, look for abuse, prepare an external statement |
| Yes (public) | Yes | No | No urgent rotation; clean history, record the incident, assess what the credential could reach |

Order of judgement: **live → public → copied.** Evaluation in any other order consumes the most valuable fifteen minutes. Once a credential is confirmed live and public, it should be treated as already taken; the remaining work is limiting impact and leaving an auditable record.
