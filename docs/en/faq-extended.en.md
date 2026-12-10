# Extended FAQ (English)

> Continues [faq.en.md](faq.en.md). Chinese original: [../faq-extended.md](../faq-extended.md).
> Scenario-based Q&A: [scenarios.en.md](scenarios.en.md).

## Boundaries

**Employees accessing the intranet from home — external?** No. The identity and the legal entity are the same.

**Read-only customer accounts — external?** Yes. Read-only access still constitutes use.

**Regulator accounts — external?** Yes. Separate legal entity.

**A subsidiary uses the same system — internal?** Usually not. Separate legal entities.

**A 50/50 joint venture — internal?** Usually not.

**We acquired a company that also uses it.** External before closing, internal after (where the entities are merged into one) — but the pre-closing distribution obligations have already arisen.

**Free use by a non-profit — external?** Yes. Price is irrelevant.

**A test environment open to the public.** External. A test environment is still a service.

**External scanners hit our internal system.** This is not "providing a service". Where functional endpoints are exposed, however, it is.

**We distribute internally, an employee leaves with a copy.** The distribution occurred internally. What the employee does afterwards is that employee's responsibility.

**Code on the company's internal Git server.** Not distribution.

**We open-sourced an internal tool but only some modules.** The released part is AGPL; unreleased parts that form one work with it must also be released.

**Our open source project is used by our own commercial product.** Still subject to AGPL obligations when distributed or offered as a service.

**We contributed code upstream.** The contribution is licensed to upstream under its license.

**Upstream merged our code — can we take it back?** No. Grants are irrevocable.

## Source and build

**Must the source package build in one command?** No, but it must build, with the steps documented in `BUILD.md`.

**Build needs a private dependency.** The source of that dependency must be provided (where the dependency is "specifically designed to require" it), or the dependency refactored away.

**Build needs a commercial compiler.** No need to provide the compiler. System libraries and general-purpose tools are excluded.

**Build needs a proprietary cloud CI.** No need to provide CI source, but document the steps so an equivalent environment can reproduce the build.

**The source contains generated code.** If users can regenerate it from other parts of the Corresponding Source, it need not be included (Section 1.5).

**We obfuscate the code.** Provide the unobfuscated form. Section 1 requires "the preferred form for making modifications".

**Can the source package be encrypted?** No. Section 6 requires no special password or key.

**Can source require a login?** No. It must be freely accessible without further conditions.

**Can we only provide the latest version?** No. The version that is distributed must be provided.

**We shipped v1, v2, v3 — is v3's source enough?** No. Every version still distributed needs its source.

**After we stop distributing a version, must we keep the source?** Where the version was distributed and is still supported, yes. Recommended retention: product lifetime + 3 years.

**Must third-party dependency source be included?** Not their source, but keep their notices and ensure compatibility.

**We modified a third-party library — must we provide that?** Yes. That modification is part of the Corresponding Source.

**The build script contains internal paths and secrets.** Clean them. Compliance must not come at the cost of leaking internal information.

**The build needs specific hardware.** No need to provide hardware, but document the conditions.

## Cloud and containers

**We only provide a Dockerfile, not an image.** Not distribution (a Dockerfile is source). Whatever users build and distribute is their responsibility.

**The base image contains GPL components.** Those obligations must be fulfilled. The choice of base image rests with the distributor.

**We use a distroless image with no shell.** This does not change the obligation.

**Layer caching makes the build non-reproducible.** This is a technical problem, not an exemption. Reproducible builds should be adopted.

**Our Serverless platform does not let us serve source downloads.** The source should be placed on an external server (Section 6 permits a different server), with clear directions next to the object code.

**We deploy via Helm charts.** A chart is configuration. If the chart embeds the program, distributing the chart is distributing the program.

**Private registry, customers only.** That is distribution. Provide the source.

**Customers build the image themselves; we only provide source.** Source has been distributed: Sections 4/5 apply.

**Sidecar pattern with the AGPL program in its own container.** A favorable architectural signal. Still assess shared code and build.

**Our CI cache containing build artifacts was made public.** That is distribution. Provide the Corresponding Source.

## Frontend and clients

**Our frontend is a compiled JS bundle — must we provide its source?** If it forms one work with the AGPL backend, yes. If independent, usually not.

**Do sourcemaps count as source?** No. They are mappings, not "the preferred form for modification".

**Our mobile app calls an AGPL backend.** The app is an independent client; the backend triggers Section 13.

**We compiled AGPL code into WASM in the frontend.** That is distributing object code. Provide the source.

**Our desktop client bundles an AGPL component.** Distribution. Provide the source.

**We use Electron with an AGPL main process.** The app is a single distribution unit; assess the whole.

**The frontend loads our JS from a CDN.** CDN distribution of JS is distribution of code. If it is AGPL code, provide the source.

**We built a browser extension.** A separate distribution unit. If it contains AGPL code, provide the source.

**Our CLI downloads and invokes an AGPL program.** The download is the user's act. Where the CLI bundles the program, that constitutes distribution by the CLI provider.

**Our SDK wraps an AGPL library.** If it statically links it, the SDK is a derivative work.

## Data and output

**Who owns reports generated by an AGPL tool?** The user does. Output is not covered.

**Text generated by an AGPL inference service?** The user does, absent additional vendor terms.

**Can we keep code generated by an AGPL generator closed?** Usually yes, unless the output embeds substantial fixed text from the generator.

**Our training data includes AGPL code — is the model affected?** Weights are usually output, not a derivative. Where training scripts embed AGPL code, however, that part must be released.

**We feed AGPL code to a model as few-shot examples.** That is use, not distribution, unless the examples are published.

**Our database schema comes from an AGPL project.** Schema is structure and data, usually not a derivative. Code-form migration scripts need assessment.

**We copied an AGPL project's config file.** Where the configuration is part of the work, copying may be a derivative. Trivial configuration usually is not.

**Our log format matches the AGPL project's.** Formats are not protected. Not a derivative.

**We used the AGPL project's API design.** API copyright is contested (see Oracle v. Google). Usually not a derivative.

**We reimplemented the AGPL project's functionality.** Functionality is not protected. Independent implementation is not a derivative, but independence must be provable.

## Commercial and contracts

**The customer demands "no open source".** Such a statement cannot be signed where it is true. Declarations should be accurate and supported by an SBOM.

**The customer demands source may not be disclosed, but we use AGPL.** The terms conflict. Either a license is obtained or the engagement is declined.

**We want to give a customer a "no AGPL" build.** Requires a commercial license or component replacement.

**An acquirer demands a "clean" open source status.** Prepare SBOM + assessments + source archives.

**We want to invest in a company using AGPL.** Add open source compliance to diligence.

**A vendor says their product is "self-developed".** Ask for an SBOM. Self-developed ≠ no open source.

**We want the vendor to bear the risk.** Add an indemnity clause, but note that **direct action against the licensee remains possible**.

**Is the commercial license transferable?** Usually not, or with consent. Negotiate for M&A separately.

**After the license expires, what about already-distributed products?** This is governed by the agreement. Distribution of new versions usually has to stop; copies already distributed may continue to be used.

**We bought a "perpetual" license — do we still pay maintenance?** Depends. Commonly perpetual license plus optional maintenance.

## Organization and process

**We have no dedicated compliance staff.** Appoint at least a part-time owner and put checks in the release checklist.

**Our CI has no license check.** Add one. Minimal version: [`.github/workflows/license-check.yml`](https://github.com/Lucas8888-admin/agentdev/blob/main/.github/workflows/license-check.yml).

**We do not know what to ask vendors.** The six questions in [vendor-management.en.md](vendor-management.en.md) apply.

**Our legal team does not understand open source.** Refer them to [agpl-guide.en.md](agpl-guide.en.md) and [china-law.en.md](china-law.en.md).

**Engineering thinks compliance is legal's job.** Put checks in CI and the PR template so it becomes part of the workflow.

**We audited once and stopped.** Compliance is a continuing obligation. Review every 6 months; full audit annually.

**Our SBOM is hand-maintained.** It will be stale within three months. Automate it.

**Nobody watches our source links.** Monitor them. This is the most common failure.

**We do not know what to keep.** See [compliance-playbook.en.md](compliance-playbook.en.md).

**When a customer asks whether we are compliant, what do we say?** Provide the SBOM, assessments, and source archives. These carry more weight than any verbal assurance.

## Special cases

**AGPL in a military project.** AGPL does not restrict fields of use, but export control and other laws apply.

**AGPL in a medical device.** Not prohibited, but medical device regulation (FDA, NMPA) applies separately.

**Our product is adopted by government.** They may require an SBOM and compliance statement.

**We open-sourced a project and now want to commercialize.** Dual licensing is possible, but a CLA is required to license commercially on one's own account.

**We want to donate the project to a foundation.** Requires handling copyright assignment and CLAs.

**A large company uses our project and never contributes.** AGPL permits that. Changing it means no longer being open source.

**Someone impersonates our project name.** A trademark issue; the process in TRADEMARK.md applies.

**A fork surpasses the original.** This is the design intent. The advantages lie in brand, community, and the commercial channel.

**We want to stop maintaining it.** State the status clearly in the README. The worst option is pretending.

**We received a malicious compliance complaint.** Preserve evidence, respond in writing with facts, escalate legally if needed. Do not argue publicly.
