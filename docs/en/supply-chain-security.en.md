# Supply Chain Security in Practice

> Chinese original: [../supply-chain-security.md](../supply-chain-security.md).

This page treats the dependency tree as an attack surface: where attackers get in and how to stop them. Licensing: [SBOM guide](sbom-guide.en.md), [SBOM policy](sbom-policy.en.md).

The claim: **AGPL obligations propagate up the dependency tree, and that tree is also your attack surface.** A hijacked maintainer account or poisoned pipeline delivers malicious code by the same route as the source-offer duty. Both ask which components sit in the artifact, at what version, from where, built by whom — so the SBOM is an incident tool, and must be granular and current.

Readers: operators self-hosting an AGPL project, engineers embedding its components, security engineers owning releases.

## Four attack patterns

| Pattern | Warning signs | Countermeasure |
|---|---|---|
| **Typosquatting** | Name off by one character (`-`/`_`, dropped letter, homoglyph); empty `repository`; copied README; new, few downloads | Copy names from docs; check `repository` and publish date; pin versions; allowlist |
| **Dependency confusion** | Internal name also exists publicly; CI pulls an internal package from the public registry; an internal version outranked overnight | Bind scopes to a private registry; one registry value; drop `--extra-index-url`; assert the registry resolved |
| **Maintainer takeover** | Dormant package publishes; maintainer list changes; new `postinstall` scripts or unrelated dependencies; tarball mismatches the tag | `npm ci --ignore-scripts`, allowlisting packages needing scripts; let versions age; review diff and tree delta; mirror or vendor critical deps |
| **Build poisoning** | Artifact hash differs from a local reproducible build; unexpected publish steps; long-lived over-privileged tokens; logged commit ≠ stamped version | Pipeline-only artifacts with provenance; short-lived OIDC credentials; build and publish split; sign artifact and SBOM |

Only the first is visible by eye; the rest act at publish time.

## Locking and verification

| Behaviour | `npm install` | `npm ci` |
|---|---|---|
| Requires a lockfile | No — computes one | Yes — fails without it |
| Lockfile out of sync | Rewrites it | Exits with an error |
| Modifies the lockfile | Yes | No |
| Installs unlocked versions | Yes, if missing or stale | No |
| Appropriate for | Local development, deliberate upgrades | CI, release builds, anything reproducible |

**Every release build uses `npm ci`.** `npm install` in CI makes each build depend on that day's registry: not reproducible, so its SBOM cannot be trusted.

`integrity` is the tarball hash (usually sha512), checked at install; a mismatch blocks a tampered tarball from a registry or mirror:

```json
{
  "packages": {
    "node_modules/lodash": {
      "version": "4.17.21",
      "integrity": "sha512-v2kDEe57lecTulaDIuNTPy3Ry4gLGJ6Z1O3vE1..."
    }
  }
}
```

It proves only that you installed what the lockfile records, not that it records something good: a release by the author hashes perfectly.

`npm audit signatures` checks **registry signatures**, comparing local packages against registry records. It catches registry-side poisoning or mirror tampering, not maintainer takeover, where the signature is legitimate.

```yaml
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read          # the build stage needs no write access
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: {node-version: 22}
      - run: npm ci --ignore-scripts
      - run: npm audit signatures
      - name: lockfile must not be rewritten
        run: git diff --exit-code -- package-lock.json
      - run: npm test
```

- `--ignore-scripts` blocks native modules needing compilation; allowlist those rather than enabling scripts globally, which hands attackers the easiest route.
- `git diff --exit-code` is the cheapest reproducibility assertion: a changed lockfile means different inputs from last time.

## Provenance and distribution

Provenance makes "who built this artifact" a public record, not a claim.

- CI authenticates with an OIDC identity and gets a **short-lived certificate** binding repository, workflow and commit.
- The builder signs the artifact; signature and build metadata enter an append-only **transparency log**.
- The registry stores the attestation; publish with `npm publish --provenance` (needs `id-token: write`).

Provenance proves this tarball came from a specific commit of a specific workflow, **not that the code is benign**. Trust narrows from the author's character to that commit and workflow's permissions; poisoning needs a change to one of the two, and both leave traces.

Downstream faces the same problem:

1. Attach an SBOM to every release and sign both SBOM and artifact (see [SBOM production and consumption](sbom-operations.en.md)).
2. Put the verification command in the release notes, not just the word "signed".
3. Build in CI with provenance so customers can check with `gh attestation verify` or `cosign verify-attestation`.

§6 requires the corresponding source, so a binary you built needs a verifiable carrier: signatures plus provenance prove it came from your published source.

```bash
# Publisher
cosign sign-blob --yes sbom.json --bundle sbom.json.bundle
cosign sign-blob --yes app-1.2.3.tar.gz --bundle app-1.2.3.tar.gz.bundle

# Consumer: constrain the signer identity
cosign verify-blob sbom.json \
  --bundle sbom.json.bundle \
  --certificate-identity-regexp 'https://github.com/<org>/<repo>/.github/workflows/.*' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

## SLSA levels and cost

| Level | Requirement | Stops | Cost | Worth it for |
|---|---|---|---|---|
| **L1** | Scripted build with metadata, provenance unsigned | Manual builds, unexplainable provenance | Low: move the build into CI | Any project shipping releases |
| **L2** | Hosted build platform, signed provenance | Artifact replacement after the build | Medium: hosted CI with OIDC | Projects others depend on |
| **L3** | Hardened platform the project cannot tamper with | Tampering during the build | Higher: permission isolation, controlled environment, approvals | Widely distributed libraries, base images, regulated delivery |
| **L4** | Two-person review, hermetic build, reproducibility | A single malicious insider | High: vendoring, long debugging of reproducible builds | A few high-value projects |

**The SLSA 1.0 Build Track stops at L3**; L4 comes from earlier drafts. [slsa.dev](https://slsa.dev) is authoritative.

- Self-hosted projects shipping binaries or images: **L2 is the cost-benefit knee**; signed provenance is configured once and keeps paying off.
- SaaS only: L1 plus internal artifact signing; put the effort into deployment credentials.
- Libraries with many consumers: L3 pays, since downstream passes your guarantees up.

## Private registries

Resolution takes the higher version, so a public claim at a higher version beats your internal package. Defence: **scope binding, one registry value, a CI assertion.**

```ini
# .npmrc — committed to the repository
registry=https://registry.npmjs.org/
@corp:registry=https://npm.corp.internal/
strict-ssl=true
//npm.corp.internal/:_authToken=${NPM_TOKEN}
```

- A bound `@corp` scope blocks a public package with that scope. **Precondition: every internal package carries a scope**; migrate legacy ones first.
- Exactly one `registry` value; never fall back to the public registry.
- Inject `_authToken` from the environment, never from the repository.

Python is worse: `--extra-index-url` lets two indexes compete.

```ini
# pip.conf
[global]
index-url = https://pypi.corp.internal/simple
```

Mirror public packages by proxying at the internal index rather than listing two; then assert against drift in CI:

```bash
npm config get @corp:registry
# Expect the internal URL; exit non-zero otherwise
```

## Dependency minimization

Each dependency buys a license obligation, a vulnerability list and a maintenance risk — all long-lived, against a one-off gain.

| Cost | What it is | When it bites |
|---|---|---|
| License review | The dependency plus every transitive one it drags in | Copyleft or `NOASSERTION` appears |
| Vulnerability exposure | Each component is a list to track indefinitely | Transitive dependencies reach the dozens |
| Maintenance risk | Abandonment, account takeover, breaking changes | Single maintainer, no release cadence |
| Build and supply chain | Lockfile size, build time, install scripts to audit | Packages with `postinstall` |

| Situation | Verdict |
|---|---|
| The standard library can do it | No dependency |
| An existing dependency can do it | Do not add |
| Correct in under fifty lines, with tests | Write it |
| Single purpose, no transitive dependencies, maintained | Acceptable |
| Pulls in dozens of transitive dependencies | Architecture review: why a lighter option fails |
| Pure-JS feature, but the package ships native build scripts | Replace it |
| Archived or unmaintained | Only if you can maintain it yourself |

## Automation policy

Automated updates close the disclosure-to-patch gap but can smuggle behaviour changes into builds.

| Update type | Automation | Preconditions |
|---|---|---|
| patch (security fix) | Auto-merge | Tests cover that path, not a major bump, no lockfile conflict |
| patch (routine) | Auto-merge or weekly batch | As above, past the observation window |
| minor | Human review | Changelog for behaviour changes and new dependencies |
| major | Scheduled | Separate PR, independent regression run, rollback plan |
| Adds a transitive dependency | Human | Inspect the tree delta; intake review if needed |
| Lockfile-only batch | Human | Small batches so regressions can be bisected |

```json
{
  "extends": ["config:recommended"],
  "minimumReleaseAge": "3 days",
  "packageRules": [
    { "matchUpdateTypes": ["patch"], "automerge": true },
    { "matchUpdateTypes": ["minor", "major"], "automerge": false }
  ]
}
```

`minimumReleaseAge` is the cheapest takeover mitigation: a hijacked account's release is usually pulled quickly, so waiting days dodges most of it. It complements signing.

### Anti-patterns

- **Upgrading to silence an alert.** `npm audit fix --force` pushes majors through; regression risk often exceeds the alert. Decide whether the vulnerable path is reachable (see the VEX section of [SBOM production and consumption](sbom-operations.en.md)); upgrade if it is, record the judgement if not.
- **Merging every bot PR at once.** Behaviour changes pile into one build that cannot be bisected.
- **Dozens of unmerged update PRs.** Security updates drown in noise.
- **Looking at the tree only when a CVE fires.** Poisoning incidents usually have no CVE.

## Checklist

- [ ] Release builds use `npm ci` (or equivalent); no `npm install` in CI
- [ ] The lockfile is committed, and CI asserts it is unchanged after the build
- [ ] `--ignore-scripts` where no build scripts are needed; needed ones allowlisted
- [ ] `npm audit signatures` (or equivalent) runs as part of the build
- [ ] Every internal package carries a scope bound to the private registry; `.npmrc` has no plaintext tokens
- [ ] Python uses a single `index-url`, no `--extra-index-url`; CI asserts which registry resolved
- [ ] Artifacts come from the pipeline with provenance; artifact and SBOM are signed
- [ ] Release notes give a runnable verification command with an identity constraint
- [ ] Updates are graded patch / minor / major; patch auto-merge sits behind tests
- [ ] A release observation window is set; critical dependencies mirrored or vendored so builds survive upstream loss
- [ ] Every new dependency updates both the SBOM and the license assessment record

Related: [SBOM production and consumption](sbom-operations.en.md), [CVE response playbook](cve-response-playbook.en.md).
