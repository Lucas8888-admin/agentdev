# SBOM Guide (English)

> Chinese original: [../sbom-guide.md](../sbom-guide.md).

## Why

Without an SBOM you cannot answer: what did we use, under what licenses, and are any
of them prohibited. "Probably a few hundred, mostly MIT" scores zero in due
diligence, audits, and litigation.

Uses: compliance audits, vulnerability response (Log4Shell-style), M&A due
diligence, customer questionnaires, tender documents, supply chain security.

## Formats

| Format | Standard | Notes | Recommended |
|---|---|---|---|
| **CycloneDX** | OWASP | Lightweight, JSON/XML, good ecosystem | **Default choice** |
| **SPDX** | Linux Foundation | ISO/IEC 5962 | When ISO certification is needed |
| **SWID** | ISO/IEC 19770-2 | Tag-based | Commercial software distribution |

### Minimal CycloneDX example

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "metadata": {
    "timestamp": "2026-12-09T17:00:00Z",
    "component": {"type": "application", "name": "my-project", "version": "1.2.3"}
  },
  "components": [
    {
      "type": "library",
      "name": "lodash",
      "version": "4.17.21",
      "purl": "pkg:npm/lodash@4.17.21",
      "licenses": [{"license": {"id": "MIT"}}]
    }
  ]
}
```

Key fields: `licenses[].license.id` (SPDX identifier), `purl`, exact `version`.

## Tools

| Tool | Scope | Notes |
|---|---|---|
| **syft** | Multi-language, images, filesystems | **First choice** — single binary |
| **cdxgen** | Multi-language, images | Official CycloneDX generator |
| **trivy** | Images, filesystems, SBOM | Also does vulnerability scanning |
| **grype** | SBOM-based | Vulnerability scanning |

```bash
curl -sSfL https://raw.githubusercontent.com/anchore/syft/main/install.sh | sh -s -- -b ~/.local/bin
syft dir:. -o cyclonedx-json=sbom.json
syft registry:ghcr.io/org/app:1.2.3 -o cyclonedx-json=sbom.json
```

## Per language

| Language | Command | Note |
|---|---|---|
| Node.js | `npx @cyclonedx/cyclonedx-npm` | `package-lock.json` must be committed |
| Python | `cyclonedx-py environment` | Pin versions with `==` |
| Go | `go version -m ./binary` | Dependency info is compiled in |
| Java | `mvn cyclonedx:makeAggregateBom` | or the Gradle plugin |
| Rust | `cargo cyclonedx` | — |
| C/C++ | `syft dir:.` + `dpkg-query -W` | Hardest; no standard dependency management |
| Containers | `syft registry:...` | **Generate from the final image**, not the source tree |

## What an SBOM should contain

Minimum:
- [ ] Component name
- [ ] Exact version
- [ ] License (SPDX identifier)
- [ ] Package identifier (purl or CPE)
- [ ] Dependency relationships

Advanced:
- [ ] Hashes
- [ ] Source repository
- [ ] Direct vs transitive
- [ ] Known vulnerabilities (CycloneDX `vulnerabilities` field)

### Common gaps

| Gap | Consequence |
|---|---|
| No license field | Cannot assess compliance |
| Version as a range | Cannot determine the actual version |
| Direct dependencies only | Misses ~90% of transitive dependencies |
| Generated from source, not image | Does not match what is distributed |
| System libraries missing | Missing C/C++ dependencies |

## CI integration

```yaml
- name: Install syft
  uses: anchore/sbom-action/download-syft@v0

- name: Generate SBOM
  run: syft dir:. -o cyclonedx-json=sbom.json

- name: Check denied licenses
  run: |
    set -e
    deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC'
    if jq -r '.components[]?.licenses[]?.license.id // empty' sbom.json | grep -E "$deny"; then
      echo "::error::denied license"; exit 1
    fi

- name: Upload
  uses: actions/upload-artifact@v4
  with: {name: sbom, path: sbom.json}
```

## Retention

| Item | Period |
|---|---|
| SBOM per release | Product lifetime + 3 years |
| Source package | Same |
| Build environment snapshot | Same |
| Assessment records | Same |

```
artifacts/
└── v1.2.3/
    ├── sbom.json
    ├── source-1.2.3.tar.gz
    ├── source-1.2.3.tar.gz.sha256
    ├── build-manifest.json
    └── compliance-record.md
```

**Do not rely on CI artifact storage** — it typically expires in 90 days.

## FAQ

**How detailed?** Enough to answer "what version, what license". Not per-file.

**Include dev dependencies?** Production dependencies for the artifact; all
dependencies for the source package. Generate both.

**System libraries?** Container scanning includes them. Bare-metal deployments need
manual `dpkg -l` / `rpm -qa` records.

**Does an SBOM leak trade secrets?** It lists component names and versions only, not
your code. It may reveal your stack — sensitive projects can share a trimmed version
with customers only.

**`NOASSERTION`?** Investigate each one. If unknown, treat as all rights reserved —
unusable.

**Multiple licenses?** List all. Multiple licenses usually mean OR or AND; express it
in the `expression` field.

**Commit the SBOM to git?** Not necessary and it bloats the repo. Use CI artifacts or
release attachments.

**How often?** Every release; weekly for trend monitoring.
