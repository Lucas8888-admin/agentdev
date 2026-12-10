# SBOM Policy (English)

> Chinese original: [../sbom-policy.md](../sbom-policy.md).

## Purpose

This policy ensures that the company can determine, at any time, which third-party
components it uses, under which licenses those components are used, whether any of them is
prohibited, and which products are affected when a CVE is published.

## Scope

This policy applies to externally distributed software, to network services, to custom
development delivered to customers, to embedded firmware, and to internal systems that
contain copyleft components.

## Format

| Item | Requirement |
|---|---|
| Format | CycloneDX JSON (default) or SPDX JSON |
| Version | CycloneDX ≥ 1.5; SPDX ≥ 2.3 |
| Encoding | UTF-8 |
| Filename | `sbom-<product>-<version>-<date>.json` |

## Required content

| Field | Note | If missing |
|---|---|---|
| `components[].name` | Component name | Cannot be identified |
| `components[].version` | Exact version, not a range | The actual version cannot be determined |
| `components[].licenses[].license.id` | SPDX identifier | Compliance cannot be assessed |
| `components[].purl` | Package identifier | Cannot be correlated with vulnerability databases |
| `dependencies` | Relationships | The impact scope cannot be determined |

### Forbidden values

- An empty `licenses` array
- A `license.id` of `NOASSERTION`
- Range expressions in `version` (e.g. `^1.2.0`)

The presence of any of these values renders the SBOM non-compliant.

### Coverage

The SBOM is generated from the final artifact (image, binary, or firmware), not from the
source tree. Transitive dependencies and system libraries are included: container scanning
captures them, whereas bare-metal deployments require manual records.

## Generation

Generation is required at every release, on any addition or upgrade of a dependency, on
changes to the base image, and on changes to the build process. Weekly generation is
recommended during active development.

Tools: `syft` serves as the universal fallback; `@cyclonedx/cyclonedx-npm` for Node;
`cyclonedx-py` for Python; `cyclonedx-maven-plugin` for Java; `cargo-cyclonedx` for Rust.

## Validation

```bash
deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC|NOASSERTION'
jq -r '.components[]?.licenses[]?.license.id // empty' sbom.json | grep -E "$deny" && exit 1
n=$(jq '[.components[]? | select((.licenses // []) | length == 0)] | length' sbom.json)
[ "$n" -eq 0 ] || exit 1
jq -r '.components[]?.version // empty' sbom.json | grep -E '[\^~><=*]' && exit 1
```

All four checks must pass.

## Archiving

```
artifacts/
└── <product>/
    └── <version>/
        ├── sbom.json
        ├── sbom.json.sha256
        ├── source-<version>.tar.gz
        ├── source-<version>.tar.gz.sha256
        ├── build-manifest.json
        ├── vulnerability-report.json
        └── compliance-record.md
```

Retention: the product lifetime plus 3 years. For commercial license agreements: permanent.

CI artifact storage is not to be relied upon as the sole repository, since it typically
expires after 90 days.

## Usage

**Compliance**: the SBOM is diffed before each release in order to identify new copyleft
components; an assessment record is required for each such component; and the SBOM is
spot-checked against the actual artifacts every quarter.

**Security**: affected products are located within 24 hours of a CVE; the SBOM is
regenerated after fixes; license changes are checked before an upgrade.

**External disclosure**: the full SBOM is provided to customers on request and to auditors;
a trimmed version is provided otherwise. AGPL requires the Corresponding Source, not an
SBOM; the sharing of an SBOM is a commercial choice rather than a legal obligation.

## Responsibilities

| Role | Duty |
|---|---|
| Engineering | Generate the SBOM; keep builds reproducible |
| Security | Correlate with vulnerability databases; respond to CVEs |
| Legal | Review licenses; assess compliance |
| Ops | Archive, back up, and keep available |
| Compliance officer | Validate, spot-check, and maintain the inventory |

## Violations

| Situation | Handling |
|---|---|
| Release without an SBOM | Generate the SBOM and re-release |
| Denied license present | Replace the component or initiate the exemption process |
| SBOM inconsistent with reality | Regenerate it and audit the cause |
| SBOM older than 90 days | Update it within the deadline |
