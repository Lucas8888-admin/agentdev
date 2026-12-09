# License Migration Guide (English)

> This project went MIT → GPL-3.0 → AGPL-3.0. Chinese original:
> [../migration-guide.md](../migration-guide.md). Not legal advice.

## Three things to settle first

### 1. Can you change it unilaterally?

Only the copyright owner (or someone with authorization from all owners) can.

| Situation | Can change alone? |
|---|---|
| You are the only contributor | ✅ |
| External contributors who signed a CLA with relicense rights | ✅ |
| External contributors without a CLA | ❌ need each one's consent |
| Work made for hire, company owns it | ⚠️ need company authorization |

**This is the most common failure point.** Many projects try to relicense after
accumulating dozens of contributors and discover they cannot.

### 2. Tighten or loosen?

| Direction | Feasibility |
|---|---|
| Loosen (GPL → MIT) | ✅ You can waive your own rights |
| Tighten (MIT → GPL) | ⚠️ Needs all owners' consent; **prior grants cannot be revoked** |
| Same family (GPL → AGPL) | ⚠️ Same as above |

### 3. What problem are you solving?

| Problem | Solution |
|---|---|
| Companies take it and sell a rebrand | Tighten to GPL/AGPL |
| Closed-source SaaS free-riding | **AGPL** |
| Enterprise policy rejects AGPL | Stay permissive, monetize via commercial license |
| Want revenue without open-sourcing | Dual license (AGPL + commercial) |
| Want to prohibit commercial use | PolyForm Noncommercial (not open source) |

**Define the problem before choosing the license.**

## Direction matrix

| From → To | Feasible | Note |
|---|---|---|
| MIT → Apache-2.0 | ✅ | Add NOTICE and patent terms |
| MIT → GPL-3.0 | ✅ | Historical versions stay MIT |
| MIT → AGPL-3.0 | ✅ | Same |
| GPL-3.0 → AGPL-3.0 | ✅ | Section 13 permits |
| AGPL-3.0 → GPL-3.0 | ⚠️ | Needs all owners; downstream may already rely on AGPL |
| GPL-3.0 → MIT | ⚠️ | Only for your own code; grants already made stand |
| Anything → proprietary | ❌ | Released versions stay open forever |
| Anything → non-commercial | ⚠️ | Released versions remain commercially usable |

## Ten steps (MIT → AGPL-3.0)

### 1. Confirm ownership

```bash
git log --format='%an <%ae>' | sort -u
git shortlog -sne
```

Only you → proceed. Others → check for CLAs or obtain written consent and keep records.

### 2. Obtain the official text

**Never hand-copy, never use a secondary source, never use a translation.**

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

State: current license name and version; main rights and obligations; a link to
LICENSE; commercial licensing contact if dual-licensing.

Do not just write "this project uses AGPL-3.0" — that leaves the boundary undefined.

### 5. Update source file headers

```bash
grep -rl "MIT License" --include='*.js' --include='*.ts' src/ \
  | xargs sed -i 's/MIT License/GNU Affero General Public License v3.0/g'
```

Only touch your own files, not third-party code headers.

### 6. Update package metadata

```json
{ "license": "AGPL-3.0-only" }
```

Use SPDX identifiers. `AGPL-3.0-only` and `AGPL-3.0-or-later` mean different things —
keep them consistent with the LICENSE header.

### 7. Add supporting documents

| File | Purpose |
|---|---|
| `CONTRIBUTING.md` | State that a CLA is required |
| `CLA.md` | Preserve dual-licensing capability |
| `COMMERCIAL.md` | Commercial licensing entry point |
| `TRADEMARK.md` | Name protection |
| `CHANGELOG.md` | Record the migration |

### 8. Handle CLAs

If there are existing contributors without CLAs, get signatures **before** accepting
new contributions, or the commercial path is permanently blocked.

### 9. Verify

```bash
gh api repos/OWNER/REPO --jq '.license'
# {"key":"agpl-3.0","name":"GNU Affero General Public License v3.0",...}
```

If `license` is null: the text is incomplete or modified; the filename is not
`LICENSE`/`LICENSE.md`/`COPYING`; or you used a custom license GitHub doesn't know.

### 10. Notify downstream

Announce in Release Notes, README, and community channels: the reason, the impact,
the commercial contact, and the status of historical versions (unchanged).

## Prior grants cannot be revoked

```
commit A (MIT)     ── anyone may use that commit under MIT, forever
commit B (GPL-3.0) ── anyone may use that commit under GPL-3.0, forever
commit C (AGPL)    ── current
```

Anyone can `git checkout` commit A and use that code under MIT. You cannot revoke
a grant already made.

### What this means

- Tightening does **not** retroactively stop existing users;
- It does stop **new** users from using **new** code under the old license;
- If your target customers dig through history, tightening has limited effect.

### To truly tighten

Only rewriting history (`git filter-repo`) and force-pushing — which breaks every
downstream fork and reference, while already-distributed copies remain valid.
**Not practical.**

## Contributor authorization

**With a CLA** containing relicense rights, you can change the license unilaterally.
This is the core reason dual-licensed projects require a CLA.

**Without a CLA**, three options:
1. Obtain written consent from each contributor (safest, but contributors may be unreachable);
2. Relicense only your own portions (result: a mixed-license project, legally messy);
3. Abandon the change (the realistic choice for many projects).

**If a contributor is unreachable**: try GitHub, email, and social media, keep
records of the attempts. If the contribution is trivial (a typo fix), practical risk
is low but legally imperfect. Consider rewriting that portion.

## Downstream impact

- **Already distributed versions**: unaffected.
- **Active forks**: keep the old license.
- **Dependents**: tightening may force them to switch dependencies, open-source, or
  buy a license. Announce in advance and allow a transition period.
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
| Hand-copying the text, dropping paragraphs | GitHub can't detect it; validity in doubt | Use the official API or system text |
| Replacing the project name inside the license text | **Tampering — invalid** | Never modify license text |
| Only writing one line in README | Undefined boundary | Attach the full LICENSE plus substantive text |
| Believing you can revoke prior grants | Factually wrong | Prior grants are irrevocable |
| Relicensing with external contributors present | No authority; may be void | Resolve CLA or obtain consent first |
| Wrong SPDX identifier | Inconsistent declaration | Use `-only` or `-or-later` consistently |
| Using a model license for code | GitHub can't detect it | Use an OSI-approved license |
| Forgetting package metadata | Tools read the wrong license | Update it |
| Not notifying downstream | Community backlash, broken dependents | Announce in advance |
