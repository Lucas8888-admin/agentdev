# Audit Rights vs. Data Protection

> Chinese original: [../audit-vs-privacy.md](../audit-vs-privacy.md).

A commercial license may require logs, staff interviews, or the auditor's presence inside production. GDPR and PIPL prohibit such disclosure. The question is which duty prevails.

Neither duty prevails. **Both must be satisfied, and the audit scope must therefore be redesigned.** Most such conflicts are not legal in origin; they are the residue of imprecise drafting, in which audit was written where access to everything was intended, with the result that every item crosses a line.

Audiences: negotiators of commercial licences and OEM agreements; teams blocked by DPA audit clauses; and those responsible for answering questions about access to logs in due diligence.

## The AGPL itself grants no audit right

**AGPL-3.0 contains no audit clause.** The licensor has no right to enter the licensee's systems, inspect logs, or count installations. Enforcement is indirect: breach, termination under §8, or a copyright claim, pursued through negotiation or litigation, never through inspection.

The AGPL requires the licensee to **provide** source, not to **prove to another party** that it has done so. A customer assertion that the AGPL permits an audit of whether source was published seeks a contract right, not a license right.

Audit rights derive from five sources of very different strength:

| Source | Typical wording | Strength | Room to negotiate |
|---|---|---|---|
| Commercial license (dual licensing, per-install fees) | Notice, on-site audit, and back-payment | Strong | Small; scope and frequency negotiable |
| OEM / embedded distribution | Document reconciliation and sampling | Medium | Medium |
| Enterprise procurement, questionnaires | Questionnaire, evidence, limited on-site | Weak to medium | Large |
| Investment due diligence / M&A | Data room and management interviews | Medium, short window | Large |
| Processor audit duty in a DPA | GDPR Art. 28(3)(h) | Statutory, but scope is contractual | Medium |

GDPR Art. 28(3)(h) requires a processor to allow and contribute to audits, including inspections, by the controller or its mandated auditor; this is a **statutory duty**, not a bargaining position. The provision states only that audits are to be allowed and supported, and specifies no scope, frequency, notice, or data form. Those matters reside in the contract, so **the conflict is resolved at drafting, not at execution**.

## Typical scope of an audit request

| Request | Usual wording | Data involved | Risk |
|---|---|---|---|
| Installation counts | "Deployed instances in the past 12 months" | Usually aggregate | Low |
| Deployment architecture | "Architecture and data-flow diagrams" | May expose topology and dependencies | Low to medium |
| Source comparison | "Change records and corresponding source" | No personal data itself | Low, but archives carry extras |
| Log sampling | "Access logs for a given window" | IPs, user IDs, request bodies | High |
| Staff interviews | "Interview the ops and engineering leads" | Employee data, performance context | Medium to high |
| On-site entry | "Auditor enters the data centre or cloud console" | Everything | High |

**Requests that approach a conclusion carry less risk; requests that approach raw data carry more.** The design of the audit clause moves the counterparty's request from the right of the table to the left.

## Sources of conflict

### Cross-border transfer of personal data

Auditors are frequently located abroad, so logs cross a border. PIPL Art. 38 requires a security assessment, a standard contract, or certification; Art. 39 requires notice and separate consent; Art. 55 requires a prior impact assessment. GDPR Chapter V requires an adequacy decision or the safeguards provided for in Art. 46.

Two errors recur:

- **Treating audit as an exemption.** A lawful basis answers whether processing is permitted, not whether export is permitted.
- **Treating access through a shared drive as something other than a transfer.** It is a transfer, possibly constituting unauthorised access, and control of the data is lost.

### Employee data

Interview notes, duty rotas, and performance-linked schedules are employee personal data and require their own basis and notice. Moreover, an opinion concerning a colleague is that colleague's personal data, to which no consent has been given.

### Customer logs

The supplier is the processor and the customer is the controller. Disclosing customer data to an auditor either adds a sub-processor or exceeds the agreed purpose, contrary to GDPR Art. 28(2).

One detail is commonly overlooked: **multi-tenant logs are mixed.** An auditor commissioned by customer A receives the tenant data of customer B, which is an out-of-scope disclosure made without consent and without notice.

### Trade secrets and auditor confidentiality

A non-disclosure agreement binds the auditor, but not the report forwarded among the customer's affiliates, the working papers retained inside the firm, or the same firm serving a competitor behind so-called Chinese walls.

The clause therefore comprises three terms: conclusions or raw evidence, retention, and destruction.

## Three available solutions

### Technical isolation

The counterparty should be given a bounded observation window rather than system access.

- **Audit proxy**: fixed read-only query endpoints with every access logged. The counterparty receives the number of active instances in the last 12 months, not the database.
- **Read-only replica**: production is copied to an isolated environment; the auditor sees only the replica, which has a defined lifetime.
- **Least-privilege account**: where unavoidable, a single database and a single table, read-only and expiring.

Precondition: the request must be to verify a fact, not to gather evidence. In an enforcement context, execution is negotiable and scope is not.

### Aggregation and pseudonymisation

| Technique | Fits | Does not fit |
|---|---|---|
| Aggregate statistics (counts, quantiles) | Installation counts, call volumes, error rates | Anything needing row-level checking |
| k-anonymity (output when group ≥ k) | Per-region or per-tenant statistics | Small customer bases; k must match re-identification risk |
| Pseudonymisation (salted hashes) | Correlation without identity | Still personal data if the salt or mapping is obtainable |
| Differential privacy | Published statistics | Audit evidence; noise breaks verifiability |

**Pseudonymisation is not anonymisation.** A hashed identifier remains personal data for as long as a salt or mapping permits it to be linked back.

Field-whitelist export is the least costly approach: the fields that may leave are determined, and the script then produces only those fields.

```bash
# The auditor wants "log sampling": whitelisted, redacted fields, not database access
zcat app-2026-03-*.log.gz \
  | jq -c '{ts, level, route, status, latency_ms}' \
  > audit-sample-2026-03.jsonl

# Confirm no direct identifiers remain before delivery (expect 0)
grep -cE '([0-9]{1,3}\.){3}[0-9]{1,3}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+' \
  audit-sample-2026-03.jsonl
```

This verifies the absence of identifiers, not the impossibility of re-identification; where a sample isolates an individual, k-anonymity must be applied instead.

### Third-party arrangements

- **Escrow**: source or data held by a neutral party and released on a defined trigger. It addresses the disappearance of the supplier, not a suspected breach. It is frequently misapplied.
- **Independent auditor**: appointed jointly in writing, reporting conclusions only in the SOC style, never raw logs. This is the best fit where independent verification is required together with the absence of a raw-data leak.

| Design | Solves | Does not solve | Precondition |
|---|---|---|---|
| Technical isolation | Downgrades access to query | A counterparty insisting on raw evidence | The supplier can build audit endpoints |
| Aggregation, pseudonymisation | Removes most personal data exposure | Row-level verification | The data model supports aggregation |
| Third-party audited | Distrust in both directions | Cost, lead time | Both sides accept one auditor |

## Demand, refusal, and negotiation

| Request | Verdict | Basis |
|---|---|---|
| Component list / SBOM export | May be demanded | No personal data; ordinary evidence |
| Aggregate installation counts | May be demanded | Billing basis of a commercial license |
| Redacted architecture and data-flow diagrams | May be demanded | No personal data disclosure |
| Change records and source comparison | May be demanded | Owed under §13 in any event; see [Source obligations](agpl-source-and-secrecy.en.md) |
| Read-only production DB account | May be refused | Exceeds necessity; violates minimisation |
| Full raw log export | May be refused | Third-party personal data; no lawful basis |
| Staff interviews (performance context) | May be refused | Employee personal data, not needed for the audit |
| Original customer contracts | Negotiable | Third-party secrets; offer a summary |
| Log transfer to an overseas auditor | Negotiable; refused by default | PIPL Art. 38, 39; GDPR Ch. V; assess first |
| On-site entry to the data centre or console | Negotiable | Read-only replica, accompanied access |

**The capacity to refuse does not entail a policy of always refusing.** It signifies that legal grounds exist, which constitute leverage. The dangerous course is to agree at signature and object later, once the clause has become an annex.

## Required content of the clause

Eight requirements; the contract should be checked against them and any gaps closed.

- [ ] State the **purpose** (license scope, security controls) rather than a blanket audit of compliance
- [ ] State **frequency and notice** (once per 12 months, 30 days' written notice), and delete the phrase at any reasonable time
- [ ] Use an **enumeration** of material types rather than access to systems and records
- [ ] State **exclusions**: production database access, full log export, employee interviews by default
- [ ] Agree the **data form**: aggregate results or redacted samples only; raw data stays in-country
- [ ] Agree the **cross-border term**: in-country in principle; on unavoidable export, the recipient completes the procedure and bears the consequences
- [ ] Agree **auditor qualification and confidentiality**: mutually approved in writing, NDA, no direct competitors, report limited to what is necessary
- [ ] Agree **cost, retention, destruction**: who pays, how long papers are kept, destruction and certification

A skeleton for adaptation:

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

The case is invented; the structure is real.

A European customer inserted a standard clause into a procurement contract: the supplier shall permit the customer and its designated auditors to access systems and records related to the agreement at any reasonable time. The supplier signed in order to retain the transaction.

Two years later, the group delegated the audit to an overseas affiliate and demanded six months of full access logs on its global audit platform. The supplier complied, on the basis that the contract required cooperation.

Three consequences:

1. **Unlawful cross-border transfer.** The logs held EU and third-country personal data; no procedure was completed and no transfer impact assessment was performed.
2. **Out-of-scope disclosure to other tenants.** The logs carried other customers' data, to which no consent had been given and of which no notice had been provided.
3. **Employee data without a basis.** Interview notes entered the working papers; the employees were never informed.

The lesson is not that an audit clause should never be signed, but that **the cost falls on the day of execution, not the day of signature**. Broad wording transfers control of scope to a counterparty with no incentive to protect the supplier's compliance.

The clause may be rewritten in four terms: aggregate reports and redacted samples within the agreed scope; once per 12 months on 30 days' written notice; an independent third party approved in writing under a non-disclosure agreement; and in-country processing in principle, with the recipient completing the legal procedure if export is unavoidable.

Related pages: [DPA clause guide](dpa-clause-guide.en.md), [Incident notification](incident-notification.en.md).
