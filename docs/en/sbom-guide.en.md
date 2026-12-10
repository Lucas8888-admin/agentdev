# SBOM Guide (English)

> Chinese original: [../sbom-guide.md](../sbom-guide.md).

## Why

In the absence of an SBOM, an organization cannot determine which components it used, under
which licenses they were used, and whether any of them is prohibited. An answer such as
"probably a few hundred, mostly MIT" carries no weight in due diligence, audits, or
litigation.

Typical uses: compliance audits, vulnerability response of the Log4Shell type, M&A due
diligence, customer questionnaires, tender documents, and supply chain security.

## Formats

| Format | Standard | Notes | Recommended |
|---|---|---|---|
| **CycloneDX** | OWASP | Lightweight, JSON/XML, good ecosystem | **Default choice** |
| **SPDX** | Linux Foundation | ISO/IEC 5962 | Where ISO certification is required |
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

The key fields are `licenses[].license.id` (the SPDX identifier), `purl`, and an exact
`version`.

## Tools

| Tool | Scope | Notes |
|---|---|---|
| **syft** | Multi-language, images, filesystems | **First choice**; a single binary |
| **cdxgen** | Multi-language, images | Official CycloneDX generator |
| **trivy** | Images, filesystems, SBOM | Also performs vulnerability scanning |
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
| Go | `go version -m ./binary` | Dependency information is compiled in |
| Java | `mvn cyclonedx:makeAggregateBom` | or the Gradle plugin |
| Rust | `cargo cyclonedx` | — |
| C/C++ | `syft dir:.` + `dpkg-query -W` | Hardest; no standard dependency management |
| Containers | `syft registry:...` | **Generated from the final image**, not the source tree |

## Required SBOM content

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
| No license field | Compliance cannot be assessed |
| Version as a range | The actual version cannot be determined |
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

CI artifact storage is not to be relied upon as the sole repository, since it typically
expires after 90 days.

## FAQ

**How detailed should the SBOM be?** The level of detail must suffice to answer the
questions of which version and which license are involved. Per-file granularity is not
required.

**Are development dependencies included?** Production dependencies are recorded for the
artifact and all dependencies for the source package. Both are generated.

**Are system libraries included?** Container scanning includes them. Bare-metal deployments
require manual `dpkg -l` / `rpm -qa` records.

**Does an SBOM leak trade secrets?** It lists component names and versions only, not the
organization's own code. It may reveal the technology stack, so sensitive projects can
share a trimmed version with customers only.

**What is to be done with `NOASSERTION`?** Each occurrence is investigated. Where the
license remains unknown, the component is treated as all rights reserved, and therefore
unusable.

**How are multiple licenses represented?** All of them are listed. Multiple licenses
usually denote OR or AND, which is expressed in the `expression` field.

**Should the SBOM be committed to git?** This is not necessary, and it increases the size
of the repository. CI artifacts or release attachments are used instead.

**How often is the SBOM generated?** At every release, and weekly for trend monitoring.
