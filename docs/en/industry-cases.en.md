# Industry Scenarios (English)

> Pattern-based examples, not real companies. Chinese original:
> [../industry-cases.md](../industry-cases.md). Not legal advice.

## SaaS / cloud

### 1-1 Multi-tenant SaaS

**Scenario**: rebuilt as a multi-tenant platform, with customer access through a browser
and subscription billing. Custom SPA frontend, backend based on this project.

**Verdict**: ❌ **Section 13 triggered: source must be provided**

**Reasoning**: Modified + network interaction + third-party service. All three conditions met.

**Risk**: High. This is the core scenario AGPL targets.

**Actions**:
- The complete Corresponding Source is to be offered prominently in the login footer or on
  the "About" page.
- The source must include all modifications, build scripts and the frontend (where judged
  part of the same work).
- The link must be permanent, free, and require no login.

**Where this is impossible**: purchase a commercial license.

### 1-2 API only, no UI

**Verdict**: ❌ **Section 13 still triggered**

Section 13 refers to "users interacting with it remotely through a computer network"; no
graphical interface is required. API calls constitute interaction.

**Action**: source access is to be offered on the API documentation landing page and in the
developer console.

### 1-3 Unmodified deployment

**Verdict**: ✅ **Section 13 not triggered**

Section 13 presupposes modification. Cautions: distribution of binaries to customers still
triggers Section 6; provision of a source link in any event costs nothing and removes
ambiguity.

## Internal enterprise platforms

### 2-1 Purely internal

**Verdict**: ✅ **No obligations**: no distribution, no third-party service.

### 2-2 Customer accounts on an internal system

**Verdict**: ❌ **Section 13 triggered**

Customers are separate legal entities. "Intranet" is not equivalent to "internal". This is
the most common misjudgment.

**Options**: deployment of an **unmodified** copy per customer (Section 13 not triggered,
but Section 6 may be), open-sourcing, or purchase of a license.

### 2-3 Contractors on the intranet

**Verdict**: ⚠️ **Depends on the nature of access**

- Contractors working only at the **code level** → usually not a third-party service.
- Contractors using the **running system** (test accounts, admin console) → third-party
  interaction.

**Recommendation**: isolation of the development environment, deployment of unmodified
copies for contractors, or open-sourcing.

### 2-4 Post-acquisition subsidiary

**Verdict**: ⚠️ **Depends on legal-entity structure**

Same entity → usually internal. Parent/subsidiary → usually external. Open source
compliance is to be added to M&A due diligence (see
[merger-due-diligence.en.md](merger-due-diligence.en.md)).

## Embedded / IoT

### 3-1 Consumer hardware

**Scenario**: smart speaker with a modified version flashed at the factory.

**Verdict**: ❌ **Distribution + Installation Information required**

A smart speaker is a User Product (consumer product).

**Required**: complete Corresponding Source; flashing method, signing keys, unlock
procedure; the technical ability for users to install modified versions; Appropriate Legal
Notices in the UI.

**Where this is impossible**: replace the component or purchase a license. **A locked
bootloader is the classic violation.**

### 3-2 Industrial equipment

**Verdict**: ⚠️ **Distribution, but Installation Information may not apply**

Industrial controllers are usually not User Products. Section 6 source obligations still
apply.

**Caution**: "doubtful cases shall be resolved in favor of coverage"; where the device is
also sold to individuals, it is to be treated as a consumer product.

### 3-3 In-vehicle systems

**Verdict**: ⚠️ **Distribution; User Product status disputed**

Private cars may be consumer products; commercial vehicles are not. The strictest standard
is to be applied: source plus Installation Information.

## AI / model services

### 4-1 Inference service

**Verdict**: ❌ **Section 13 triggered** (if modified)

The Corresponding Source of the orchestration layer is to be provided. **Note**: model
weights are not a derivative work of this project and need not be released.

### 4-2 Training / fine-tuning

**Verdict**: ✅ **Model weights usually not covered**

Program output is not covered (Section 2). Weights are output, not a derivative work.

**Caution**: where training scripts embed this project's code, that part must be
open-sourced. "Calling" and "embedding" are to be distinguished.

### 4-3 Mixing model and code licenses

**Verdict**: ❌ **Not recommended**

Custom model licenses are not OSI-approved, cannot be detected by GitHub, and are written
for weights. Code and model licenses are to be kept separate; see
[model-licenses.en.md](model-licenses.en.md).

## Regulated industries

### 5-1 Bank internal risk system

**Verdict**: ✅ **No obligations** (internal use). Bank compliance policies often exclude
AGPL dependencies regardless, however; a commercial license serves as the compliance
document.

### 5-2 Customer-facing finance app backend

**Verdict**: ❌ **Section 13 triggered**. Financial institutions are highly sensitive to
source disclosure; a commercial license is almost inevitable.

### 5-3 Medical imaging delivered to hospitals

**Verdict**: ❌ **Distribution + network interaction**. Hospitals rarely accept the
requirement that "source must be delivered to the hospital"; a license is to be purchased.

## Open source vendors

### 6-1 Commercial distribution with value-add

**Verdict**: ⚠️ **Depends on packaging**

- Value-add as a **separate process** → may stay closed.
- Compiled into the **same artifact** → the whole must be open.

**Common viable model**: open core + closed enterprise plugin communicating over an API.

### 6-2 Fork, rename, publish

**Verdict**: ✅ **Allowed**, subject to AGPL (retention of notices, whole work under AGPL,
marking of changes) and the trademark policy (non-confusing name).

### 6-3 Managing contributions to a dual-licensed project

**Verdict**: ⚠️ **CLA required**

Without a CLA, external contributors become joint copyright holders, and commercial
licensing becomes impossible. This is irreversible: one merged PR without a CLA permanently
blocks the commercial path.

## Systems integration / outsourcing

### 7-1 Custom development for a client

**Verdict**: ❌ **Distribution — Sections 5 and 6 apply**

The complete Corresponding Source is to be delivered, changes marked, and the whole
licensed under AGPL to the client. **The client cannot be forbidden from redistributing**:
such a contract term is void.

### 7-2 Embedding in a closed delivery

**Verdict**: ❌ **Whole work must be open** (static link / same process). The design is to be
changed to a separate process, or a license purchased.

### 7-3 Compliance statement in a tender

**Verdict**: ✅ **Accurate declaration required**; LICENSE and the compliance record are to
be attached. Where the tender forbids AGPL, the commercial route applies.

## Education and research

### 8-1 Classroom use: ✅ no obligations

### 8-2 Publishing research code: ❌ the whole must be AGPL

A portion cannot be relicensed as MIT where it is a derivative work.

### 8-3 Industry-funded research delivered to a company: ❌ delivery is distribution

The open-source obligation is to be written into the contract at project kickoff.

## Three universal tests

1. **Is it external?** (distribution or network service) → if not, unrestricted.
2. **Was it modified?** → modified + external = provide source.
3. **How tight is the coupling?** → same artifact = open-source the whole.

Where all three tests have been applied and the position remains unclear, a license is to
be purchased.
