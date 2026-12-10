# Release Process Compliance (English)

> Chinese original: [../release-process.md](../release-process.md).

## The release stage as the decisive point

Obligations are triggered almost exclusively by **distribution** and by **offering a
service**, that is, by releasing.

```
development: no obligations (internal modification)
    ↓
release: obligations trigger ← the only point requiring strict checks
    ↓
runtime: continuing obligations (Section 13 source must stay available)
```

## Pipeline

```
pre-commit   → developer self-check on new dependency licenses
CI gate      → license scan, SBOM generation, secret scan
build        → reproducible artifacts
source pack  → Corresponding Source, build scripts, change notes
release      → publish artifacts + source + notices together
post-release → link monitoring, SBOM archiving, records
```

## Stage 1: pre-commit

For each new or upgraded dependency, three questions are to be answered:

1. **What is the license?** The SPDX identifier is to be stated in the PR.
2. **Is it AGPL-3.0 compatible?** See [licensing-matrix.en.md](licensing-matrix.en.md).
3. **Why is it needed?** Whether the standard library or an existing dependency can serve
   the same purpose is to be considered.

### Fixed PR template section

```markdown
## Dependency changes

- [ ] This PR adds/upgrades no dependencies
- [ ] Or:

| Package | Version | License | Purpose | Why no alternative |
|---|---|---|---|---|
```

**PRs without this table are not reviewed**, which is far cheaper than post-hoc scanning.

## Stage 2: CI gate

| Check | Tool | On failure |
|---|---|---|
| License scan | `syft` + allowlist | Block merge |
| SBOM generation | `syft` / `cdxgen` | Block release |
| Secret scan | `gitleaks` / `trufflehog` | Block merge |
| LICENSE consistency | custom script | Block merge |

### Policy file

```yaml
allow: [MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, MPL-2.0, LGPL-3.0, AGPL-3.0]
review: [LGPL-2.1, EPL-2.0, GPL-2.0-or-later]
deny: [GPL-2.0-only, CDDL-1.0, SSPL-1.0, Elastic-2.0, BUSL-1.1, CC-BY-NC-4.0, NOASSERTION, '']
```

`NOASSERTION` and empty values **must** be denied: no license means all rights reserved.

### Gate script

```bash
#!/usr/bin/env bash
set -euo pipefail

syft dir:. -o cyclonedx-json=sbom.json -q

deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC|NOASSERTION'
if jq -r '.components[]?.licenses[]?.license.id // empty' sbom.json | grep -E "$deny"; then
  echo "::error::denied license found"; exit 1
fi

test -f LICENSE || { echo "::error::missing LICENSE"; exit 1; }
head -5 LICENSE | grep -qi "GNU AFFERO GENERAL PUBLIC LICENSE" || { echo "::error::LICENSE is not AGPL-3.0"; exit 1; }

n=$(jq '[.components[]? | select((.licenses // []) | length == 0)] | length' sbom.json)
[ "$n" -eq 0 ] || { echo "::error::$n components without a license"; exit 1; }
```

## Stage 3: build

Reproducibility is required: the Corresponding Source must be able to produce that
binary. Minimum requirements:

- [ ] Base images pinned by digest (never `:latest`)
- [ ] Dependency versions locked (lockfiles committed)
- [ ] Build environment recorded (compiler and system library versions)
- [ ] Reproducible output (or at least functionally equivalent)

```dockerfile
FROM node:22.11.0-bookworm-slim@sha256:xxxxx   # ✅
# FROM node:latest                             # ❌
```

### Build manifest

```json
{
  "version": "1.2.3",
  "commit": "abc1234",
  "built_at": "2026-12-09T17:00:00+08:00",
  "builder": "github-actions/ubuntu-22.04",
  "artifacts": [{"name": "app-linux-amd64.tar.gz", "sha256": "..."}],
  "sbom": "sbom-1.2.3.json",
  "corresponding_source": "source-1.2.3.tar.gz"
}
```

## Stage 4: source package

```
source-1.2.3/
├── src/                  all source
├── build/                build scripts
├── scripts/              generators and helpers
├── config/               build configuration
├── third_party/          dependencies and their licenses
├── LICENSE               full license text
├── CHANGES.md            change notes
├── BUILD.md              how to produce this binary
└── DEPENDENCIES.md       dependency list with licenses
```

### Packaging script

```bash
#!/usr/bin/env bash
set -euo pipefail
VERSION="$1"
git archive --format=tar.gz --prefix="source-${VERSION}/" -o "source-${VERSION}.tar.gz" HEAD
sha256sum "source-${VERSION}.tar.gz" > "source-${VERSION}.tar.gz.sha256"
```

### Verification

The package is to be unpacked and `BUILD.md` followed once before release. **An
unverified source package is not a source package.**

## Stage 5: release

| Artifact | Location | Requirement |
|---|---|---|
| Binary / image | release page / registry | — |
| Source package | **same release page** | No login, free |
| SBOM | same release page | Machine-readable |

### Release notes template

```markdown
## v1.2.3

### Changes
- ...

### Compliance
- This release contains software licensed under AGPL-3.0
- Complete Corresponding Source: `source-1.2.3.tar.gz` (attached)
- Build instructions: `BUILD.md` inside the source package
- SBOM: `sbom-1.2.3.json` (attached)
- Full license: LICENSE
- This program is distributed WITHOUT ANY WARRANTY
```

### Web service release

- [ ] Source link on login page / About page
- [ ] Link points to **this version's** source
- [ ] Link tested and reachable
- [ ] Copyright and no-warranty notices present

## Stage 6: post-release

| Action | Frequency |
|---|---|
| Source link availability monitoring | Real-time, every 5 minutes |
| SBOM archiving | Every release |
| Source package archiving | Every release, ≥ 3 years |
| Compliance record review | Every 6 months |

**The most common failure**: the source page is shipped at launch and returns 404 six
months later after a site refactor. **Continuous monitoring is required.**

## Three-tier gating

| Tier | Trigger | Checks | Failure |
|---|---|---|---|
| **L1 commit** | Every push | Secret scan, LICENSE present | Block merge |
| **L2 build** | PR / merge | License scan, SBOM | Block merge |
| **L3 release** | Tag / release | Source package integrity, reproducible build, link availability | **Block release** |

L1 and L2 may be lenient. **L3 must be strict**: once released, the obligation exists.

## Hotfixes

Hotfixes must pass the full L3 gate. **Urgency is not a ground for omitting compliance
checks**: emergency releases are precisely the occasion on which source packages are
forgotten.

## Procedure when a problem is found

1. Further distribution is stopped immediately;
2. The impact is scoped (which versions, which customers);
3. If cured within **30 days**, Section 8 provides permanent reinstatement;
4. If open-sourcing is impossible, commercial licensing is to be contacted;
5. The handling is recorded (audit trail).
