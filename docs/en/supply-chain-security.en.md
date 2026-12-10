# Supply Chain Security in Practice

> Chinese original: [../supply-chain-security.md](../supply-chain-security.md).

This page treats the dependency tree as an attack surface: the routes by which attackers gain entry, and the means of preventing entry. Licensing: [SBOM guide](sbom-guide.en.md), [SBOM policy](sbom-policy.en.md).

The thesis: **AGPL obligations propagate up the dependency tree, and that tree also constitutes the attack surface.** A hijacked maintainer account or a poisoned pipeline delivers malicious code by the same route as the source-offer duty. Both inquiries concern which components sit in the artifact, at what version, from where, and built by whom; the SBOM is therefore an incident tool, and must be granular and current.

Intended readers: operators self-hosting an AGPL project, engineers embedding its components, and security engineers responsible for releases.

## Four attack patterns

| Pattern | Warning signs | Countermeasure |
|---|---|---|
| **Typosquatting** | Name differing by one character (`-`/`_`, dropped letter, homoglyph); empty `repository`; copied README; recent package with few downloads | Copy names from documentation; verify `repository` and publication date; pin versions; maintain an allowlist |
| **Dependency confusion** | Internal name also published publicly; CI resolves an internal package from the public registry; an internal version outranked overnight | Bind scopes to a private registry; a single registry value; remove `--extra-index-url`; assert which registry resolved |
| **Maintainer takeover** | Dormant package publishes; maintainer list changes; new `postinstall` scripts or unrelated dependencies; tarball does not match the tag | `npm ci --ignore-scripts`, with packages requiring scripts allowlisted; allow versions to age; review the diff and tree delta; mirror or vendor critical dependencies |
| **Build poisoning** | Artifact hash differs from a local reproducible build; unexpected publish steps; long-lived over-privileged tokens; logged commit differs from the stamped version | Artifacts produced only by the pipeline, with provenance; short-lived OIDC credentials; build and publish separated; artifact and SBOM signed |

Only the first is visible on inspection; the remainder act at publish time.

## Locking and verification

| Behaviour | `npm install` | `npm ci` |
|---|---|---|
| Requires a lockfile | No; it computes one | Yes; it fails without one |
| Lockfile out of sync | Rewrites it | Exits with an error |
| Modifies the lockfile | Yes | No |
| Installs unlocked versions | Yes, where missing or stale | No |
| Appropriate for | Local development, deliberate upgrades | CI, release builds, any reproducible build |

**Every release build uses `npm ci`.** `npm install` in CI makes each build depend on the registry state of that day: the build is not reproducible, and its SBOM cannot therefore be trusted.

`integrity` is the tarball hash (usually sha512), verified at installation; a mismatch blocks a tampered tarball originating from a registry or mirror:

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

The check proves only that the installed package matches the lockfile record, not that the record is sound: a release published by the author hashes correctly.

`npm audit signatures` verifies **registry signatures**, comparing local packages against registry records. It detects registry-side poisoning or mirror tampering, but not maintainer takeover, in which the signature is legitimate.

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

- `--ignore-scripts` blocks native modules that require compilation; such packages should be allowlisted rather than enabling scripts globally, which affords attackers the easiest route.
- `git diff --exit-code` is the least costly reproducibility assertion: a changed lockfile indicates different inputs from the previous run.

## Provenance and distribution

Provenance turns the identity of the builder into a public record rather than a claim.

- CI authenticates with an OIDC identity and receives a **short-lived certificate** binding repository, workflow and commit.
- The builder signs the artifact; the signature and build metadata enter an append-only **transparency log**.
- The registry stores the attestation; publication uses `npm publish --provenance` (requires `id-token: write`).

Provenance proves that this tarball originated from a specific commit of a specific workflow, **not that the code is benign**. Trust narrows from the author's character to that commit and the permissions of that workflow; poisoning requires a change to one of the two, and both changes leave traces.

The downstream party faces the same problem:

1. An SBOM is attached to every release, and both SBOM and artifact are signed (see [SBOM production and consumption](sbom-operations.en.md)).
2. The verification command is stated in the release notes, not merely the word "signed".
3. The build runs in CI with provenance, so that customers can verify with `gh attestation verify` or `cosign verify-attestation`.

§6 requires the corresponding source, so a binary built by the distributor requires a verifiable carrier: signatures together with provenance prove that it originated from the published source.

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
| **L1** | Scripted build with metadata, provenance unsigned | Manual builds, unexplainable provenance | Low: migrate the build into CI | Any project shipping releases |
| **L2** | Hosted build platform, signed provenance | Artifact replacement after the build | Medium: hosted CI with OIDC | Projects others depend on |
| **L3** | Hardened platform that the project cannot tamper with | Tampering during the build | Higher: permission isolation, controlled environment, approvals | Widely distributed libraries, base images, regulated delivery |
| **L4** | Two-person review, hermetic build, reproducibility | A single malicious insider | High: vendoring, long debugging of reproducible builds | A few high-value projects |

**The SLSA 1.0 Build Track stops at L3**; L4 derives from earlier drafts. [slsa.dev](https://slsa.dev) is authoritative.

- Self-hosted projects shipping binaries or images: **L2 is the cost-benefit optimum**; signed provenance is configured once and continues to yield returns.
- SaaS only: L1 plus internal artifact signing; effort should be directed at deployment credentials.
- Libraries with many consumers: L3 is justified, since downstream passes the guarantees upward.

## Private registries

Resolution selects the higher version, so a public package at a higher version prevails over the internal package. Defence: **scope binding, a single registry value, a CI assertion.**

```ini
# .npmrc — committed to the repository
registry=https://registry.npmjs.org/
@corp:registry=https://npm.corp.internal/
strict-ssl=true
//npm.corp.internal/:_authToken=${NPM_TOKEN}
```

- A bound `@corp` scope blocks a public package bearing that scope. **Precondition: every internal package carries a scope**; legacy packages must be migrated first.
- Exactly one `registry` value; the public registry must never serve as a fallback.
- `_authToken` is injected from the environment, never from the repository.

Python presents a worse case: `--extra-index-url` allows two indexes to compete.

```ini
# pip.conf
[global]
index-url = https://pypi.corp.internal/simple
```

Public packages are mirrored by proxying at the internal index rather than by listing two indexes; drift is then asserted against in CI:

```bash
npm config get @corp:registry
# Expect the internal URL; exit non-zero otherwise
```

## Dependency minimization

Each dependency purchases a license obligation, a vulnerability list and a maintenance risk, all long-lived, against a one-off gain.

| Cost | What it is | When it bites |
|---|---|---|
| License review | The dependency plus every transitive dependency it introduces | Copyleft or `NOASSERTION` appears |
| Vulnerability exposure | Each component is a list requiring indefinite tracking | Transitive dependencies reach the dozens |
| Maintenance risk | Abandonment, account takeover, breaking changes | Single maintainer, no release cadence |
| Build and supply chain | Lockfile size, build time, install scripts to audit | Packages with `postinstall` |

| Situation | Verdict |
|---|---|
| The standard library can perform it | No dependency |
| An existing dependency can perform it | Do not add |
| Correct in under fifty lines, with tests | Write it |
| Single purpose, no transitive dependencies, maintained | Acceptable |
| Pulls in dozens of transitive dependencies | Architecture review: why a lighter option is insufficient |
| Pure-JS feature, but the package ships native build scripts | Replace it |
| Archived or unmaintained | Only where it can be maintained in-house |

## Automation policy

Automated updates close the disclosure-to-patch gap but can introduce behaviour changes into builds without review.

| Update type | Automation | Preconditions |
|---|---|---|
| patch (security fix) | Auto-merge | Tests cover that path, no major bump, no lockfile conflict |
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

`minimumReleaseAge` is the least costly takeover mitigation: a release from a hijacked account is usually withdrawn quickly, so a delay of days avoids most such releases. It complements signing.

### Anti-patterns

- **Upgrading solely to silence an alert.** `npm audit fix --force` forces major upgrades through; regression risk frequently exceeds the alert. The reachability of the vulnerable path should be determined (see the VEX section of [SBOM production and consumption](sbom-operations.en.md)); if reachable, upgrade; if not, record the judgement.
- **Merging every bot pull request at once.** Behaviour changes accumulate in a single build that cannot be bisected.
- **Dozens of unmerged update pull requests.** Security updates are obscured by noise.
- **Inspecting the tree only when a CVE is issued.** Poisoning incidents usually carry no CVE.

## Checklist

- [ ] Release builds use `npm ci` (or equivalent); `npm install` is absent from CI
- [ ] The lockfile is committed, and CI asserts that it is unchanged after the build
- [ ] `--ignore-scripts` where no build scripts are needed; packages that need them are allowlisted
- [ ] `npm audit signatures` (or equivalent) runs as part of the build
- [ ] Every internal package carries a scope bound to the private registry; `.npmrc` holds no plaintext tokens
- [ ] Python uses a single `index-url`, with no `--extra-index-url`; CI asserts which registry resolved
- [ ] Artifacts come from the pipeline with provenance; artifact and SBOM are signed
- [ ] Release notes give a runnable verification command with an identity constraint
- [ ] Updates are graded patch / minor / major; patch auto-merge sits behind tests
- [ ] A release observation window is set; critical dependencies mirrored or vendored so that builds survive upstream loss
- [ ] Every new dependency updates both the SBOM and the license assessment record

Related: [SBOM production and consumption](sbom-operations.en.md), [CVE response playbook](cve-response-playbook.en.md).
