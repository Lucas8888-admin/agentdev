# Hardening a Source Release

> Chinese original: [../source-release-hardening.md](../source-release-hardening.md).

AGPL §13 requires you to offer the Corresponding Source to users who interact with your service over a network. Most teams implement this by flipping the internal repository to public — an action with no undo. From that click onward the code is globally readable, mirrorable, and indexable, regardless of what you decide next.

This page is for the maintainer about to flip that switch, the engineer who owns the release pipeline, and the lawyer who signs off beforehand. It covers one thing: **removing what should not leave, before it leaves.** If the leak already happened, go to [Credential leak response](secret-leak-response.en.md) — that runs on a clock measured in minutes.

The test for "should not leave" is not "looks sensitive". It is "once this is permanently readable, who is harmed, and when": internal topology drawn by someone else, credentials used for lateral movement, the customer list turned into a competitor's sales leads, staff targeted by social engineering.

## Threat model: publication is irreversible

Assume a public repository is readable forever. After a push, at least three places keep copies you cannot delete.

**Forks and mirrors.** GitHub's fork network, event archives, source-archiving projects, and internal vendor mirrors keep old objects after your force-push. You delete a ref in your repository, not a commit on someone's disk; while anyone remembers the SHA, `git cat-file` still returns it from their clone.

**Caches and indexes.** Search snapshots, code-search services, web archives, CDN edges, "trending repository" aggregators. Deletion is delayed, coverage is not guaranteed, and you cannot verify it.

**Crawlers.** A public repository is scraped by secret-scanning bots within minutes, some run by attackers. "Publish, retract if something is wrong" is, in practice, "already leaked".

Conclusion: **the pre-publication window is the only controllable one.** Every cleanup afterwards limits further spread; none of it recalls what already spread. Write that into the release decision record, not into a wiki.

## What leaks: eight categories

The eight that show up most in real cleanups. The third column is a required pre-publication action, not a recommendation.

| Category | Typical examples | Action |
|---|---|---|
| Hardcoded credentials | `postgres://app:S3cret@10.0.3.14:5432/prod`, `AKIA...`, `sk_live_...`, JWT signing keys | Revoke and rotate first, then remove from code and history; read from env or a secret manager; block in CI |
| Internal hosts and IPs | `db-prod-01.corp.internal`, `10.0.3.0/24`, `*.svc.cluster.local`, jump hosts | Placeholders (`db.example.internal`); examples use RFC 5737 ranges and `example.com` |
| Staff emails, employee IDs | `zhang.wei@corp.internal`, `EMP-10231`, the `@corp.internal` domain | Use `dev@example.com`; commit authorship stays, but comments, test data, and docs must be cleaned |
| Customer identifiers | `tenant_id: acme-cn-prod`, names in migrations or fixtures, logos, contract numbers | `tenant-a` / `example-customer`; a name can be a trade secret or a contract breach — check the clause |
| Debug switches | `DEBUG=true`, `ALLOW_INSECURE_TLS=1`, `AUTH_BYPASS=1`, `--skip-verify` | Off by default, opt-in with a startup warning; strip at compile time in release builds |
| TODOs and complaints | `// TODO: bypass auth for now, fix next week`, `// boss wants this, don't touch`, `// known SSRF, ship it` | Remove all of it: a public repository turns these into a vulnerability roadmap and litigation material |
| Secret references in CI | `secrets.PROD_DEPLOY_KEY`, internal registry hosts, runner labels like `gpu-prod-03` | The name alone exposes deployment shape; rename where possible. The real risk is `echo`, `set -x`, logs printing values, and PR workflows reading secrets |
| Personal data in fixtures | Phone numbers, national IDs, real addresses, production exports in `fixtures/users.json` | Generate synthetic data; committed personal data needs separate assessment and possibly the breach process |

## Secret scanning: scan before you edit

The two tools do different jobs. `gitleaks` has broad rules and runs fast — use it as the blocking gate. `trufflehog` tries to **verify** whether a credential still works — use it to prioritise, because a revoked AWS key and a live production password are not the same emergency.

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

Generic rules never catch your internal patterns — domains, employee-ID prefixes, in-house token formats, customer codenames. Write the rules yourself or the clean result means nothing:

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

Gate in two places: the local `pre-commit` hook, cheapest and keeps secrets out of history entirely, and the CI check on pull requests, which catches bypassed hooks. Scanning once before publication is the worst option — the problem is then in history and needs `git filter-repo`.

## Cleaning git history: cost and method

Once sensitive content is committed, deleting the file is not enough: `git log -p` still yields it. `git filter-repo` is the current tool (`git filter-branch` is no longer recommended). Take a mirror backup and freeze all pushes first.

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

State the cost up front:

- Every affected hash changes and every later commit is recomputed; signed commits and tags break and must be re-signed
- Downstream forks diverge; open pull requests can no longer merge; CI pinned to SHAs, submodule pointers, and short SHAs in changelogs break
- Published tarballs, registry versions, and internal vendor branches do not update themselves
- **Notification is mandatory**: fork owners, downstream teams, mirror maintainers. The fork network does not vanish; platform cleanup is a separate request
- Rewriting does not make a leaked credential safe; it only limits further spread

The order is: **rotate credentials → clean history → notify → then publish.** Do it backwards and you publish a key-laden history before the cleaning finishes.

## Reproducible, minimal builds

The shape of the release script is itself a security property. Semi-automatic scripts ("run `./release.sh` locally, push by hand") depend on someone's `~/.aws/credentials`, an uncommitted `.env`, or a "remember to change this" comment — and those eventually get committed.

Make release one command in CI, with a tag and controlled secrets as its only inputs, producing a reproducible output. Hold two lines: **never echo secrets in CI**, and **never give the release job more permission than it needs**.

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

Artifact minimisation is usually forgotten: sourcemaps carry absolute paths and internal hosts, build output carries internal API domains, `.env.example` gets filled with real values, Docker layers keep build-time credentials. A mechanical check beats eyeballing:

```bash
git status --ignored --short          # untracked files that might get added by mistake
git ls-files | grep -Ei '\.(pem|key|p12|pfx|jks)$|(^|/)\.env'   # typical key files
grep -rIl --exclude-dir=node_modules \
  -E '(corp\.internal|\.svc\.cluster\.local)' dist/ 2>/dev/null   # internal hosts in build output
```

## Pre-publication checklist

Run by group, each with a named signatory. If any item fails, do not click public.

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

The checklist can still miss something. When you find it, triage with this table before deleting anything.

| Pushed | Forked / indexed | Credential live | Action within 30 minutes |
|---|---|---|---|
| No | No | Yes | Remove from working tree and index, rotate, rescan; no history rewrite needed |
| No | No | No | Remove, log an internal note, record when it expired |
| Yes (private) | No | Yes | Rotate immediately; assess collaborator and CI log visibility; rewrite history if warranted |
| Yes (private) | Yes (internal fork) | Yes | Rotate immediately, tell fork owners to clean up; rewrite history |
| Yes (public) | No | Yes | Rotate within minutes and start the [runbook](secret-leak-response.en.md); rewrite and notify in parallel |
| Yes (public) | Yes | Yes | Treat as leaked: rotate first, ask the host to clean up, look for abuse, prepare an external statement |
| Yes (public) | Yes | No | No urgent rotation; clean history, record the incident, assess what the credential could reach |

Order of judgement: **live → public → copied.** Evaluating in any other order burns the most valuable fifteen minutes. Once a credential is confirmed live and public, act as though it has already been taken; the remaining work is limiting impact and leaving an auditable record.
