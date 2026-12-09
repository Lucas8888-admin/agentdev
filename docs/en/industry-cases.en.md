# Industry Scenarios (English)

> Pattern-based examples, not real companies. Chinese original:
> [../industry-cases.md](../industry-cases.md). Not legal advice.

## SaaS / cloud

### 1-1 Multi-tenant SaaS

**Scenario**: Rebuilt as a multi-tenant platform, customers access via browser,
subscription billing. Custom SPA frontend, backend based on this project.

**Verdict**: ❌ **Section 13 triggered — must provide source**

**Reasoning**: Modified + network interaction + third-party service. All three conditions met.

**Risk**: High. This is the core scenario AGPL targets.

**Actions**:
- Prominently offer the complete Corresponding Source in the login footer or "About" page.
- Source must include all your modifications, build scripts, and the frontend
  (if judged part of the same work).
- The link must be permanent, free, and require no login.

**If impossible**: buy a commercial license.

### 1-2 API only, no UI

**Verdict**: ❌ **Section 13 still triggered**

Section 13 says "users interacting with it remotely through a computer network" —
no graphical interface required. API calls are interaction.

**Action**: offer source access in the API docs landing page and developer console.

### 1-3 Unmodified deployment

**Verdict**: ✅ **Section 13 not triggered**

Section 13 presupposes modification. Cautions: distributing binaries to customers
still triggers Section 6; offering a source link anyway costs nothing and removes
ambiguity.

## Internal enterprise platforms

### 2-1 Purely internal

**Verdict**: ✅ **No obligations** — no distribution, no third-party service.

### 2-2 Customer accounts on an internal system

**Verdict**: ❌ **Section 13 triggered**

Customers are separate legal entities. "Intranet" ≠ "internal". This is the most
common misjudgment.

**Options**: deploy an **unmodified** copy per customer (Section 13 not triggered,
but Section 6 may be), open-source, or buy a license.

### 2-3 Contractors on the intranet

**Verdict**: ⚠️ **Depends on the nature of access**

- Contractors working only at the **code level** → usually not a third-party service.
- Contractors using the **running system** (test accounts, admin console) → third-party interaction.

**Recommendation**: isolate the dev environment, deploy unmodified copies for them,
or open-source.

### 2-4 Post-acquisition subsidiary

**Verdict**: ⚠️ **Depends on legal-entity structure**

Same entity → usually internal. Parent/subsidiary → usually external. Add open
source compliance to M&A due diligence (see [merger-due-diligence.en.md](merger-due-diligence.en.md)).

## Embedded / IoT

### 3-1 Consumer hardware

**Scenario**: Smart speaker with a modified version flashed at the factory.

**Verdict**: ❌ **Distribution + Installation Information required**

A smart speaker is a User Product (consumer product).

**Required**: complete Corresponding Source; flashing method, signing keys, unlock
procedure; the technical ability for users to install modified versions; Appropriate
Legal Notices in the UI.

**If impossible**: replace the component or buy a license. **A locked bootloader is
the classic violation.**

### 3-2 Industrial equipment

**Verdict**: ⚠️ **Distribution, but Installation Information may not apply**

Industrial controllers are usually not User Products. Section 6 source obligations
still apply.

**Caution**: "doubtful cases shall be resolved in favor of coverage" — if the device
is also sold to individuals, treat it as a consumer product.

### 3-3 In-vehicle systems

**Verdict**: ⚠️ **Distribution; User Product status disputed**

Private cars may be consumer products; commercial vehicles are not. Handle to the
strictest standard: source + Installation Information.

## AI / model services

### 4-1 Inference service

**Verdict**: ❌ **Section 13 triggered** (if modified)

Provide the orchestration layer's Corresponding Source. **Note**: model weights are
not a derivative work of this project and need not be released.

### 4-2 Training / fine-tuning

**Verdict**: ✅ **Model weights usually not covered**

Program output is not covered (Section 2). Weights are output, not a derivative work.

**Caution**: if training scripts embed this project's code, that part must be
open-sourced. Distinguish "calling" from "embedding".

### 4-3 Mixing model and code licenses

**Verdict**: ❌ **Not recommended**

Custom model licenses are not OSI-approved, GitHub cannot detect them, and the
text is written for weights. Keep code and model licenses separate; see
[model-licenses.en.md](model-licenses.en.md).

## Regulated industries

### 5-1 Bank internal risk system

**Verdict**: ✅ **No obligations** (internal use). But bank compliance policies
often exclude AGPL dependencies regardless — a commercial license serves as the
compliance document.

### 5-2 Customer-facing finance app backend

**Verdict**: ❌ **Section 13 triggered**. Financial institutions are highly
sensitive to source disclosure; a commercial license is almost inevitable.

### 5-3 Medical imaging delivered to hospitals

**Verdict**: ❌ **Distribution + network interaction**. Hospitals rarely accept
"source must be delivered to the hospital" — buy a license.

## Open source vendors

### 6-1 Commercial distribution with value-add

**Verdict**: ⚠️ **Depends on packaging**

- Value-add as a **separate process** → may stay closed.
- Compiled into the **same artifact** → the whole must be open.

**Common viable model**: open core + closed enterprise plugin communicating over an API.

### 6-2 Fork, rename, publish

**Verdict**: ✅ **Allowed**, subject to AGPL (keep notices, whole work AGPL, mark
changes) and the trademark policy (non-confusing name).

### 6-3 Managing contributions to a dual-licensed project

**Verdict**: ⚠️ **CLA required**

Without a CLA, external contributors become joint copyright holders and you cannot
license commercially. This is irreversible — one merged PR without a CLA permanently
blocks the commercial path.

## Systems integration / outsourcing

### 7-1 Custom development for a client

**Verdict**: ❌ **Distribution — Sections 5 and 6 apply**

Deliver the complete Corresponding Source, mark changes, license the whole under
AGPL to the client. **You cannot forbid the client from redistributing** — such a
contract term is void.

### 7-2 Embedding in a closed delivery

**Verdict**: ❌ **Whole work must be open** (static link / same process). Change to
a separate process, or buy a license.

### 7-3 Compliance statement in a tender

**Verdict**: ✅ **Declare accurately**, attach LICENSE and the compliance record. If
the tender forbids AGPL, go commercial.

## Education and research

### 8-1 Classroom use — ✅ no obligations.

### 8-2 Publishing research code — ❌ the whole must be AGPL. You cannot relicense
your portion as MIT if it is a derivative work.

### 8-3 Industry-funded research delivered to a company — ❌ delivery is distribution.
Write the open-source obligation into the contract at project kickoff.

## Three universal lines

1. **Is it external?** (distribution or network service) → if not, unrestricted.
2. **Did you modify it?** → modified + external = provide source.
3. **How tight is the coupling?** → same artifact = open-source the whole.

Past all three and still stuck, it's time to buy a license.
