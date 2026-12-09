# Scenarios (English)

> 60 concrete situations: **situation → conclusion → basis → next step**.
> Chinese original: [../scenarios.md](../scenarios.md).

## A. Internal use

**A1. Intranet deployment, employees only.** ✅ No obligations. Basis: Section 2.5 —
non-conveying acts carry no conditions; employees are the same legal entity.

**A2. Intranet, but operations is an outsourced firm.** ⚠️ Depends. If they only operate
the service (restart, read logs) without using its features through the interface,
usually internal. If they use the system UI to process business, that is third-party
interaction → Section 13 applies (if you modified it).

**A3. We modified it and use it only internally.** ✅ No obligations. Section 0.4
(private modification) and Section 2.5.

**A4. Distributed to 5 branches, all separate legal entities.** ❌ Distribution. Provide
the Corresponding Source, or centralize deployment and let branches access it.

**A5. Distributed across departments of the same entity.** Usually not distribution.
Keep evidence of the single-entity structure.

**A6. Employees work from home via VPN.** ✅ Still internal.

**A7. Internal tool as a Docker image in a private registry.** ⚠️ Usually not
distribution if only employees can pull and the image doesn't leave. Control registry access.

**A8. We want to open-source an internal tool containing business logic.** Allowed, but
clean first: strip business logic, scan for secrets, check third-party licenses.

**A9. We opened demo accounts to the public.** ❌ External service. Close the demo,
provide source, or buy a license.

**A10. Deployed at the customer's site, customer operates it.** ❌ Distribution
(Section 6) + network interaction (Section 13). Attach the source package and add a UI endpoint.

## B. Network services

**B1. SaaS, no code changes.** Section 13 not triggered. Offering a source link anyway
is recommended.

**B2. We changed three config lines — is that modification?** Depends on whether the
config changes behavior. If it changes logic or output, yes; if it's just connection
parameters, usually not.

**B3. We only changed UI copy.** Modification. Fulfil Section 13.

**B4. Our SaaS is registration-only, not public.** Still a third-party service. Section
13 says "users interacting remotely", not "the public".

**B5. We offer an API with no UI.** Section 13 still applies. Provide the endpoint in the
API docs and developer console.

**B6. We only relay requests to an upstream hosted model.** ⚠️ Depends. If you don't
deploy this program, usually not applicable; if you deploy it as an orchestration layer,
it applies. Draw the architecture.

**B7. We sell the SaaS for on-premises deployment.** ❌ Distribution + customer
interaction. Deliver the source package, a UI endpoint, and build instructions.

**B8. The service only runs 9–18 on weekdays.** Still a service.

**B9. A public demo with no registration.** ❌ External service. Provide an endpoint or
close the demo.

**B10. Closed frontend, AGPL modified backend.** ⚠️ Highest-risk combination. If they
share code or are built together, treat as one work; if the frontend is a generic,
independently replaceable SPA, argue independence with documentation. **When unsure,
open-source the whole thing or buy a license.**

## C. Distribution

**C1. Public Docker registry.** ❌ Distribution. Attach the source download to the tag
page or the same release page.

**C2. Image only, source in a private repo.** ❌ Non-compliant. Section 6.d requires
equivalent, free access from the same place.

**C3. Source package without build scripts.** ❌ Incomplete. Section 1.4 includes scripts
controlling generation and installation.

**C4. The source package contains our key files.** Critical. Rotate the keys, repackage,
add a scan gate.

**C5. We sell installers and provide source by email on request.** ⚠️ Written offers are
only for physical media. Network distribution requires 6.d.

**C6. We distribute compiled WASM.** ❌ Object code distribution. Provide the source.

**C7. We ship a self-extracting installer.** ❌ Distribution. Provide the source.

**C8. One customer, free trial.** ❌ Still distribution.

**C9. The customer wants a "contains no open source" statement.** ❌ Can't sign if it's
true. Declare accurately with an SBOM.

**C10. We want to give the source only to the customer, not the public.** ✅ Allowed in
distribution scenarios. Section 6 requires providing it to recipients.

## D. Architecture

**D1. Invoking the executable via subprocess.** ✅ Usually not a derivative. Avoid
exchanging internal data structures over pipes.

**D2. Calling the service over gRPC.** ✅ Usually not. Keep deployments independent.

**D3. Dynamically linking the library.** ⚠️ Very likely a derivative. Move to a separate
process or buy a license.

**D4. Static linking.** ❌ Derivative. Open-source, replace, or buy.

**D5. Loading it as an in-process plugin.** ❌ Derivative.

**D6. Using it as a CI build tool.** ✅ Usually not. If you distribute the tool, the
distribution obligations still apply.

**D7. Generated code we want to keep closed.** ✅ Usually fine (Section 2.3). Check
whether the output embeds large fixed blocks from the generator.

**D8. Shared database with an AGPL service.** ✅ Usually not. Avoid sharing internal
table structures and write ordering.

**D9. Separate containers.** ✅ Favorable signal, not decisive. Separate builds, separate
releases, API communication.

**D10. Same Kubernetes cluster.** Doesn't change the analysis. Focus on code and build.

**D11. Our frontend imports the backend's type definitions.** ⚠️ Raises coupling. Extract
the types into an independent package with no AGPL dependency.

**D12. Forked, 40% changed, same name.** ❌ Trademark violation (code compliance aside).
Rename and note the source.

## E. Hardware

**E1. Smart speaker shipping the project.** ❌ Distribution + Installation Information
required.

**E2. Locked bootloader.** ❌ Violates Section 6. Provide an unlock path, replace the
component, or buy a license.

**E3. "Unofficial firmware detected → refuse to boot".** ❌ Violates the Installation
Information requirement. Remove the mechanism.

**E4. Burned into ROM, nobody can change it.** ✅ Installation Information may be
exempt; the source obligation remains.

**E5. Industrial controller.** ⚠️ Distribution; Installation Information usually not
required. If also sold to individuals, treat as a consumer product.

**E6. In-vehicle system.** ⚠️ Distribution; User Product status disputed. Handle to the
strictest standard.

**E7. We only sell hardware, software is free.** Doesn't change the analysis.

**E8. OTA firmware updates.** ❌ Distribution. Provide the source endpoint in the update
page or on-device UI.

## F. Commercial

**F1. We want closed-source use without buying.** ❌ Three paths only: change the
architecture, open-source, or buy.

**F2. Our policy bans AGPL but technically it's fine.** You need a commercial license as
the compliance document.

**F3. We've been live for two years and just found out.** ⚠️ Act now. Section 8's 30-day
cure window applies to first notices.

**F4. How much does a license cost?** Scenario-based, not published.

**F5. After buying, must we still open-source?** No, within the licensed scope. Section
5.c recognizes separately obtained permissions.

**F6. We want OEM embedding.** Requires an OEM license.

**F7. The vendor says their product contains no open source.** ❌ Nearly impossible. Ask
for an SBOM.

**F8. A tender requires declaring open source components.** Declare accurately; attach
LICENSE, SBOM, and the assessment record.

**F9. The customer demands indemnity for open source issues.** Negotiable, but limit the
scope to direct losses from your own non-fulfilment.

**F10. An acquirer asks for compliance material.** Prepare SBOM + assessments + source
archives.

## G. Community

**G1. I don't want to sign the CLA.** The PR won't be merged. Sign it, or fork.

**G2. I'm an employee, I wrote it on work time.** You need employer authorization. Use
the corporate contributor process.

**G3. Fork and relicense as MIT.** ❌ Not allowed. Derivatives must stay AGPL-3.0.

**G4. Fork and use closed-source commercially.** ❌ Not without a commercial license.

**G5. Fork and keep the original name.** ❌ Trademark violation.

**G6. Writing "based on agentdev" in my README.** ✅ Allowed and encouraged.

**G7. Bundling it into my commercial distribution.** ✅ Allowed, with full distribution
obligations.

**G8. I found a vulnerability and want to publish it.** ❌ Report privately.

**G9. My feature request was rejected.** Normal. Ask for specifics, or fork.

**G10. Paid training based on this project.** ✅ Allowed. If you distribute modified code
during training, AGPL applies.

## H. Disputes

**H1. I received a compliance notice.** Act immediately. Section 8's 30-day window.

**H2. We believe they're wrong.** Respond in writing with the architectural basis.

**H3. We're past the deadline — can we still fix it?** Negotiable, but the infringement
period that already occurred remains.

**H4. Our repo was taken down by a platform complaint.** Remediate first, then appeal.

**H5. We were ordered to stop the service.** That is a preliminary injunction — the most
expensive outcome. Stop, involve legal, assess settlement.

**H6. Someone uses our code without open-sourcing.** Notice → 30-day cure → escalate.

**H7. Someone uses our project name.** Trademark process.

**H8. Someone turned our open source project into a closed SaaS.** That is exactly the
scenario AGPL addresses. Gather evidence → notice → require open-sourcing or a license.

**H9. Upstream changed from MIT to SSPL.** Stay on the last permissive version and
self-maintain.

**H10. Our dependency was archived with a high-severity vulnerability.** Replace it or
fork and maintain it.
