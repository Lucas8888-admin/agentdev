# Scenarios (English)

> 60 concrete situations: **situation → conclusion → basis → next step**.
> Chinese original: [../scenarios.md](../scenarios.md).

## A. Internal use

**A1. Intranet deployment, employees only.** ✅ No obligations. Basis: Section 2.5 —
non-conveying acts carry no conditions; employees are the same legal entity.

**A2. Intranet, but operations is an outsourced firm.** ⚠️ Depends. Where the firm
only operates the service (restart, read logs) without using its features through the
interface, the arrangement is usually internal. Where it uses the system UI to process
business, that is third-party interaction → Section 13 applies (where the program has
been modified).

**A3. We modified it and use it only internally.** ✅ No obligations. Section 0.4
(private modification) and Section 2.5.

**A4. Distributed to 5 branches, all separate legal entities.** ❌ Distribution. The
Corresponding Source must be provided, or deployment centralized with branch access.

**A5. Distributed across departments of the same entity.** Usually not distribution.
Evidence of the single-entity structure should be retained.

**A6. Employees work from home via VPN.** ✅ Still internal.

**A7. Internal tool as a Docker image in a private registry.** ⚠️ Usually not
distribution where only employees can pull and the image does not leave. Registry
access should be controlled.

**A8. We want to open-source an internal tool containing business logic.** Allowed,
subject to prior cleansing: business logic should be stripped, secrets scanned for,
and third-party licenses checked.

**A9. We opened demo accounts to the public.** ❌ External service. The demo should be
closed, the source provided, or a commercial license obtained.

**A10. Deployed at the customer's site, customer operates it.** ❌ Distribution
(Section 6) + network interaction (Section 13). The source package should be attached
and a UI endpoint added.

## B. Network services

**B1. SaaS, no code changes.** Section 13 not triggered. Publication of a source link
is nonetheless recommended.

**B2. We changed three config lines — is that modification?** Depends on whether the
config changes behavior. Where it changes logic or output, yes; where it consists
merely of connection parameters, usually not.

**B3. We only changed UI copy.** Modification. Section 13 must be fulfilled.

**B4. Our SaaS is registration-only, not public.** Still a third-party service.
Section 13 refers to "users interacting remotely", not to "the public".

**B5. We offer an API with no UI.** Section 13 still applies. The endpoint should be
provided in the API documentation and the developer console.

**B6. We only relay requests to an upstream hosted model.** ⚠️ Depends. Where this
program is not deployed, the section is usually not applicable; where it is deployed
as an orchestration layer, it applies. The architecture should be documented.

**B7. We sell the SaaS for on-premises deployment.** ❌ Distribution + customer
interaction. The source package, a UI endpoint, and build instructions must be
delivered.

**B8. The service only runs 9–18 on weekdays.** Still a service.

**B9. A public demo with no registration.** ❌ External service. An endpoint should be
provided or the demo closed.

**B10. Closed frontend, AGPL modified backend.** ⚠️ Highest-risk combination. Where
the two share code or are built together, they are treated as one work; where the
frontend is a generic, independently replaceable SPA, independence may be argued with
documentation. **Where the position is uncertain, the whole work should be
open-sourced or a commercial license obtained.**

## C. Distribution

**C1. Public Docker registry.** ❌ Distribution. The source download should be
attached to the tag page or the same release page.

**C2. Image only, source in a private repo.** ❌ Non-compliant. Section 6.d requires
equivalent, free access from the same place.

**C3. Source package without build scripts.** ❌ Incomplete. Section 1.4 includes
scripts controlling generation and installation.

**C4. The source package contains our key files.** Critical. The keys should be
rotated, the package rebuilt, and a scan gate added.

**C5. We sell installers and provide source by email on request.** ⚠️ Written offers
are only for physical media. Network distribution requires 6.d.

**C6. We distribute compiled WASM.** ❌ Object code distribution. The source must be
provided.

**C7. We ship a self-extracting installer.** ❌ Distribution. The source must be
provided.

**C8. One customer, free trial.** ❌ Still distribution.

**C9. The customer wants a "contains no open source" statement.** ❌ Cannot be signed
if it is true. Declaration should be accurate and supported by an SBOM.

**C10. We want to give the source only to the customer, not the public.** ✅ Allowed
in distribution scenarios. Section 6 requires provision to recipients.

## D. Architecture

**D1. Invoking the executable via subprocess.** ✅ Usually not a derivative. Internal
data structures should not be exchanged over pipes.

**D2. Calling the service over gRPC.** ✅ Usually not. Deployments should be kept
independent.

**D3. Dynamically linking the library.** ⚠️ Very likely a derivative. A separate
process should be used, or a commercial license obtained.

**D4. Static linking.** ❌ Derivative. The work should be open-sourced, the library
replaced, or a commercial license obtained.

**D5. Loading it as an in-process plugin.** ❌ Derivative.

**D6. Using it as a CI build tool.** ✅ Usually not. Where the tool is distributed,
the distribution obligations still apply.

**D7. Generated code we want to keep closed.** ✅ Usually acceptable (Section 2.3).
The output should be checked for large fixed blocks originating in the generator.

**D8. Shared database with an AGPL service.** ✅ Usually not. Internal table structures
and write ordering should not be shared.

**D9. Separate containers.** ✅ Favorable signal, not decisive. Separate builds,
separate releases, API communication.

**D10. Same Kubernetes cluster.** Does not change the analysis. The analysis turns on
code and build.

**D11. Our frontend imports the backend's type definitions.** ⚠️ Raises coupling. The
types should be extracted into an independent package with no AGPL dependency.

**D12. Forked, 40% changed, same name.** ❌ Trademark violation (code compliance
aside). A new name should be adopted and the source noted.

## E. Hardware

**E1. Smart speaker shipping the project.** ❌ Distribution + Installation Information
required.

**E2. Locked bootloader.** ❌ Violates Section 6. An unlock path must be provided, the
component replaced, or a commercial license obtained.

**E3. "Unofficial firmware detected → refuse to boot".** ❌ Violates the Installation
Information requirement. The mechanism must be removed.

**E4. Burned into ROM, not modifiable.** ✅ Installation Information may be exempt;
the source obligation remains.

**E5. Industrial controller.** ⚠️ Distribution; Installation Information usually not
required. Where also sold to individuals, it is treated as a consumer product.

**E6. In-vehicle system.** ⚠️ Distribution; User Product status disputed. Handling
should follow the strictest standard.

**E7. We only sell hardware, software is free.** Does not change the analysis.

**E8. OTA firmware updates.** ❌ Distribution. The source endpoint should be provided
in the update page or the on-device UI.

## F. Commercial

**F1. We want closed-source use without buying.** ❌ Three paths only: change the
architecture, open-source the work, or obtain a commercial license.

**F2. Our policy bans AGPL although technically it would be compliant.** A commercial license is
required as the compliance document.

**F3. We have been live for two years and only recently discovered it.** ⚠️ Immediate
action is required. Section 8's 30-day cure window applies to first notices.

**F4. How much does a license cost?** Scenario-based, not published.

**F5. After buying, must we still open-source?** No, within the licensed scope.
Section 5.c recognizes separately obtained permissions.

**F6. We want OEM embedding.** Requires an OEM license.

**F7. The vendor says their product contains no open source.** ❌ Nearly impossible.
An SBOM should be requested.

**F8. A tender requires declaring open source components.** Declaration should be
accurate; LICENSE, SBOM, and the assessment record should be attached.

**F9. The customer demands indemnity for open source issues.** Negotiable, but the
scope should be limited to direct losses from the supplier's own non-fulfilment.

**F10. An acquirer asks for compliance material.** SBOM, assessments, and source
archives should be prepared.

## G. Community

**G1. Reluctance to sign the CLA.** The PR will not be merged. The CLA must be signed,
or the project forked.

**G2. Work written by an employee during work time.** Employer authorization is
required. The corporate contributor process applies.

**G3. Fork and relicense as MIT.** ❌ Not allowed. Derivatives must stay AGPL-3.0.

**G4. Fork and use closed-source commercially.** ❌ Not without a commercial license.

**G5. Fork and keep the original name.** ❌ Trademark violation.

**G6. Writing "based on agentdev" in a README.** ✅ Allowed and encouraged.

**G7. Bundling it into a commercial distribution.** ✅ Allowed, with full distribution
obligations.

**G8. Discovery of a vulnerability intended for publication.** ❌ Private reporting is
required.

**G9. A rejected feature request.** Normal. Specifics should be requested, or the
project forked.

**G10. Paid training based on this project.** ✅ Allowed. Where modified code is
distributed during training, the AGPL applies.

## H. Disputes

**H1. Receipt of a compliance notice.** Immediate action is required. Section 8's
30-day window.

**H2. We believe they are wrong.** A written response with the architectural basis
should be provided.

**H3. Remediation after the deadline.** Negotiable, but the infringement period that
has already occurred remains.

**H4. Our repo was taken down by a platform complaint.** Remediation precedes appeal.

**H5. We were ordered to stop the service.** That is a preliminary injunction, the
most expensive outcome. The service should be stopped, legal counsel involved, and
settlement assessed.

**H6. Someone uses our code without open-sourcing.** Notice → 30-day cure → escalate.

**H7. Someone uses our project name.** Trademark process.

**H8. Someone turned our open source project into a closed SaaS.** That is precisely
the scenario AGPL addresses. Evidence should be gathered, notice given, and
open-sourcing or a license required.

**H9. Upstream changed from MIT to SSPL.** The last permissive version should be
retained and self-maintained.

**H10. Our dependency was archived with a high-severity vulnerability.** It should be
replaced, or forked and maintained.
