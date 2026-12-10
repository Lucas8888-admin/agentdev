# Legal Boundaries of Security Research

> Chinese original: [../security-research-boundaries.md](../security-research-boundaries.md).

Once an AGPL project is public, researchers face a paradox: anyone may read the source, yet legal risk returns as soon as testing begins. This page distinguishes reading code, testing services, and circumventing protection.

Intended audiences: researchers determining whether an action requires written authorisation, and owners requiring a safe harbour that is effective rather than a disclaimer. Context: [Security and privacy overview](security-privacy-overview.en.md).

Not legal advice: citations follow current texts; legal advice should be sought for a specific matter.

## The premise that weakens: the source is already public

In most jurisdictions the strongest defence for research is necessity: no other means existed to understand the program or locate the defect. Fair-use analysis and the tolerance extended to reverse engineering rest on that premise. AGPL removes most of it.

Three consequences follow.

**Necessity is difficult to establish for binary reverse engineering.** Where the same logic is available as source, the claim of having had to disassemble the binary is weak, and where circumvention is involved, that gap determines the characterisation.

**Reading source is the least costly, lowest-risk and usually most effective approach.** Deserialization entry points, path construction, short-circuited checks and defaults are all more readily identified in source than by probing.

**The license grants copyright permissions, not access to a server.** AGPL permissions originate with the project's copyright holders and cover the code. The instance intended for testing belongs to another party, with no license relationship to the researcher, running that party's configuration and data. **Public source is not authorisation to access any running service.**

## Three kinds of activity, three legal positions

| Activity | Usual risk | Basis |
|---|---|---|
| Reading source to find defects (local instances, static analysis, fuzzing a local copy) | Low. Uses the license permits; publishing analysis is commentary and academic expression | AGPL-3.0 grants copying, modification, running; copyright fair use; the software-protection exemption for studying design ideas and principles |
| Black-box testing a running service (scanning, injection, authorisation checks) | Medium to high. Depends on written authorisation, contact with data, availability impact | Statutes on unauthorised access, interference, data theft; terms of service; in the US, the CFAA, 18 U.S.C. §1030 |
| Circumventing technical measures (license checks, auth, rate limits, DRM, forged signatures) | High. Even for research, easily characterised as circumvention or unauthorised access | US DMCA §1201; unfair-competition rules against technical obstruction; criminal provisions on intrusion tools |

Risk is determined by three objective facts (authorisation, data contact, availability impact), not by intent. A claim of having verified the defect only once is no defence: one record beyond authorisation and ten thousand records are characterised alike. Circumvention is prohibited even where the defect is subsequently reported.

## China: overlapping constraints

**Copyright Law.** Art. 24 permits, without authorisation or payment, limited copying and adaptation of a published work for classroom teaching or scientific research, provided that the use does not conflict with normal exploitation or unreasonably prejudice the rights holder. Research justifies copying and analysis, not the incorporation of code into a product.

**Regulations on Computer Software Protection.** Art. 17 permits installing, displaying, transmitting, or storing software without consent in order to study the design ideas and principles it contains, which supports installation and reading but not stress-testing another party's service.

**Anti-Unfair Competition Law.** Prohibits obstruction of the lawfully provided network products of others by technical means. The statute has been amended and article numbers have shifted; the current text should be verified. In practice: scraping, interference, cracking.

**Cybersecurity Law Art. 27.** Prohibits illegal intrusion into the networks of others, interference with normal functions, and theft of network data. The provision does not require loss; it turns only on whether the act constitutes intrusion, interference or theft. Art. 21 imposes multi-level protection duties on operators; in the case of critical infrastructure the stakes differ entirely.

**Criminal Law Art. 285.** Paragraph 1 covers state affairs, national defence, and advanced technology systems; paragraph 2 covers the unlawful obtaining of system data and the control of systems; paragraph 3 covers the provision of intrusion tools. Unauthorised testing can constitute "obtaining data" under paragraph 2 without any loss.

## United States: DMCA §1201 and the CFAA

**DMCA §1201.** §1201(a)(1) prohibits circumventing measures that effectively control access to a work. It protects the access-control layer, not the infringement result: circumvention is unlawful on its own. Two exceptions exist: the §1201(j) security-testing exception, permitting circumvention **with the owner's authorisation** solely to test or fix a flaw in that system, and the exemptions the Librarian of Congress issues every three years under §1201(a)(1)(C).

§1201(j) requires owner authorisation and is confined to the system under test.

**CFAA.** 18 U.S.C. §1030 punishes unauthorised access and access exceeding authorisation; the question is whether "exceeds" covers breaches of terms of service. Following *Van Buren v. United States* (2021) the reading is gates-up-or-down: where access to a dataset is permitted, an improper purpose does not render the access unauthorised, whereas technical entry into an area where no right of access exists does. Most courts treat a bare breach of terms as insufficient; contract liability and criminal exposure remain.

## Supervening terms of service and NDAs

Copyright licences and contracts are separate relationships. AGPL permits copying, modification and running of the code; it cannot discharge a ToS or NDA concluded with the instance operator. **What the license permits, the contract may forbid.**

| License layer | Contract layer | Practical conclusion |
|---|---|---|
| AGPL permits running and modifying | ToS forbids scanning and automated access | Read the code; run an own copy, not the operator's |
| AGPL permits distributing modified versions | NDA covers what was observed in the customer environment | Code is distributable; configuration, data, topology are not |
| AGPL §8 terminates on breach | Breaching the ToS means account closure and damages | Independent consequences; a live license settles nothing |
| AGPL requires network providers to offer source | The contract may forbid disclosing customisations | Each liability is handled separately; legal review is usually required |

The misconception is that public source leaves nothing secret. Confidentiality attaches to information obtained within a relationship (configuration, data, topology, unpublished modifications), not to public code.

## Publication of a safe harbour

A safe harbour carves good-faith research out of unauthorised access. A statement that "white hats are welcome, no liability accepted" promises nothing on which anyone can rely. Six elements:

```text
1. Scope: which assets may be tested (domains, IP ranges, images, test accounts) and which
   may not (production customer instances, third-party components, affiliates).
2. Permitted techniques: manual verification, scan rate limits, whether test accounts may be
   created; excluding DoS, social engineering, physical access, real user data.
3. Non-enforcement: no legal action over good-faith research that follows this policy, and
   no complaint to hosting providers or takedown requests.
4. Boundary conditions: touch only the minimum data needed to demonstrate the flaw; stop and
   report on real personal data; no retention, propagation, or other use.
5. Timing and response: business days to acknowledge a report, the fix plan, the disclosure
   window.
6. VDP linkage: reporting channel, encryption, credit, duplicate handling.
```

Element 3 is the most significant: without an explicit non-enforcement statement, the most carefully drawn scope grants nothing. Elements 1 and 4 set the boundary; element 5 sets the researcher's time cost. See [Vulnerability disclosure](vulnerability-disclosure.en.md) and the [policy template](templates/vulnerability-disclosure-policy.en.md).

A safe harbour covers only the assets operated by the publishing party. Where customers self-host, that party cannot authorise testing on their behalf, and the policy must state this.

## Researcher self-protection

Self-protection is evidential: in a dispute the researcher must demonstrate that the work remained in scope and that only the necessary data was touched. The owner confirms the record in writing; the original is retained.

```yaml
scope:
  assets: ["staging.example.com", "registry.example.com/org/app:test-*"]
  excluded: ["production and customer self-hosted instances", "payment and SMS gateways"]
  accounts: ["researcher-01@example.com (test account, ordinary user)"]
  techniques: ["manual verification", "automated scanning at ≤ 5 req/s"]
  forbidden: ["DoS / stress testing", "social engineering", "exporting real user data"]
window: {start: "2026-03-01", end: "2026-03-31"}
contact: "security@example.com"
signoff: "confirmed in writing by the asset owner from a corporate address"
```

Four disciplines:

- **Written authorisation precedes any request.** Verbal consent is difficult to prove; the document must name the assets, techniques, window and accounts.
- **Data minimisation.** One record proves an authorisation flaw; the table must not be exported. On encountering real personal data, the test stops, the finding is recorded and reported, and the data is not copied locally.
- **No lateral movement, no persistence.** Testing stops at the first foothold: no escalation, no backdoors. That step separates a civil dispute from a criminal case.
- **Disclosure follows the agreed schedule.** The report is made first with reproducible steps, and publication occurs within the coordinated window. Exploit releases require careful timing: they convert research into assistance for intruders.

### Pre-engagement self-check

- [ ] The target is the researcher's own instance, a VDP-scope asset, or a customer deployment; the last two require that party's written authorisation
- [ ] Authorisation names assets, techniques, window, test accounts; the original is archived
- [ ] ToS and NDAs read; no clause conflicts with the planned testing
- [ ] Techniques exclude DoS, social engineering, physical access, third-party components
- [ ] Only the minimum evidence is collected; real data stops the test
- [ ] No lateral movement, no persistence, no escalation beyond necessity
- [ ] Report precedes publication; disclosure timing follows the coordinated agreement
- [ ] Timestamps, request logs, reproduction steps retained for later explanation

## Risk levels and de-risking moves

| Activity | Risk | De-risking |
|---|---|---|
| Reading public source, auditing a local instance | Low | Keep analysis records; cite source and version |
| Testing the researcher's own deployment | Low | Confirm control of the deployment; exclude customer data |
| Testing the project's assets within its VDP scope | Low to medium | Written authorisation and scope list; respect rate limits |
| Testing a customer's instance under authorisation | Medium | Authorisation from that customer, not the project; agree data handling |
| Unauthorised black-box scanning of an internet-facing instance | Medium to high | Locate the VDP first; passive collection only; stop on overreach |
| Circumventing auth, license checks, rate limits | High | Not to be attempted; where necessary, obtain explicit permission and use a test copy |
| Publishing a usable exploit | High | Delay until after the fix; report fully first; verify the authorisation |

The risk in the last row arises from what is published, not from what was found. A private report is generally protected; runnable exploit code directed at unpatched systems can trigger copyright, anti-circumvention and contributory infringement at once.

**On an AGPL project, reading source carries almost no legal risk; accessing another party's server does.** The documentation should be completed before the latter step. See [Security and privacy checklist](security-privacy-checklist.en.md).
