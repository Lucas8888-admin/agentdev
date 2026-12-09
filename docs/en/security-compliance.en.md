# Security and Compliance Intersections (English)

> Chinese original: [../security-compliance.md](../security-compliance.md).

## Two different tracks

| Dimension | Open source compliance | Supply chain security |
|---|---|---|
| Focus | Legal obligations | Code defects |
| Question | "Are we violating a license?" | "Do we have known vulnerabilities?" |
| Evidence | SBOM + assessment records | SBOM + vulnerability reports |
| Failure | Shutdown, damages, forced open-sourcing | Data breach, outage |
| Owner | Legal + architecture | Security + operations |

**They share the same SBOM.** That is the highest-leverage integration point.

## Intersection 1: SBOM

One artifact, two uses: `licenses` for compliance; `purl` + `version` for
vulnerability correlation.

| Practice | Benefit |
|---|---|
| Generate an SBOM per release | Shared by both teams |
| Store it centrally | No regeneration during audits |
| Attach a vulnerability report | One package answers both questions |
| Populate CycloneDX `vulnerabilities` | Combined view |

## Intersection 2: vulnerability disclosure

**Conflict**: security wants to publish quickly; legal worries that disclosure
increases liability.

**Balance**: fix first, then disclose; give downstream 30–90 days; state the fixed
version; disclaim honestly (Sections 15–16 already disclaim warranty).

AGPL does not require you to disclose vulnerabilities. But if you **distributed** an
affected version, notify recipients and ship a fix (as a new distribution, fulfilling
source obligations).

## Intersection 3: dependency upgrades

**Conflict**: security demands a 24-hour upgrade; legal discovers the new version
changed license (MIT → SSPL).

```
1. Scanner finds a vulnerability
2. Find the fixed version
3. 【Critical】Check whether the license changed
   ├─ Unchanged → upgrade
   └─ Changed → license review: find an alternative, backport the patch, or buy a license
4. Regenerate the SBOM
```

Real-world examples: MongoDB (AGPL → SSPL), Elasticsearch (Apache → Elastic →
AGPL), Redis (BSD → RSAL/SSPL → AGPL), HashiCorp (MPL → BUSL).

**Conclusion**: check licenses before upgrading. Tooling should report both
vulnerabilities and license changes.

| Strategy | Pro | Con |
|---|---|---|
| Fully pinned | Controllable | Misses security fixes |
| Auto-upgrade patches | Timely | May introduce license changes |
| **Pin + periodic review** | Balanced | Needs process |

## Intersection 4: license changes upstream

| Change | Handling |
|---|---|
| Loosened (GPL → MIT) | Continue, or stay on the old version |
| Tightened (MIT → SSPL) | **Stay on the last permissive version**, self-maintain |
| Becomes non-open-source | Evaluate whether to fork |
| Added terms | Check whether they constitute "further restrictions" |

Forking an abandoned version means you own security maintenance and must still comply
with the license in force at that time. **Not free** — include long-term cost.

Record each dependency's license history:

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

**Self-maintained forks still carry obligations**: preserve the original license and
fulfil AGPL duties if the original is AGPL.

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
| What components do we use? | SBOM | Security |
| What licenses? | SBOM | Legal |
| Any denied licenses? | SBOM + policy | Legal |
| Any known vulnerabilities? | SBOM + vuln DB | Security |
| Are obligations fulfilled? | Assessment + source package | Legal + architecture |
| Are vulnerabilities fixed? | Scan report + upgrade log | Security |

## Four common conflicts

### 1. Security wants to upgrade, legal says no
Cause: the new version changed license. Resolve by backporting the patch, finding a
license-compatible alternative, or buying a license — in that order.

### 2. Legal wants to open-source, security worries about exposure
Security does not depend on source secrecy (Kerckhoffs's principle). But: scan for
hardcoded secrets first; remove internal addresses and accounts; don't publish
unfixed vulnerability details.

### 3. The SBOM exposes your stack
Provide a trimmed version externally (only components with disclosure obligations);
the full version to auditors and customers. AGPL requires the **Corresponding
Source**, not a full SBOM.

### 4. The source package contains secrets
**The most common disaster**: open-sourcing for compliance leaks credentials.

Mitigate: scan before packaging; exclude via `.gitignore` and explicit packaging
rules; manually inspect the package once.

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
