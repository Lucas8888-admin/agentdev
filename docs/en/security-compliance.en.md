# Security and Compliance Intersections (English)

> Chinese original: [../security-compliance.md](../security-compliance.md).

## Two distinct tracks

| Dimension | Open source compliance | Supply chain security |
|---|---|---|
| Focus | Legal obligations | Code defects |
| Question | Whether a license is being violated | Whether known vulnerabilities exist |
| Evidence | SBOM + assessment records | SBOM + vulnerability reports |
| Failure | Shutdown, damages, forced open-sourcing | Data breach, outage |
| Owner | Legal + architecture | Security + operations |

**Both tracks draw on the same SBOM**, which constitutes the highest-leverage integration point.

## Intersection 1: SBOM

A single artifact serves two purposes: `licenses` for compliance; `purl` + `version` for
vulnerability correlation.

| Practice | Benefit |
|---|---|
| Generate an SBOM per release | Shared by both teams |
| Store it centrally | No regeneration during audits |
| Attach a vulnerability report | One package answers both questions |
| Populate CycloneDX `vulnerabilities` | Combined view |

## Intersection 2: vulnerability disclosure

**Conflict**: security favours prompt publication; legal is concerned that disclosure
increases liability.

**Balance**: fix first, then disclose; allow downstream 30–90 days; state the fixed
version; disclaim honestly (Sections 15–16 already disclaim warranty).

AGPL does not require disclosure of vulnerabilities. Where an affected version has been
**distributed**, however, recipients are to be notified and a fix released, as a new
distribution that fulfils source obligations.

## Intersection 3: dependency upgrades

**Conflict**: security demands a 24-hour upgrade; legal discovers that the new version
has changed license (MIT → SSPL).

```
1. Scanner finds a vulnerability
2. Find the fixed version
3. 【Critical】Check whether the license changed
   ├─ Unchanged → upgrade
   └─ Changed → license review: find an alternative, backport the patch, or obtain a commercial license
4. Regenerate the SBOM
```

Real-world examples: MongoDB (AGPL → SSPL), Elasticsearch (Apache → Elastic →
AGPL), Redis (BSD → RSAL/SSPL → AGPL), HashiCorp (MPL → BUSL).

**Conclusion**: licenses are to be verified before upgrading. Tooling should report both
vulnerabilities and license changes.

| Strategy | Pro | Con |
|---|---|---|
| Fully pinned | Controllable | Misses security fixes |
| Auto-upgrade patches | Timely | May introduce license changes |
| **Pin + periodic review** | Balanced | Needs process |

## Intersection 4: license changes upstream

| Change | Handling |
|---|---|
| Loosened (GPL → MIT) | Continue, or remain on the earlier version |
| Tightened (MIT → SSPL) | **Remain on the last permissive version**, self-maintained |
| Becomes non-open-source | Evaluate whether to fork |
| Added terms | Check whether they constitute "further restrictions" |

Forking an abandoned version transfers security maintenance to the forking party, which
must still comply with the license in force at that time. The arrangement is **not free
of charge**: long-term cost is to be included.

The license history of each dependency is to be recorded:

```yaml
some-lib:
  - version: 1.x
    license: MIT
  - version: 2.0
    license: SSPL     # change point
    action: pinned at 1.9.x, self-maintained
```

## Intersection 5: deprecation and archiving

| Situation | Risk | Handling |
|---|---|---|
| Archived, no vulnerabilities | Medium | Continue, record the risk |
| Archived with vulnerabilities | High | Replace or fork and maintain |
| Archived and license tightened | High | Pin the old version |

```
Upstream archived
├─ Alternative available?
│   ├─ Yes → assess migration cost → migrate
│   └─ No → self-maintain (fork)
└─ Vulnerabilities?
    ├─ Yes → prioritize replacement
    └─ No → continue, review periodically
```

**Self-maintained forks still carry obligations**: the original license is to be
preserved, and AGPL duties are to be fulfilled where the original is AGPL.

## Unified pipeline

```
Commit
├─ Secret scan
└─ License annotation for new dependencies

Build
├─ SBOM generation
├─ License allowlist check
└─ Vulnerability scan

Release
├─ SBOM archive
├─ Vulnerability report archive
├─ Source package generation
└─ Compliance assessment record

Runtime
├─ Source link availability monitoring
└─ New-CVE alerting (SBOM-based)
```

| Question | Material | Owner |
|---|---|---|
| Which components are in use? | SBOM | Security |
| What licenses? | SBOM | Legal |
| Any denied licenses? | SBOM + policy | Legal |
| Any known vulnerabilities? | SBOM + vuln DB | Security |
| Are obligations fulfilled? | Assessment + source package | Legal + architecture |
| Are vulnerabilities fixed? | Scan report + upgrade log | Security |

## Four common conflicts

### 1. Security upgrade requirement and legal objection
Cause: the new version changed license. Resolution, in that order: backport the patch,
identify a license-compatible alternative, or acquire a license.

### 2. Open-sourcing proposal and security concern about exposure
Security does not depend on source secrecy (Kerckhoffs's principle). Nevertheless:
hardcoded secrets are to be scanned for first; internal addresses and accounts are to be
removed; unfixed vulnerability details are not to be published.

### 3. Exposure of the technology stack through the SBOM
A trimmed version is to be provided externally (only components with disclosure
obligations); the full version to auditors and customers. AGPL requires the
**Corresponding Source**, not a full SBOM.

### 4. Secrets contained in the source package
**The most common failure**: open-sourcing for compliance purposes discloses credentials.

Mitigation: scan before packaging; exclude through `.gitignore` and explicit packaging
rules; inspect the package manually once.

## Checklist

- [ ] SBOM serves both compliance and security
- [ ] Licenses checked before upgrades
- [ ] Fixed versions released and announced
- [ ] Upstream license changes recorded and handled
- [ ] Archived dependencies have a disposition
- [ ] Secret scan before packaging
- [ ] Manual inspection of the source package
- [ ] Source link availability monitoring
- [ ] Disclosure policy consistent with SECURITY.md
