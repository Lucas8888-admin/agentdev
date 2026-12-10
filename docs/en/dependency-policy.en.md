# Dependency Policy (English)

> Chinese original: [../dependency-policy.md](../dependency-policy.md).

## Three admission criteria

Every new dependency must satisfy all three criteria:

1. **Necessary** — the standard library, an existing dependency, or a small amount of
   in-house code cannot solve the problem.
2. **Compliant** — the license is compatible with AGPL-3.0.
3. **Healthy** — actively maintained, free of unfixed high-severity vulnerabilities, with
   identifiable maintainers.

**Failure of any criterion prevents the merge of the pull request.**

## License admission

### Allowlist (automatic approval)

MIT, BSD-2-Clause, BSD-3-Clause, ISC, Apache-2.0, MPL-2.0, CC0-1.0, Unlicense,
AGPL-3.0, GPL-3.0, LGPL-3.0 (dynamic linking).

### Needs review

| License | Concern |
|---|---|
| LGPL-2.1 | Version compatibility |
| EPL-2.0 | GPL-family compatibility is disputed |
| GPL-2.0-or-later | Confirm upgrade path to v3 |
| CC-BY-4.0 | Documentation/assets only, not code |
| CC-BY-SA-4.0 | Disputed for code |

### Denied

| License | Reason |
|---|---|
| GPL-2.0-only | Incompatible with GPL-3.0 / AGPL-3.0 |
| CDDL | Incompatible with the GPL family |
| SSPL | Service-use restriction; not open source |
| Elastic-2.0 | Use restrictions |
| BUSL-1.1 | Use restrictions |
| Any `-NC` | Non-commercial only |
| No license / NOASSERTION | All rights reserved |
| Proprietary (unlicensed) | No grant |

### How to check

```bash
npm view <pkg> license
pip show <pkg> | grep License
cargo metadata --format-version 1 | jq '.packages[] | {name, license}'
gh api repos/<owner>/<repo>/license --jq '.license.spdx_id'
```

**The `LICENSE` file in the repository governs.** A README statement generally does not
constitute a grant. Where the two conflict, the author is consulted.

## Maintenance health

| Indicator | Healthy | Warning |
|---|---|---|
| Last commit | Within 6 months | Over 2 years |
| Last release | Within 12 months | Over 3 years |
| Maintainer count | ≥ 2 | Single and unresponsive |
| Issue response | Maintainer replies | Many unanswered |
| Security advisories | Fixed promptly | Long-unfixed high-severity |

```bash
gh api repos/<owner>/<repo> \
  --jq '{stars: .stargazers_count, pushed: .pushed_at, archived: .archived, open_issues: .open_issues_count}'
gh api repos/<owner>/<repo> --jq '.archived'   # true = no longer maintained
```

| Situation | Verdict |
|---|---|
| Active + multiple maintainers | ✅ Pass |
| Active + single maintainer | ⚠️ Acceptable, record the risk |
| Archived | ⚠️ Assess whether the project can be maintained internally |
| Stale + high-severity vulnerability | ❌ Deny |

## Security assessment

- [ ] Known high-severity vulnerabilities (`npm audit` / `pip-audit` / `cargo audit` / `govulncheck`)
- [ ] Fixed versions applied
- [ ] Dependency tree size (larger tree = larger attack surface)
- [ ] Network access requested when not needed (red flag)
- [ ] Filesystem write access requested
- [ ] Binary blobs included (cannot be audited)

```bash
npm audit --omit=dev
pip-audit
cargo audit
govulncheck ./...
```

**Deny criteria**: unfixed critical or high vulnerabilities; unnecessary unauditable
binary blobs; permissions beyond the functional need.

## Size and performance

```bash
npm ls --all --parseable | wc -l
pipdeptree | wc -l
cargo tree | wc -l
```

A dependency that introduces more than 50 transitive dependencies requires explicit
justification.

**Common pitfalls**: importing a whole framework for one function; introducing a
functionally overlapping library; using a deprecated library; shipping an excessively
large bundle.

## Alternative priority

1. **Standard library**
2. **Existing dependencies**
3. **Small in-house implementation** (under ~50 lines)
4. **Lightweight dependency** (single purpose, no transitive dependencies)
5. **Heavyweight dependency** (framework, platform) — requires architecture review

## Review process

The pull request must include:

```markdown
## Dependency changes

| Package | Version | License | Purpose | Transitive deps |
|---|---|---|---|---|

### Why no alternative
(explain why the standard library / existing deps / in-house code won't work)

### Health
- Last commit:
- Maintainers:
- Known vulnerabilities:
- Archived:
```

| Role | Focus |
|---|---|
| Maintainer | Necessity, license, health |
| Security | Vulnerabilities, permissions, tree size |
| Architecture | Size, overlap, long-term maintainability |

CI comments automatically on: new licenses, change in the transitive dependency count,
known vulnerabilities, and change in bundle size.

## Exemptions

An exemption is permitted where the dependency is development-only and not shipped, where
it is test-only, where the license issue can be avoided by isolation (for example, a
separate process), or where a commercial license exists.

```yaml
exemptions:
  - package: some-gpl-2-lib
    version: "1.2.3"
    license: GPL-2.0-only
    reason: test-only, not shipped
    approved_by: maintainer
    approved_at: 2026-12-09
    expires: 2027-12-09
```

**Exemptions must carry an expiry date.**

The following are not exemptible: GPL-2.0-only shipped in the artifact; unlicensed
components in the artifact; any `-NC` license in a commercial product.

## Retirement

Removal is required where the dependency has been unmaintained for over 2 years, where an
unfixed high-severity vulnerability exists, where the license has been tightened, where a
better alternative exists, or where the usage is trivial.

Steps: identify all call sites → find a replacement or write the code in-house → migrate →
remove → update the SBOM → record the change in the CHANGELOG.

Quarterly review:

```bash
npx depcheck
npm outdated
```
