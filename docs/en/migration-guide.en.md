# License Migration Guide (English)

> The licensing of this project has moved MIT → GPL-3.0 → AGPL-3.0. Chinese original:
> [../migration-guide.md](../migration-guide.md). Not legal advice.

## Three matters to settle first

### 1. Authority to change the license unilaterally

Only the copyright owner (or someone with authorization from all owners) holds that
authority.

| Situation | Unilateral change |
|---|---|
| Sole contributor | ✅ |
| External contributors who signed a CLA with relicense rights | ✅ |
| External contributors without a CLA | ❌ each contributor's consent required |
| Work made for hire, company owns it | ⚠️ company authorization required |

**This is the most common failure point.** Many projects attempt relicensing after
accumulating dozens of contributors and discover that they cannot.

### 2. Direction of change

| Direction | Feasibility |
|---|---|
| Loosen (GPL → MIT) | ✅ The owner may waive its own rights |
| Tighten (MIT → GPL) | ⚠️ Requires all owners' consent; **prior grants cannot be revoked** |
| Same family (GPL → AGPL) | ⚠️ As above |

### 3. Problem to be solved

| Problem | Solution |
|---|---|
| Companies take it and sell a rebrand | Tighten to GPL/AGPL |
| Closed-source SaaS free-riding | **AGPL** |
| Enterprise policy rejects AGPL | Stay permissive, monetize via commercial license |
| Revenue without open-sourcing | Dual license (AGPL + commercial) |
| Prohibition of commercial use | PolyForm Noncommercial (not open source) |

**The problem should be defined before the license is chosen.**

## Direction matrix

| From → To | Feasible | Note |
|---|---|---|
| MIT → Apache-2.0 | ✅ | Add NOTICE and patent terms |
| MIT → GPL-3.0 | ✅ | Historical versions stay MIT |
| MIT → AGPL-3.0 | ✅ | Same |
| GPL-3.0 → AGPL-3.0 | ✅ | Section 13 permits |
| AGPL-3.0 → GPL-3.0 | ⚠️ | Needs all owners; downstream may already rely on AGPL |
| GPL-3.0 → MIT | ⚠️ | Only for own code; grants already made stand |
| Anything → proprietary | ❌ | Released versions stay open forever |
| Anything → non-commercial | ⚠️ | Released versions remain commercially usable |

## Ten steps (MIT → AGPL-3.0)

### 1. Confirm ownership

```bash
git log --format='%an <%ae>' | sort -u
git shortlog -sne
```

Sole authorship: proceed. Other contributors: check for CLAs, or obtain written
consent and retain the records.

### 2. Obtain the official text

**Hand-copying, secondary sources, and translations are all prohibited.**

```bash
curl -sL https://api.github.com/licenses/agpl-3.0 \
  | python3 -c "import json,sys; print(json.load(sys.stdin)['body'])" > LICENSE

# or from the system
ls /usr/share/common-licenses/
```

**Verify**: the official AGPL-3.0 text is **34,523 bytes** with Unix line endings.

```bash
wc -c LICENSE
```

### 3. Replace LICENSE

```bash
git add LICENSE
git commit -m "chore: relicense from MIT to AGPL-3.0"
```

### 4. Update README

The README should state: the current license name and version; the principal rights
and obligations; a link to LICENSE; and the commercial licensing contact where
dual-licensing applies.

A single sentence stating that "this project uses AGPL-3.0" leaves the boundary
undefined.

### 5. Update source file headers

```bash
grep -rl "MIT License" --include='*.js' --include='*.ts' src/ \
  | xargs sed -i 's/MIT License/GNU Affero General Public License v3.0/g'
```

Only files owned by the project are modified; third-party code headers are left
untouched.

### 6. Update package metadata

```json
{ "license": "AGPL-3.0-only" }
```

SPDX identifiers are to be used. `AGPL-3.0-only` and `AGPL-3.0-or-later` have
different meanings, and the choice must be consistent with the LICENSE header.

### 7. Add supporting documents

| File | Purpose |
|---|---|
| `CONTRIBUTING.md` | State that a CLA is required |
| `CLA.md` | Preserve dual-licensing capability |
| `COMMERCIAL.md` | Commercial licensing entry point |
| `TRADEMARK.md` | Name protection |
| `CHANGELOG.md` | Record the migration |

### 8. Handle CLAs

Where existing contributors have no CLA, signatures must be obtained **before** new
contributions are accepted; otherwise the commercial path is permanently blocked.

### 9. Verify

```bash
gh api repos/OWNER/REPO --jq '.license'
# {"key":"agpl-3.0","name":"GNU Affero General Public License v3.0",...}
```

Where `license` is null, the text is incomplete or modified, the filename is not
`LICENSE`/`LICENSE.md`/`COPYING`, or a custom license unknown to GitHub has been used.

### 10. Notify downstream

Notification in Release Notes, README, and community channels should cover the reason,
the impact, the commercial contact, and the status of historical versions (unchanged).

## Prior grants cannot be revoked

```
commit A (MIT)     ── anyone may use that commit under MIT, forever
commit B (GPL-3.0) ── anyone may use that commit under GPL-3.0, forever
commit C (AGPL)    ── current
```

Any party may `git checkout` commit A and use that code under MIT. A grant already
made cannot be revoked.

### Implications

- Tightening does **not** retroactively stop existing users;
- It does stop **new** users from using **new** code under the old license;
- Where prospective customers examine the history, tightening has limited effect.

### Genuine tightening

The only route is rewriting history (`git filter-repo`) and force-pushing, which
breaks every downstream fork and reference, while already-distributed copies remain
valid. **This is not practical.**

## Contributor authorization

**With a CLA** containing relicense rights, the license can be changed unilaterally.
This is the core reason dual-licensed projects require a CLA.

**Without a CLA**, three options:
1. Obtain written consent from each contributor (safest, but contributors may be unreachable);
2. Relicense only the portions owned by the project (result: a mixed-license project, legally problematic);
3. Abandon the change (the realistic choice for many projects).

**Where a contributor is unreachable**: contact through GitHub, email, and social
media, retaining records of the attempts. Where the contribution is trivial (a typo
fix), the practical risk is low but the legal position remains imperfect; rewriting
that portion should be considered.

## Downstream impact

- **Already distributed versions**: unaffected.
- **Active forks**: retain the old license.
- **Dependents**: tightening may force them to switch dependencies, to open-source, or
  to purchase a license. Advance notice and a transition period are required.
- **Enterprise users**: may trigger a re-review of weeks, forced removal, or a
  commercial purchase.

## Checklist

- [ ] Ownership is clear
- [ ] `LICENSE` is the official text with the correct byte count
- [ ] GitHub `licenseInfo` is correct
- [ ] README has substantive licensing text
- [ ] Source headers updated
- [ ] Package metadata updated with SPDX identifiers
- [ ] Any translation is clearly marked unofficial and non-binding
- [ ] `CONTRIBUTING.md` states the CLA requirement
- [ ] `CLA.md` includes relicense rights
- [ ] `CHANGELOG.md` records the migration
- [ ] Downstream notified
- [ ] Commercial licensing entry point in place
- [ ] Historical version status documented

## Nine common mistakes

| Mistake | Consequence | Correct approach |
|---|---|---|
| Hand-copying the text, dropping paragraphs | GitHub cannot detect it; validity in doubt | Use the official API or system text |
| Replacing the project name inside the license text | **Tampering — invalid** | Never modify license text |
| Only writing one line in README | Undefined boundary | Attach the full LICENSE plus substantive text |
| Belief that prior grants can be revoked | Factually wrong | Prior grants are irrevocable |
| Relicensing with external contributors present | No authority; may be void | Resolve CLA or obtain consent first |
| Wrong SPDX identifier | Inconsistent declaration | Use `-only` or `-or-later` consistently |
| Using a model license for code | GitHub cannot detect it | Use an OSI-approved license |
| Forgetting package metadata | Tools read the wrong license | Update it |
| Not notifying downstream | Community backlash, broken dependents | Announce in advance |
