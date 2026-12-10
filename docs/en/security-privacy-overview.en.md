# Security and Privacy: Scope and Who Owns What

> Chinese original: [../security-privacy-overview.md](../security-privacy-overview.md).

This page is the entry point to the security and privacy section. It does not teach you to configure a WAF or draft a privacy notice. It answers a question that comes first: when the deliverable contains AGPL-3.0 code, how is security and privacy responsibility split, which cell are you in, and what should you read next.

Three audiences: operators and security leads self-hosting an AGPL project; architects embedding AGPL components in a commercial product; product and legal teams offering SaaS on it. Their duties differ — some only avoid causing trouble, some avoid being sued, some carry both. Reading the wrong page is worse than reading none: SaaS duties applied to a self-hoster produce needless disclosure; self-hoster assumptions applied to SaaS may be a breach.

What follows: why a licensing document must talk about security, three tracks, five roles, the AGPL boundary, a map, and a 30-minute list.

## Why a licensing document has to talk about security

Section 13 turns server-side code that used to hide behind the network into something a remote user may demand. That move changes the cost structure on both sides.

**The attack surface grows.** Against closed-source SaaS an attacker must reverse engineer, brute force, and infer internals from black-box probing. Against an AGPL project the attacker reads the code: missing authorization checks, default credentials, deserialization entry points, concatenated SQL, misordered path normalization. The bar drops from "can reverse engineer" to "can read code" — the standing condition of every public source project.

**Audit becomes possible.** The same source lets customers, regulators, and researchers check whether the crypto really uses AEAD, which fields the logs record, and whether retention matches the notice. In closed-source SaaS those questions are answered by questionnaires and promises. For a buyer, "I can look" and "I am willing to trust" differ.

Both halves need saying. "Open source is more secure" is marketing; "open source is more dangerous" is scare tactics. The honest answer depends on whether the project treats security as part of its release process. Publishing source creates no vulnerabilities; it makes existing ones easier to find, including by people acting in good faith.

## Three tracks

This section does not argue about whether the AGPL is a good license. It asks what must be done, what may be refused, and what counts as evidence when the deliverable contains AGPL code.

### Track 1: the security side of the source obligation

Fulfilling §13 is high-risk: you hand over a large bundle of files.

| Typical problem | Consequence | Read this |
|---|---|---|
| Release ships `.env`, test keys, CI tokens | Credential leak; attackers reach production | [Hardening a release](source-release-hardening.en.md) |
| "Full compliance" publishes customer data and internal config | Breach of confidentiality and data protection duties | [Source obligations](agpl-source-and-secrecy.en.md) |
| The leak already happened, nobody knows what comes first | Damage spreads; internal and statutory windows missed | [Leak response](secret-leak-response.en.md) |
| A researcher tests your instance per your own process | Treated as an attack, or told to stay quiet | [Research boundaries](security-research-boundaries.en.md) |

### Track 2: supply chain

An AGPL dependency tree is usually larger than its own code, and public source tells attackers what you use.

| Typical problem | Consequence | Read this |
|---|---|---|
| Dependencies unpinned or from untrusted sources | Upstream compromise lands in production | [Supply chain](supply-chain-security.en.md) |
| A customer asks for an SBOM you cannot produce | Procurement stalls; no evidence base | [SBOM operations](sbom-operations.en.md) |
| Reports arrive with no process behind them | Helpless when disclosure becomes forced | [Disclosure](vulnerability-disclosure.en.md), [CVE playbook](cve-response-playbook.en.md) |
| Dependencies managed only through a licensing lens | Two teams own half each; neither is complete | [Intersections](security-compliance.en.md) |

### Track 3: data and privacy

The weakest link to the license, the strongest tendency to break a deal.

| Typical problem | Consequence | Read this |
|---|---|---|
| "Where is my data, and who can see it?" — no answer | You lose the deal in due diligence | [Privacy by design](privacy-by-design-agpl.en.md) |
| An EU customer wants a DPA, you have no text | Missing clauses, unclear liability | [DPA clauses](dpa-clause-guide.en.md), [GDPR and AGPL](gdpr-agpl-intersection.en.md) |
| Personal data of users in China must leave the country | A gap under PIPL Art. 38 | [PIPL](pipl-china-privacy.en.md) |
| Multi-tenant SaaS never threat-modelled | Isolation fails before anyone notices | [SaaS threat model](saas-threat-model.en.md) |
| An incident, and nobody knows whom to notify or when | A second violation on top of the first | [Incident notification](incident-notification.en.md) |

## Who owns what: five roles

The same code imposes very different duties depending on where you stand.

| Role | Owns on security | Owns on privacy | Basis |
|---|---|---|---|
| Maintainer | Vulnerability response, credential-free releases, traceable dependencies | Defaults that collect nothing extra; documented collection | Governance, `SECURITY` policy |
| Self-hoster | Hardening, patching, key management | Controller or processor duties for data in the instance | Running a deployment is operating it |
| SaaS provider | Threat modelling, isolation testing, incident response, disclosure | Customer DPA, cross-border, transparency | AGPL §13, GDPR Art. 28, PIPL Art. 38 |
| Distributor | Deliverables intact and untampered | Passing on privacy notices and the DPA chain | AGPL §10 passes duties down |
| Integrator | Hardening the integration boundary; no keys in customer environments | Deciding whether it or the customer is controller | Contract and processing |

Three points that get confused:

- **Self-hosting is not an exemption.** You need not offer source if you did not modify and do not serve users remotely, but your duty to protect that instance's data is undiminished.
- **The SaaS provider carries the heaviest load.** §13 triggers here and privacy compliance triggers here; they stack rather than substitute.
- **Integrators are often misclassified as processors.** The test is who determines purposes and means, not who touched the data. Install-and-leave integrators are not processors; long-term operators deciding log retention usually are.

## What AGPL covers and what it does not

Pin this table to the review-meeting wall.

| AGPL governs | AGPL does not govern |
|---|---|
| Source provision (§13 network interaction, §6 distribution) | Data protection (GDPR, PIPL, data security law) |
| Disclosure of modifications, prominent notices (§5a, §5b) | Security strength (cipher choice, password policy, MFA) |
| License inheritance, no further restrictions (§5c, §10) | Vulnerability fix SLAs, patch deadlines |
| Patent grant and litigation retaliation (§11) | Incident notification deadlines and recipients |
| Anti-circumvention (§3) | Pentest frequency, red-team scheduling |
| Warranty disclaimers (§15, §16) | Encryption at rest, key custody |

The right column is not "unimportant", it is "not the license's business". Those items come from contract, data protection law, sector regulation, and procurement. Mixing them in has a predictable result: three months arguing whether AGPL forces you to open-source an internal tool, while nobody reads the cross-border clause in the DPA.

## License compliance is not security compliance

The two are treated as one because their inputs look identical — both start from "what is in our software". The evidence chains differ, and so do the failure modes.

```text
License compliance
  component inventory → proof of source availability → change log → notices
Security compliance
  dependency inventory (SBOM) → scans and pentests → fixes and regressions → incidents
```

The chains overlap at one link: an accurate component inventory. Beyond it, neither substitutes for the other.

Two misjudgements to guard against, in both directions:

- **Source delivered in full, still an incident.** §13 satisfied, build scripts and change notes complete — and the same archive holds a hardcoded test API key. Legally flawless, operationally a leak needing rotation today.
- **Security done well, still a breach.** Pentests passed, certifications obtained, SOC report on file — and no source available when a user asks. Capability never offsets obligation.

Two processes, two evidence sets, one shared inventory. For producing it see [SBOM operations](sbom-operations.en.md); for running both see [compliance playbook](compliance-playbook.en.md).

## The map of this section

Seventeen pages in four groups. Read by "which cell am I in", not front to back.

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
| Privacy | [SaaS threat model](saas-threat-model.en.md) | Isolation fails |
| Privacy | [Incident notification](incident-notification.en.md) | Whom, when |
| Audit | [Audit vs. privacy](audit-vs-privacy.en.md) | Audit vs privacy |

Templates are in the [template index](../templates/index.md): security policy, disclosure policy, DPA, privacy notice, leak runbook, incident plan. Across sections: [vendor management](vendor-management.en.md), [merger due diligence](merger-due-diligence.en.md).

## The 30-minute minimum action list

Eight items, half an hour, closing the two most dangerous holes.

- [ ] List every AGPL component and mark the modified ones — only those trigger §13
- [ ] Open the live instance logged out; confirm the source offer reaches all remote users
- [ ] Credential-scan the directory you are about to publish; adjudicate every hit
- [ ] Check the archive for `.env`, `docker-compose.override.yml`, seeds, log samples
- [ ] Confirm the build runs from zero on a clean machine with no production secret
- [ ] Put "who answers source requests" on the rota with a working address
- [ ] Verify privacy-notice fields match the fields logs actually record
- [ ] Search the DPA or terms for "audit"; confirm the scope is bounded

```bash
# 1. Component inventory: is AGPL present, at which version
syft dir:. -o table | grep -i 'AGPL'

# 2. Credential scan: the directory you intend to publish
gitleaks detect --source . --no-banner

# 3. Is the source offer reachable (substitute your own host)
curl -sI https://example.com/source | head -1
```

A `200` proves the URL resolves, not that you comply. The real test: can a newly registered ordinary user get the source without talking to sales or signing anything extra? See [Source obligations](agpl-source-and-secrecy.en.md).
