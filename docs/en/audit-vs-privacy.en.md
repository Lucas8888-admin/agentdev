# Audit Rights vs. Data Protection

> Chinese original: [../audit-vs-privacy.md](../audit-vs-privacy.md).

A commercial license requires logs, staff interviews, or the auditor inside production. GDPR and PIPL say you cannot. Which duty wins?

Neither. **Both must be satisfied, so the audit scope has to be redesigned.** Most such conflicts are not legal but the residue of lazy drafting: someone wrote "audit" for "access to everything", and every item crosses a line.

Audiences: negotiators of commercial licences and OEM deals; teams blocked by DPA audit clauses; anyone answering "can we see the logs" in due diligence.

## AGPL itself grants no audit right

**AGPL-3.0 contains no audit clause.** The licensor has no right to enter your systems, inspect logs, or count installations. Enforcement is indirect: breach, termination under §8, a copyright claim — negotiation or litigation, never inspection.

AGPL requires you to **provide** source, not to **prove to someone** that you did. A customer saying "you are AGPL, so we audit whether you open-sourced" wants a contract right, not a license right.

Audit rights have five sources, of very different strength:

| Source | Typical wording | Strength | Room to negotiate |
|---|---|---|---|
| Commercial license (dual licensing, per-install fees) | Notice + on-site audit + back-payment | Strong | Small; scope and frequency negotiable |
| OEM / embedded distribution | Document reconciliation + sampling | Medium | Medium |
| Enterprise procurement, questionnaires | Questionnaire + evidence + limited on-site | Weak to medium | Large |
| Investment due diligence / M&A | Data room + management interviews | Medium, short window | Large |
| Processor audit duty in a DPA | GDPR Art. 28(3)(h) | Statutory, but scope is contractual | Medium |

GDPR Art. 28(3)(h) requires a processor to allow and contribute to audits, including inspections, by the controller or its mandated auditor — a **statutory duty**, not a bargaining chip. Yet it says only "allow and contribute": no scope, frequency, notice, or data form. Those live in the contract, so **the conflict is resolved at drafting, not execution**.

## What an audit request typically covers

| Request | Usual wording | Data involved | Risk |
|---|---|---|---|
| Installation counts | "Deployed instances in the past 12 months" | Usually aggregate | Low |
| Deployment architecture | "Architecture and data-flow diagrams" | May expose topology and dependencies | Low to medium |
| Source comparison | "Change records and corresponding source" | No personal data itself | Low, but archives carry extras |
| Log sampling | "Access logs for a given window" | IPs, user IDs, request bodies | High |
| Staff interviews | "Interview the ops and engineering leads" | Employee data, performance context | Medium to high |
| On-site entry | "Auditor enters the data centre or cloud console" | Everything | High |

**Requests closer to a conclusion carry less risk; requests closer to raw data carry more.** Audit-clause design pushes the counterparty's ask from right to left.

## Where the conflicts are

### Personal data leaving the country

Auditors are often abroad, so logs cross a border. PIPL Art. 38 requires a security assessment, standard contract, or certification; Art. 39 notice and separate consent; Art. 55 a prior impact assessment. GDPR Chapter V requires adequacy or Art. 46 safeguards.

Two errors recur:

- **Treating "audit" as an exemption.** A lawful basis answers "may we process", not "may we export".
- **Treating "shared drive, let them download" as not a transfer.** It is one — possibly unauthorised access — and you lose control of the data.

### Employee data

Interview notes, rotas, and performance-linked schedules are employee personal data, needing their own basis and notice. Worse, an opinion of a colleague is that colleague's personal data, never consented to.

### Customer logs

You are the processor, the customer the controller. Passing customer data to an auditor adds a sub-processor or exceeds the agreed purpose — GDPR Art. 28(2).

One missed detail: **multi-tenant logs are mixed.** An auditor commissioned by customer A receives customer B's tenant data — out-of-scope disclosure, no consent, no notice.

### Trade secrets and auditor confidentiality

An NDA binds the auditor, not the report forwarded across the customer's affiliates, papers retained inside the firm, or the same firm serving your competitor behind "Chinese walls".

So the clause is three terms: conclusions or raw evidence, retention, destruction.

## Three ways out

### Technical isolation

Give the other side a bounded observation window, not system access.

- **Audit proxy**: fixed read-only query endpoints, every access logged. They get "active instances last 12 months", not the database.
- **Read-only replica**: production copied to an isolated environment; the auditor sees only the replica, which has a lifetime.
- **Least-privilege account**: if unavoidable, one database, one table, read-only, expiring.

Precondition: the ask is "verify a fact", not "gather evidence". In enforcement you negotiate execution, never scope.

### Aggregation and pseudonymisation

| Technique | Fits | Does not fit |
|---|---|---|
| Aggregate statistics (counts, quantiles) | Installation counts, call volumes, error rates | Anything needing row-level checking |
| k-anonymity (output when group ≥ k) | Per-region or per-tenant statistics | Small customer bases; k must match re-identification risk |
| Pseudonymisation (salted hashes) | Correlation without identity | Still personal data if the salt or mapping is obtainable |
| Differential privacy | Published statistics | Audit evidence; noise breaks verifiability |

**Pseudonymisation is not anonymisation.** A hashed identifier stays personal data while a salt or mapping links it back.

Field-whitelist export is cheapest: decide which fields may leave, then let the script produce only those.

```bash
# The auditor wants "log sampling": whitelisted, redacted fields, not database access
zcat app-2026-03-*.log.gz \
  | jq -c '{ts, level, route, status, latency_ms}' \
  > audit-sample-2026-03.jsonl

# Confirm no direct identifiers remain before delivery (expect 0)
grep -cE '([0-9]{1,3}\.){3}[0-9]{1,3}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+' \
  audit-sample-2026-03.jsonl
```

This verifies absence of identifiers, not non-re-identifiability; if a sample isolates a person, go back to k-anonymity.

### Third-party structures

- **Escrow**: source or data held by a neutral party, released on a trigger. Solves "the supplier disappears", not "we suspect a breach". Constantly misapplied.
- **Independent auditor**: jointly appointed in writing, conclusion-only report (SOC-style), never raw logs. Best fit for "independent verification" plus "no raw data leak".

| Design | Solves | Does not solve | Precondition |
|---|---|---|---|
| Technical isolation | Downgrades "access" to "query" | A counterparty insisting on raw evidence | You can build audit endpoints |
| Aggregation, pseudonymisation | Removes most personal data exposure | Row-level verification | The model supports aggregation |
| Third-party audited | Distrust in both directions | Cost, lead time | Both sides accept one auditor |

## Demand, refuse, negotiate

| Request | Verdict | Basis |
|---|---|---|
| Component list / SBOM export | Can demand | No personal data; ordinary evidence |
| Aggregate installation counts | Can demand | Billing basis of a commercial license |
| Redacted architecture and data-flow diagrams | Can demand | No personal data disclosure |
| Change records and source comparison | Can demand | Owed under §13 anyway, see [Source obligations](agpl-source-and-secrecy.en.md) |
| Read-only production DB account | Can refuse | Exceeds necessity; violates minimisation |
| Full raw log export | Can refuse | Third-party personal data; no lawful basis |
| Staff interviews (performance context) | Can refuse | Employee personal data, not needed for the audit |
| Original customer contracts | Negotiate | Third-party secrets; offer a summary |
| Log transfer to an overseas auditor | Negotiate; refuse by default | PIPL Art. 38, 39; GDPR Ch. V; assess first |
| On-site entry to the data centre or console | Negotiate | Read-only replica, accompanied access |

**"Can refuse" does not mean "always refuse".** It means you have legal grounds — leverage. The dangerous move is agreeing now and objecting later, when the clause is an annex.

## What the clause should say

Eight requirements; check the contract and fill the gaps.

- [ ] State the **purpose** (license scope, security controls), not a blanket "audit of compliance"
- [ ] State **frequency and notice** (once per 12 months, 30 days' written notice); delete "at any reasonable time"
- [ ] Use an **enumeration** of material types, not "access to systems and records"
- [ ] State **exclusions**: production database access, full log export, employee interviews by default
- [ ] Agree the **data form**: aggregate results or redacted samples only; raw data stays in-country
- [ ] Agree the **cross-border term**: in-country in principle; on unavoidable export, the recipient completes the procedure and bears the consequences
- [ ] Agree **auditor qualification and confidentiality**: mutually approved in writing, NDA, no direct competitors, report limited to what is necessary
- [ ] Agree **cost, retention, destruction**: who pays, how long papers are kept, destruction and certification

A skeleton to adapt:

```yaml
audit:
  purpose: verify_license_scope_and_security_controls
  frequency: max_once_per_12_months
  notice: 30_days_written
  scope:
    - installation_count_report        # aggregated
    - architecture_questionnaire       # redacted
    - source_manifest_comparison       # inventory
    - security_control_evidence        # report
  excluded:
    - production_database_access
    - raw_log_export
    - employee_interviews
  data_form:
    pii: aggregated_or_pseudonymized_only
    k_anonymity_min_group: 5
    raw_data_export: prohibited
  cross_border:
    default: in_country
    exception: receiver_completes_legal_procedure
  auditor:
    selection: mutual_written_approval
    nda: required
    competitor_conflict: prohibited
  deliverables:
    report: conclusion_only
    working_papers_retention_days: 90
    destruction_certificate: required
  cost: borne_by_requesting_party
```

## A cautionary case

Invented; the structure is real.

A European customer slipped a standard clause into a procurement contract: "the supplier shall permit the customer and its designated auditors to access systems and records related to the agreement at any reasonable time." The supplier signed to keep the deal.

Two years on, the group delegated the audit to an overseas affiliate and demanded six months of full access logs on its global audit platform. The supplier complied — "the contract says cooperate".

Three consequences:

1. **Unlawful cross-border transfer.** The logs held EU and third-country personal data; no procedure completed, no transfer impact assessment.
2. **Out-of-scope disclosure to other tenants.** The logs carried other customers' data, never consented to or notified.
3. **Employee data without a basis.** Interview notes entered the working papers; the employees were never told.

The lesson is not "never sign an audit clause" but that **the cost lands on execution day, not signing day**. Broad wording hands scope control to a counterparty with no incentive to protect your compliance.

Rewrite it as four: "aggregate reports and redacted samples within the agreed scope"; "once per 12 months on 30 days' written notice"; "an independent third party approved in writing under NDA"; "in-country in principle, the recipient completing the legal procedure if export is unavoidable"

Related: [DPA clause guide](dpa-clause-guide.en.md), [Incident notification](incident-notification.en.md).
