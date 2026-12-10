# Security and Privacy: Scope and Allocation of Responsibility

> Chinese original: [../security-privacy-overview.md](../security-privacy-overview.md).

This page is the entry point to the security and privacy section. It does not explain how to configure a WAF or how to draft a privacy notice. It addresses a question that precedes both: when the deliverable contains AGPL-3.0 code, how is responsibility for security and privacy divided, which position applies to a given organisation, and which page should be read next.

Three audiences are addressed: operators and security leads who self-host an AGPL project; architects who embed AGPL components in a commercial product; and product and legal teams that offer software as a service (SaaS) on such components. Their duties differ. Some parties need only avoid causing harm, others need only avoid litigation, and others carry both burdens. Reading the wrong page is worse than reading none: SaaS duties applied to a self-hoster produce needless disclosure, while self-hoster assumptions applied to SaaS may constitute a breach.

What follows: the reasons a licensing document must address security, three tracks, five roles, the AGPL boundary, a map of the section, and a 30-minute action list.

## Why a licensing document has to address security

Section 13 converts server-side code that was formerly concealed behind the network into material that a remote user may demand. That change alters the cost structure for both parties.

**The attack surface grows.** Against closed-source SaaS, an attacker must reverse engineer the binary, conduct brute-force attempts, and infer internals from black-box probing. Against an AGPL project, the attacker reads the code: missing authorization checks, default credentials, deserialization entry points, concatenated SQL, misordered path normalization. The threshold falls from the capacity to reverse engineer to the capacity to read code, which is the standing condition of every public source project.

**Audit becomes possible.** The same source allows customers, regulators, and researchers to verify whether the cryptography actually uses AEAD, which fields the logs record, and whether retention matches the notice. In closed-source SaaS, such questions are answered by questionnaires and assurances. For a buyer, the capacity to inspect and the willingness to trust are distinct propositions.

Both halves require statement. The proposition that open source is more secure is marketing; the proposition that open source is more dangerous is alarmism. The accurate answer depends on whether the project treats security as part of its release process. Publishing source creates no vulnerabilities; it makes existing vulnerabilities easier to find, including by parties acting in good faith.

## Three tracks

This section does not argue whether the AGPL is a sound license. It addresses what must be done, what may be refused, and what counts as evidence when the deliverable contains AGPL code.

### Track 1: security obligations arising from source provision

Fulfilling §13 carries high risk, because it requires handing over a large bundle of files.

| Typical problem | Consequence | Read this |
|---|---|---|
| A release ships `.env`, test keys, and CI tokens | Credential leak; attackers reach production | [Hardening a release](source-release-hardening.en.md) |
| A claim of full compliance publishes customer data and internal configuration | Breach of confidentiality and data protection duties | [Source obligations](agpl-source-and-secrecy.en.md) |
| A leak has occurred and the order of response is undetermined | Damage spreads; internal and statutory deadlines are missed | [Leak response](secret-leak-response.en.md) |
| A researcher tests an instance under the published process | Treated as an attack, or told to remain silent | [Research boundaries](security-research-boundaries.en.md) |

### Track 2: supply chain

An AGPL dependency tree is usually larger than the project's own code, and public source discloses to attackers which components are in use.

| Typical problem | Consequence | Read this |
|---|---|---|
| Dependencies unpinned or obtained from untrusted sources | Upstream compromise lands in production | [Supply chain](supply-chain-security.en.md) |
| A customer requests an SBOM that cannot be produced | Procurement stalls; no evidence base | [SBOM operations](sbom-operations.en.md) |
| Reports arrive with no process behind them | No capacity to respond when disclosure becomes compulsory | [Disclosure](vulnerability-disclosure.en.md), [CVE playbook](cve-response-playbook.en.md) |
| Dependencies managed solely from a licensing perspective | Two teams each own half; neither is complete | [Intersections](security-compliance.en.md) |

### Track 3: data and privacy

This track has the weakest link to the license and the strongest tendency to break a transaction.

| Typical problem | Consequence | Read this |
|---|---|---|
| The question where the data resides and who may see it has no answer | The transaction fails in due diligence | [Privacy by design](privacy-by-design-agpl.en.md) |
| An EU customer requires a DPA and no text exists | Missing clauses; liability unclear | [DPA clauses](dpa-clause-guide.en.md), [GDPR and AGPL](gdpr-agpl-intersection.en.md) |
| Personal data of users in China must be transferred abroad | A gap under PIPL Art. 38 | [PIPL](pipl-china-privacy.en.md) |
| Multi-tenant SaaS that was never threat-modelled | Isolation fails before it is noticed | [SaaS threat model](saas-threat-model.en.md) |
| An incident occurs and the recipients and timing are undetermined | A second violation in addition to the first | [Incident notification](incident-notification.en.md) |

## Allocation of responsibility across five roles

The same code imposes materially different duties according to the position held.

| Role | Owns on security | Owns on privacy | Basis |
|---|---|---|---|
| Maintainer | Vulnerability response, credential-free releases, traceable dependencies | Defaults that collect nothing extra; documented collection | Governance, `SECURITY` policy |
| Self-hoster | Hardening, patching, key management | Controller or processor duties for data in the instance | Running a deployment constitutes operating it |
| SaaS provider | Threat modelling, isolation testing, incident response, disclosure | Customer DPA, cross-border transfer, transparency | AGPL §13, GDPR Art. 28, PIPL Art. 38 |
| Distributor | Deliverables intact and untampered | Passing on privacy notices and the DPA chain | AGPL §10 passes duties downstream |
| Integrator | Hardening the integration boundary; no keys in customer environments | Determining whether it or the customer is controller | Contract and processing |

Three points are frequently confused:

- **Self-hosting is not an exemption.** Source need not be offered where the code was not modified and is not served to remote users, but the duty to protect the data in that instance is undiminished.
- **The SaaS provider carries the heaviest load.** Both §13 and privacy compliance are triggered at this position; the obligations accumulate rather than substitute for each other.
- **Integrators are often misclassified as processors.** The test is which party determines the purposes and means, not which party handled the data. An integrator that installs and withdraws is not a processor; an integrator that operates the system over the long term and determines log retention usually is.

## Matters governed and not governed by the AGPL

This table is intended for display at review meetings.

| AGPL governs | AGPL does not govern |
|---|---|
| Source provision (§13 network interaction, §6 distribution) | Data protection (GDPR, PIPL, data security law) |
| Disclosure of modifications, prominent notices (§5a, §5b) | Security strength (cipher choice, password policy, MFA) |
| License inheritance, no further restrictions (§5c, §10) | Vulnerability fix SLAs, patch deadlines |
| Patent grant and litigation retaliation (§11) | Incident notification deadlines and recipients |
| Anti-circumvention (§3) | Pentest frequency, red-team scheduling |
| Warranty disclaimers (§15, §16) | Encryption at rest, key custody |

The right-hand column does not signify unimportance; it signifies that the matter lies outside the license. Such items derive from contract, data protection law, sector regulation, and procurement. Conflating them has a predictable result: three months spent arguing whether the AGPL requires an internal tool to be open-sourced, while the cross-border clause of the DPA remains unread.

## License compliance is distinct from security compliance

The two are treated as a single discipline because their inputs appear identical: both begin from the question of what the software contains. The evidence chains differ, and so do the failure modes.

```text
License compliance
  component inventory → proof of source availability → change log → notices
Security compliance
  dependency inventory (SBOM) → scans and pentests → fixes and regressions → incidents
```

The chains overlap at a single link: an accurate component inventory. Beyond that link, neither substitutes for the other.

Two misjudgements are to be guarded against, in both directions:

- **Source delivered in full and still an incident.** §13 is satisfied and the build scripts and change notes are complete, yet the same archive contains a hardcoded test API key. The delivery is legally flawless and operationally a leak requiring rotation on the same day.
- **Security performed well and still a breach.** Penetration tests are passed, certifications obtained, and a SOC report is on file, yet no source is available when a user requests it. Capability never offsets obligation.

Two processes, two evidence sets, one shared inventory. The production of that inventory is described in [SBOM operations](sbom-operations.en.md); the operation of both processes is described in [compliance playbook](compliance-playbook.en.md).

## Map of this section

Seventeen pages in four groups. The section is read by identifying the applicable position, not sequentially.

| Theme | Page | Answers |
|---|---|---|
| Entry | [Overview](security-privacy-overview.en.md) | Role, order |
| Entry | [Checklist](security-privacy-checklist.en.md) | Self-check |
| Source | [Source obligations](agpl-source-and-secrecy.en.md) | Give vs. never |
| Source | [Release hardening](source-release-hardening.en.md) | Strip secrets |
| Source | [Leak response](secret-leak-response.en.md) | After a leak |
| Vulns | [Research boundaries](security-research-boundaries.en.md) | Good faith |
| Vulns | [Disclosure](vulnerability-disclosure.en.md) | External process |
| Vulns | [CVE playbook](cve-response-playbook.en.md) | Report to advisory |
| Supply | [Supply chain](supply-chain-security.en.md) | Provenance |
| Supply | [SBOM operations](sbom-operations.en.md) | Produce, consume |
| Privacy | [Privacy by design](privacy-by-design-agpl.en.md) | Defaults |
| Privacy | [GDPR and AGPL](gdpr-agpl-intersection.en.md) | EU stack |
| Privacy | [PIPL](pipl-china-privacy.en.md) | China stack |
| Privacy | [DPA clauses](dpa-clause-guide.en.md) | Processor DPA |
| Privacy | [SaaS threat model](saas-threat-model.en.md) | Isolation failure |
| Privacy | [Incident notification](incident-notification.en.md) | Whom, when |
| Audit | [Audit vs. privacy](audit-vs-privacy.en.md) | Audit vs privacy |

Templates are listed in the [template index](../templates/index.md): security policy, disclosure policy, DPA, privacy notice, leak runbook, and incident plan. Related sections: [vendor management](vendor-management.en.md) and [merger due diligence](merger-due-diligence.en.md).

## Minimum action list: 30 minutes

Eight items requiring approximately half an hour, which close the two most dangerous gaps.

- [ ] List every AGPL component and mark the modified components; only those trigger §13
- [ ] Open the live instance while logged out and confirm that the source offer reaches all remote users
- [ ] Run a credential scan over the directory to be published and adjudicate every hit
- [ ] Inspect the archive for `.env`, `docker-compose.override.yml`, seed data, and log samples
- [ ] Confirm that the build runs from zero on a clean machine without production secrets
- [ ] Assign responsibility for answering source requests to a rota role with a working address
- [ ] Verify that the fields in the privacy notice match the fields the logs actually record
- [ ] Search the DPA or the terms of service for the word audit and confirm that the scope is bounded

```bash
# 1. Component inventory: is AGPL present, at which version
syft dir:. -o table | grep -i 'AGPL'

# 2. Credential scan: the directory you intend to publish
gitleaks detect --source . --no-banner

# 3. Is the source offer reachable (substitute your own host)
curl -sI https://example.com/source | head -1
```

A `200` response proves that the URL resolves, not that the obligation is met. The operative test is whether a newly registered ordinary user can obtain the source without contacting sales or executing an additional agreement. See [Source obligations](agpl-source-and-secrecy.en.md).
