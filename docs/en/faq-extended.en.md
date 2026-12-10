# Extended FAQ (English)

> Continues [faq.en.md](faq.en.md). Chinese original: [../faq-extended.md](../faq-extended.md).
> Scenario-based Q&A: [scenarios.en.md](scenarios.en.md).

## Boundaries

**Employees accessing the intranet from home — external?** No. Same identity, same legal entity.

**Read-only customer accounts — external?** Yes. Read-only is still use.

**Regulator accounts — external?** Yes. Separate legal entity.

**A subsidiary uses the same system — internal?** Usually not. Separate legal entities.

**A 50/50 joint venture — internal?** Usually not.

**We acquired a company that also uses it.** External before closing, internal after (if merged into one entity) — but the pre-closing distribution obligations already arose.

**Free use by a non-profit — external?** Yes. Price is irrelevant.

**A test environment open to the public.** External. A test environment is still a service.

**External scanners hit our internal system.** Not "providing a service". But if functional endpoints are exposed, it is.

**We distribute internally, an employee leaves with a copy.** The distribution occurred internally. What the employee does afterwards is their responsibility.

**Code on the company's internal Git server.** Not distribution.

**We open-sourced an internal tool but only some modules.** The released part is AGPL; unreleased parts that form one work with it must also be released.

**Our open source project is used by our own commercial product.** Still subject to AGPL obligations when distributed or offered as a service.

**We contributed code upstream.** The contribution is licensed to upstream under its license.

**Upstream merged our code — can we take it back?** No. Grants are irrevocable.

## Source and build

**Must the source package build in one command?** No — but it must build, with steps documented in `BUILD.md`.

**Build needs a private dependency.** Provide that dependency's source (if it is "specifically designed to require" it), or refactor it away.

**Build needs a commercial compiler.** No need to provide the compiler. System libraries and general-purpose tools are excluded.

**Build needs a proprietary cloud CI.** No need to provide CI source, but document the steps so an equivalent environment can reproduce the build.

**The source contains generated code.** If users can regenerate it from other parts of the Corresponding Source, it need not be included (Section 1.5).

**We obfuscate the code.** Provide the unobfuscated form. Section 1 requires "the preferred form for making modifications".

**Can the source package be encrypted?** No. Section 6 requires no special password or key.

**Can source require a login?** No. It must be freely accessible without further conditions.

**Can we only provide the latest version?** No. Provide the version you distribute.

**We shipped v1, v2, v3 — is v3's source enough?** No. Every version still distributed needs its source.

**After we stop distributing a version, must we keep the source?** If you distributed it and still support it, yes. Recommended retention: product lifetime + 3 years.

**Must third-party dependency source be included?** Not their source, but keep their notices and ensure compatibility.

**We modified a third-party library — must we provide that?** Yes. That modification is part of the Corresponding Source.

**The build script contains internal paths and secrets.** Clean them. Compliance must not come at the cost of leaking internal information.

**The build needs specific hardware.** No need to provide hardware, but document the conditions.

## Cloud and containers

**We only provide a Dockerfile, not an image.** Not distribution (a Dockerfile is source). Whatever users build and distribute is their responsibility.

**The base image contains GPL components.** You must fulfil those obligations. Base image choice is yours.

**We use a distroless image with no shell.** Doesn't change the obligation.

**Layer caching makes the build non-reproducible.** A technical problem, not an exemption. Move to reproducible builds.

**Our Serverless platform doesn't let us serve source downloads.** Put the source on an external server (Section 6 permits a different server) with clear directions next to the object code.

**We deploy via Helm charts.** A chart is configuration. If the chart embeds the program, distributing the chart is distributing the program.

**Private registry, customers only.** That is distribution. Provide the source.

**Customers build the image themselves; we only provide source.** You distributed source — Sections 4/5 apply.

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

**Our CLI downloads and invokes an AGPL program.** The download is the user's act. If your CLI bundles it, that is your distribution.

**Our SDK wraps an AGPL library.** If it statically links it, the SDK is a derivative work.

## Data and output

**Who owns reports generated by an AGPL tool?** You do. Output is not covered.

**Text generated by an AGPL inference service?** You do, absent additional vendor terms.

**Can we keep code generated by an AGPL generator closed?** Usually yes, unless the output embeds substantial fixed text from the generator.

**Our training data includes AGPL code — is the model affected?** Weights are usually output, not a derivative. But if training scripts embed AGPL code, that part must be released.

**We feed AGPL code to a model as few-shot examples.** That is use, not distribution — unless the examples are published.

**Our database schema comes from an AGPL project.** Schema is structure/data, usually not a derivative. Code-form migration scripts need assessment.

**We copied an AGPL project's config file.** If the config is part of the work, copying may be a derivative. Trivial configuration usually isn't.

**Our log format matches the AGPL project's.** Formats are not protected. Not a derivative.

**We used the AGPL project's API design.** API copyright is contested (see Oracle v. Google). Usually not a derivative.

**We reimplemented the AGPL project's functionality.** Functionality is not protected. Independent implementation is not a derivative — but be able to prove independence.

## Commercial and contracts

**The customer demands "no open source".** Can't sign if it's true. Declare accurately with an SBOM.

**The customer demands source may not be disclosed, but we use AGPL.** Terms conflict. Buy a license or decline the engagement.

**We want to give a customer a "no AGPL" build.** Requires a commercial license or component replacement.

**An acquirer demands a "clean" open source status.** Prepare SBOM + assessments + source archives.

**We want to invest in a company using AGPL.** Add open source compliance to diligence.

**A vendor says their product is "self-developed".** Ask for an SBOM. Self-developed ≠ no open source.

**We want the vendor to bear the risk.** Add an indemnity clause — but note **you may still be sued directly**.

**Is the commercial license transferable?** Usually not, or with consent. Negotiate for M&A separately.

**After the license expires, what about already-distributed products?** Per the agreement. Usually you must stop distributing new versions; already-distributed copies may continue to be used.

**We bought a "perpetual" license — do we still pay maintenance?** Depends. Commonly perpetual license plus optional maintenance.

## Organization and process

**We have no dedicated compliance staff.** Appoint at least a part-time owner and put checks in the release checklist.

**Our CI has no license check.** Add one. Minimal version: [`.github/workflows/license-check.yml`](https://github.com/Lucas8888-admin/agentdev/blob/main/.github/workflows/license-check.yml).

**We don't know what to ask vendors.** Use the six questions in [vendor-management.en.md](vendor-management.en.md).

**Our legal team doesn't understand open source.** Give them [agpl-guide.en.md](agpl-guide.en.md) and [china-law.en.md](china-law.en.md).

**Engineering thinks compliance is legal's job.** Put checks in CI and the PR template so it becomes part of the workflow.

**We audited once and stopped.** Compliance is a continuing obligation. Review every 6 months; full audit annually.

**Our SBOM is hand-maintained.** It will be stale within three months. Automate it.

**Nobody watches our source links.** Monitor them. This is the most common failure.

**We don't know what to keep.** See [compliance-playbook.en.md](compliance-playbook.en.md).

**When asked "are you compliant", what do we say?** Provide the SBOM, assessments, and source archives. That beats any verbal assurance.

## Special cases

**AGPL in a military project.** AGPL does not restrict fields of use, but export control and other laws apply.

**AGPL in a medical device.** Not prohibited, but medical device regulation (FDA, NMPA) applies separately.

**Our product is adopted by government.** They may require an SBOM and compliance statement.

**We open-sourced a project and now want to commercialize.** Dual licensing is possible, but you need a CLA to license commercially on your own.

**We want to donate the project to a foundation.** Requires handling copyright assignment and CLAs.

**A large company uses our project and never contributes.** AGPL permits that. Changing it means no longer being open source.

**Someone impersonates our project name.** Trademark issue — follow the process in TRADEMARK.md.

**A fork surpasses the original.** That is the design intent. Your advantages are brand, community, and the commercial channel.

**We want to stop maintaining it.** State the status clearly in the README. The worst option is pretending.

**We received a malicious compliance complaint.** Preserve evidence, respond in writing with facts, escalate legally if needed. Do not argue publicly.
