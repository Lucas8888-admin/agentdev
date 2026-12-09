# SBOM Policy (English)

> Chinese original: [../sbom-policy.md](../sbom-policy.md).

## Purpose

Ensure the company can always answer: what third-party components do we use; under what
licenses; are any prohibited; and which products are affected when a CVE drops.

## Scope

Externally distributed software; network services; custom development delivered to
customers; embedded firmware; internal systems containing copyleft components.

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
| `components[].version` | **Exact version**, not a range | Cannot determine the actual version |
| `components[].licenses[].license.id` | SPDX identifier | Cannot assess compliance |
| `components[].purl` | Package identifier | Cannot correlate with vulnerability databases |
| `dependencies` | Relationships | Cannot scope impact |

### Forbidden values

- Empty `licenses`
- `license.id` of `NOASSERTION`
- Range expressions in `version` (e.g. `^1.2.0`)

**Any of these makes the SBOM non-compliant.**

### Coverage

Generate from the **final artifact** (image, binary, firmware), not from the source
tree. Include transitive dependencies and system libraries (container scanning includes
them; bare-metal deployments need manual records).

## Generation

Required at: every release; any dependency addition or upgrade; base image changes;
build process changes. Recommended weekly during active development.

Tools: `syft` as the universal fallback; `@cyclonedx/cyclonedx-npm` for Node;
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

Retention: product lifetime + 3 years. Commercial license agreements: permanent.

**Never rely solely on CI artifact storage** — it typically expires in 90 days.

## Usage

**Compliance**: diff the SBOM before each release to identify new copyleft components;
require an assessment record for each; quarterly spot-check the SBOM against actual artifacts.

**Security**: locate affected products within 24 hours of a CVE; regenerate after fixes;
check for license changes before upgrading.

**External disclosure**: full SBOM to customers on request and to auditors; a trimmed
version otherwise. Note that AGPL requires the **Corresponding Source**, not an SBOM —
sharing an SBOM is a commercial choice, not a legal obligation.

## Responsibilities

| Role | Duty |
|---|---|
| Engineering | Generate the SBOM; keep builds reproducible |
| Security | Correlate with vulnerability databases; respond to CVEs |
| Legal | Review licenses; assess compliance |
| Ops | Archive, back up, keep available |
| Compliance officer | Validate, spot-check, maintain the inventory |

## Violations

| Situation | Handling |
|---|---|
| Release without an SBOM | Generate and re-release |
| Denied license present | Replace the component or start the exemption process |
| SBOM inconsistent with reality | Regenerate and audit the cause |
| SBOM older than 90 days | Update within the deadline |
