# Compliance Metrics (English)

> Chinese original: [../metrics.md](../metrics.md).

## Four layers

```
L1 Outcome  — what state are we in now
L2 Process  — is the process being executed
L3 Capability — can we execute it
L4 Risk     — what latent problems exist
```

## L1: outcome metrics

| ID | Metric | Definition | Target |
|---|---|---|---|
| M1 | Denied-license components | Count of D-class components in the SBOM | **0** |
| M2 | Unlicensed components | Count with empty license or `NOASSERTION` | **0** |
| M3 | Copyleft coverage | Copyleft components with an assessment / total copyleft components | **100%** |
| M4 | Source link availability | Reachable endpoints (HTTP 200, no login) / total endpoints | **100%** |
| M5 | Source-binary consistency | Sampled releases whose source package rebuilds an equivalent artifact | **≥ 90%** |
| M6 | LICENSE attachment rate | Sampled release packages containing `LICENSE` | **100%** |

**M1 is the only veto metric.**

## L2: process metrics

| ID | Metric | Definition | Target |
|---|---|---|---|
| M7 | SBOM freshness | Days since the latest SBOM | **≤ 30 days** (active), ≤ 90 (maintained) |
| M8 | Pre-release check rate | Releases with a check record / total releases | **100%** |
| M9 | PR dependency disclosure rate | PRs with a completed dependency table / PRs changing dependencies | **≥ 95%** |
| M10 | CI blocks | Number of PRs blocked by the license check | A lower count is not better: **zero may indicate a failing gate** |
| M11 | Mean remediation time | Days from discovery to completion | **≤ 14 days** (P1), ≤ 3 (P0) |
| M12 | Vendor SBOM rate | Vendors providing an SBOM / software vendors | **≥ 90%** |

## L3: capability metrics

| ID | Metric | Definition | Target |
|---|---|---|---|
| M13 | Automation coverage | Repos with a CI license check / total repos | **100%** |
| M14 | Owner coverage | Product lines with a named owner / total | **100%** |
| M15 | Training coverage | Engineers trained in the last 12 months / total engineers | **≥ 90%** |
| M16 | Assessment completeness | Records with all fields (basis, architecture, conclusion, signature, review date) / total | **≥ 95%** |
| M17 | Archive completeness | Releases with a full archive (SBOM + source + build notes + record) / total | **100%** |

## L4: risk metrics

| ID | Metric | Definition | Target |
|---|---|---|---|
| M18 | High-severity vulnerable components | SBOM components with unfixed high-severity CVEs | **0** |
| M19 | Archived dependencies | Dependencies no longer maintained upstream | **≤ 5**, each with a disposition |
| M20 | License-change risk | Dependencies that changed license in the last 12 months | Track, no hard target |
| M21 | Contract conflicts | Customer/supplier contracts conflicting with AGPL obligations | **0** |
| M22 | Unclosed issues | Log items past their deadline | **0** |

## Collection

### Automated
- M1, M2: SBOM with `jq`
- M4: monitoring API
- M7: file timestamps
- M13: repository config scan
- M18: trivy/grype

### Semi-automated
- M3, M16: directory scan plus field checks
- M8, M17: release records
- M12, M19: inventory review

### Manual
- M5, M6: quarterly sampling
- M10: CI log review
- M11, M22: issue log
- M15: training records
- M21: contract review

```bash
#!/usr/bin/env bash
set -euo pipefail
sbom="${1:-sbom.json}"
deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC'
m1=$(jq -r --arg d "$deny" \
  '[.components[]? | select(.licenses[]?.license.id // "" | test($d))] | length' "$sbom")
m2=$(jq '[.components[]? | select((.licenses // []) | length == 0)] | length' "$sbom")
echo "M1 denied-license components: $m1"
echo "M2 unlicensed components:     $m2"
echo "total components:             $(jq '.components | length' "$sbom")"
```

## Dashboard layout

```
┌──────────────────────────────────────────────────────┐
│ Open Source Compliance Dashboard     updated 2026-12-09
├──────────────────────────────────────────────────────┤
│ Red lines                                            │
│   Denied-license components    0    ✅               │
│   Unlicensed components        0    ✅               │
│   Source link availability   100%   ✅               │
├──────────────────────────────────────────────────────┤
│ Health                                               │
│   SBOM freshness            12 days ✅               │
│   Copyleft coverage           87%   ⚠️ 2 unassessed   │
│   Assessment completeness     92%   ⚠️               │
├──────────────────────────────────────────────────────┤
│ Trend (6 months)                                     │
│   Denied     3 → 2 → 1 → 0 → 0 → 0                   │
│   Coverage  60 → 70 → 78 → 82 → 85 → 87              │
├──────────────────────────────────────────────────────┤
│ Actions                                              │
│   · Assess 2 copyleft components (owner A)           │
│   · Fix 3 records missing fields (owner B)           │
└──────────────────────────────────────────────────────┘
```

**Layout principle**: red lines at the top, trends in the middle, actions at the bottom.

## Annual targets

### Year 1

| Metric | 6 months | 12 months |
|---|---|---|
| M1 denied | 0 | 0 |
| M2 unlicensed | ≤ 5 | 0 |
| M3 copyleft coverage | 60% | 100% |
| M4 link availability | 90% | 100% |
| M7 SBOM freshness | 90 days | 30 days |
| M13 automation | 50% | 100% |
| M15 training | 60% | 90% |

### Year 2
The emphasis shifts from attaining the targets to sustaining them: red lines remain at
zero, health metrics remain stable, trends remain flat.

## FAQ

**Is the metric count excessive?** Begin with M1, M2, M4 and M7, which cover 80% of the
risk.

**Is M10 = 0 a favourable result?** Not necessarily; the gate may not be working. The
proportion of blocked PRs that were subsequently remediated is to be examined.

**Do small teams require all of these metrics?** No. Only M1, M4 and M7 need be tracked.

**Do metrics encourage gaming?** Where they are used to evaluate individuals, yes.
**They are to be used to identify trends.** The purpose is to be stated explicitly.

**At what frequency are metrics collected?** Red lines in real time (alerting); the
remainder monthly.
