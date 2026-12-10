# SBOM Production and Consumption

> Chinese original: [../sbom-operations.md](../sbom-operations.md).

An SBOM is the shared substrate for license compliance and vulnerability response, but the two uses want different fields: license decisions need `license` (ideally an SPDX identifier), vulnerability matching needs `purl` plus an exact version. One file serves both if the generator knows what downstream will do.

This page covers producing a consumable SBOM and what consumers need. Tool basics, fields and retention are in the [SBOM guide](sbom-guide.en.md) and [SBOM policy](sbom-policy.en.md); the attack surface is in [Supply chain security](supply-chain-security.en.md).

Readers: release-pipeline engineers, compliance staff answering questionnaires and filings, and anyone asked for "the SBOM" without knowing which version to hand over.

## Two formats, different jobs

| Dimension | SPDX | CycloneDX |
|---|---|---|
| Stewardship | Linux Foundation, ISO/IEC 5962; **legal and compliance** | OWASP; **security and supply chain** |
| Serializations | JSON, YAML, tag-value, RDF | JSON, XML, protobuf |
| License expressiveness | Strong: `licenseConcluded` versus `licenseDeclared`, SPDX expressions (`AND`/`OR`/`WITH`), `hasExtractedLicensingInfos` for non-standard terms | Adequate: `licenses` takes id or expression, simpler semantics |
| Security ecosystem | Usable, but scanners and vulnerability platforms default to CycloneDX | Strong: scanners, trackers and VEX treat it as first class |
| Toolchain | Good generation, weak consumption (matching) | Good at both, smoothest in containers and CI |
| Choose when | A contract or regulator demands the ISO standard, or you need strict conclusions | Default; also when compliance and vulnerability response share a file |

**Generate CycloneDX, add SPDX when asked.** Both derive from the same facts, so conversion is cheap; the real cost is incomplete facts, which no format fixes.

One trap: `licenseConcluded` and `licenseDeclared` can differ; audits read the first, due diligence reads both.

## Generation: tools, flags, runtime boundary

```bash
# syft: one binary, many languages, images, filesystems
syft dir:. -o cyclonedx-json=sbom.cdx.json
syft registry:ghcr.io/org/app:1.2.3 -o spdx-json=sbom.spdx.json
syft dir:. -o table            # for human review

# cdxgen: CycloneDX-native, deeper per-language
cdxgen -o sbom.cdx.json --spec-version 1.6
cdxgen -t python -o sbom-py.cdx.json
```

Prefer **syft for container images** (it scans layers, so you get what ships) and **cdxgen for per-language detail**. Run both and diff to find an SBOM that does not match reality.

| Artifact | Include | Exclude |
|---|---|---|
| Distributed binary or image | Runtime dependencies, system libraries | Test frameworks, build tools, linters |
| Source package (AGPL duty) | Everything needed to build it | Can be omitted, but say so |
| SaaS deployment | Dependencies of the deployed image | Tooling on developer machines |

Never filter after generation: rules drift, and you cannot prove an excluded component is absent. Install runtime dependencies only, then scan:

```bash
npm ci --omit=dev
syft dir:. -o cyclonedx-json=sbom-runtime.cdx.json
```

Java sets `cyclonedx-maven-plugin`'s `includeScope` to `runtime`; Go embeds dependency data in the binary, so scan the artifact; Python scans the virtualenv. Dev dependencies go in a separate file for internal audit, **never** into what you deliver.

## Signing and distribution

An unsigned JSON in a release attachment is indistinguishable from one you generated, one someone forged, and one you forgot to update; in due diligence those differ entirely. Signing binds content to publisher identity, so downstream can say "this inventory came from that pipeline".

```bash
# Sign SBOM and artifact
cosign sign-blob --yes sbom.cdx.json --bundle sbom.cdx.json.bundle

# Attach the SBOM to the image digest
cosign attest --yes --predicate sbom.cdx.json --type cyclonedx \
  ghcr.io/org/app@sha256:<digest>

# Downstream: constrain the signer identity
cosign verify-attestation --type cyclonedx \
  --certificate-identity-regexp 'https://github.com/<org>/<repo>/.github/workflows/.*' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  ghcr.io/org/app@sha256:<digest>
```

- **Bind the digest, not the tag.** `app:1.2.3` can be re-pushed to another image; a digest cannot.
- **Verify with an identity constraint.** A valid signature alone accepts anything signed by anyone.
- **Archive the signature with the SBOM.** Keep only the JSON and nobody can prove its origin later.

Distribute by recipient: release attachments for customers and regulators, image attestations for deployments, artifact metadata internally.

## Consumption decides the field subset

Five consumers read different slices. A missing field silently degrades to fuzzy name matching and false positives.

| Scenario | Fields needed | If missing |
|---|---|---|
| Vulnerability matching | `purl`, exact `version`, relationships | Name-only matching, cross-ecosystem collisions |
| License scanning | `license` (SPDX id or expression), direct and transitive edges | Obligation paths untraceable, so blanket bans |
| Merger due diligence | All components, licences, origin, timestamps, signatures | Inventory cannot be tied to the asset |
| Customer questionnaire | Components, versions, licences, known-vulnerability dispositions | Hand-filled spreadsheets that drift |
| Regulatory filing | Specified format and version, unique ids, signature | Rejected, resubmitted |

- **Generate questionnaires from the SBOM.** A hand-filled form is wrong within three months, and nobody can prove it was right.
- **Confirm the format version before filing.** SPDX and CycloneDX both version their schemas and filers pin one; set it with `--spec-version` rather than the tool default.

## Shelf life

An SBOM describes inputs at build time. Three months later it drifts for four independent reasons:

| Cause | Symptom | Response |
|---|---|---|
| New vulnerabilities published | File unchanged, components now vulnerable | Keep the SBOM, **re-run matching**, do not regenerate |
| Base image tag drift | `node:22` now points at a new digest | Reference images by digest, never tag |
| Version drift without a lockfile | Same source builds different dependencies | Locked installs plus a lockfile assertion |
| Upstream withdrawal or re-publication | The tarball behind a version changed | Record `integrity` hashes, alert on mismatch |

**The SBOM is a historical fact; matching results are a present-tense judgement.** The first must not change, the second must be refreshed. Teams that conflate them regenerate on every CVE: slow, and it destroys evidence of what was installed.

Two artifacts per release:

- **One per release**, archived with the artifact, immutable, signed, for traceability and due diligence.
- **One per image**, from the digest, attached as an attestation, for continuous matching.

Record each run's inputs — vulnerability database and timestamp — or you cannot explain a three-month-old "not affected".

## VEX: separating "present" from "reachable"

VEX (Vulnerability Exploitability eXchange) answers not "does this component have a vulnerability" but "**is it exploitable in this product**".

- **Not a claim of no vulnerabilities.** It edits no CVE and changes no version, only this product's judgement.
- **Not a permanent exemption.** Change the version or the configuration and the judgement is void.
- **Not self-certifying.** Auditors ask for the basis; a `not_affected` without one equals nothing written.

| Basis | Meaning | Evidence |
|---|---|---|
| Component not in the artifact | Test- or build-time only; removed by tree-shaking or linker; never loaded | Artifact scan plus build config |
| Vulnerable path unreachable | No call path reaches the function; feature flag off | Call-graph analysis, dynamic verification, review records |
| Attacker cannot control input | Trusted internal source; no network; not compiled in | Deployment config, network policy, compiler flags |

VEX status: `not_affected` needs a justification (component absent, vulnerable code absent, code off the execution path, attacker cannot control, mitigating controls); `under_investigation` is honest but temporary; `fixed` means upgraded or patched.

Write VEX **only for vulnerabilities you are actually asked about**. Bulk `not_affected` for hundreds of CVEs is neither cheap nor credible, and auditors interrogate every line; the point is to record an assessment, not to zero out an alert count.

## CI integration

```yaml
on:
  workflow_dispatch:
    inputs: {tag: {required: true}, digest: {required: true}}
jobs:
  sbom:
    runs-on: ubuntu-latest
    permissions: {contents: write, id-token: write, attestations: write, packages: write}
    steps:
      - uses: anchore/sbom-action/download-syft@v0
      - name: Generate from the artifact
        run: |
          syft registry:ghcr.io/${{ github.repository }}@${{ inputs.digest }} \
            -o cyclonedx-json=sbom.cdx.json -q
          jq -e '.components | length > 0' sbom.cdx.json
      - name: Gate on fields
        run: |
          if jq -r '.components[]?|select(.purl==null)|.name' sbom.cdx.json|grep -q .; then
            echo "no purl"; exit 1; fi
          if jq -r '.components[]?.version//empty' sbom.cdx.json|grep -qE '[\^~><*]'; then
            echo "range version"; exit 1; fi
      - run: cosign sign-blob --yes sbom.cdx.json --bundle sbom.cdx.json.bundle
      - run: gh release upload "${{ inputs.tag }}" sbom.cdx.json sbom.cdx.json.bundle
```

- **Gate on fields, not component count.** "Components > 0" only catches total failure; a purl plus exact version keeps downstream working.
- **Sign in the same job**, right after generation; passing files between jobs raises whether you signed what you generated.
- **Fail closed.** Releasing when generation fails concedes that the inventory is optional.

## Failure modes and checklist

| Failure | Symptom | Root cause | Fix |
|---|---|---|---|
| Generated, never consumed | JSON nobody opens | Generation as compliance theatre | Wire matching into the pipeline |
| Too coarse | Top-level dependencies only | Source-tree scan, wrong tool config | Generate from the artifact; validate counts |
| Version drift | `^1.2.0`, or images by tag | Unlocked installs, tags not digests | `npm ci`, digests, CI lockfile assertion |
| No purl | Names and versions only | Old tool, stripped fields | Validate after generation; fail on missing purl |
| Unsigned | Bare JSON on a release page | "Internal only" assumption | Keyless signing costs almost nothing |
| Mismatches the artifact | Test deps listed, none present | Wrong generation point | Generate from the artifact; split dev deps |
| Stale | Frozen six months ago | Runs only at release | Generate per build, archive per digest |

- [ ] SBOM generated from the **artifact** (image digest, binary, firmware), not the source tree
- [ ] Every component has a `purl` and an exact `version`, no ranges
- [ ] Transitive dependencies complete, system libraries included
- [ ] No `NOASSERTION` in license fields, or a per-component resolution record
- [ ] One SBOM per release, archived with the artifact, retention covering the product lifetime
- [ ] One SBOM per image, by digest, attached as an attestation
- [ ] SBOM and artifact signed, signature bundles archived
- [ ] Release notes give the verification command with an identity constraint
- [ ] CI gates on fields; a missing purl or version fails the build
- [ ] A mechanism re-runs matching periodically and records the database and timestamp used
- [ ] Unreachable vulnerabilities carry a VEX or equivalent record, re-evaluated per release

Related: [SBOM guide](sbom-guide.en.md), [SBOM policy](sbom-policy.en.md), [supply chain security](supply-chain-security.en.md), [CVE response playbook](cve-response-playbook.en.md).
