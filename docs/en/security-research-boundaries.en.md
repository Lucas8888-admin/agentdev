# Legal Boundaries of Security Research

> Chinese original: [../security-research-boundaries.md](../security-research-boundaries.md).

Once an AGPL project is public, researchers face a paradox: anyone can read the source, yet the moment testing starts, legal risk returns. This page separates reading code, testing services, and circumventing protection.

Audiences: researchers deciding whether an action needs written authorisation, and owners who need a safe harbour that works rather than disclaimers. Frame: [Security and privacy overview](security-privacy-overview.en.md).

Not legal advice: citations follow current texts; consult a lawyer for a specific matter.

## The premise that weakens: the source is already public

In most jurisdictions the strongest defence for research is necessity: there was no other way to understand the program or find the defect. Fair-use analysis and the tolerance shown for reverse engineering rest on that premise. AGPL removes most of it.

Three consequences.

**Necessity is hard to argue for binary reverse engineering.** When the same logic is available as source, "I had to disassemble it" is weak — and where circumvention is involved, that gap decides the characterisation.

**Reading source is cheapest, lowest-risk, and usually more effective.** Deserialization entry points, path construction, short-circuited checks, defaults — all easier to find in source than by probing.

**The license grants copyright permissions, not access to a server.** AGPL permissions come from the project's copyright holders and cover the code. The instance you want to test belongs to someone else, with no license relationship to you, running their configuration and data. **Public source is not authorisation to access any running service.**

## Three kinds of activity, three legal positions

| Activity | Usual risk | Basis |
|---|---|---|
| Reading source to find defects (local instances, static analysis, fuzzing your copy) | Low. Uses the license permits; publishing analysis is commentary and academic expression | AGPL-3.0 grants copying, modification, running; copyright fair use; the software-protection exemption for studying design ideas and principles |
| Black-box testing a running service (scanning, injection, authorisation checks) | Medium to high. Depends on written authorisation, contact with data, availability impact | Statutes on unauthorised access, interference, data theft; terms of service; in the US, the CFAA, 18 U.S.C. §1030 |
| Circumventing technical measures (license checks, auth, rate limits, DRM, forged signatures) | High. Even for research, easily characterised as circumvention or unauthorised access | US DMCA §1201; unfair-competition rules against technical obstruction; criminal provisions on intrusion tools |

Risk is set by three objective facts — authorisation, data contact, availability impact — not intent. "I only verified it once" is no defence: one record beyond authorisation and ten thousand are characterised alike. Circumvention is prohibited even if you report the bug.

## China: overlapping constraints

**Copyright Law.** Art. 24 permits, without authorisation or payment, limited copying and adaptation of a published work for classroom teaching or scientific research — provided the use does not conflict with normal exploitation or unreasonably prejudice the rights holder. Research justifies copying and analysis, not lifting code into your product.

**Regulations on Computer Software Protection.** Art. 17 permits installing, displaying, transmitting, or storing software without consent to study the design ideas and principles it contains — supporting "install it and read", not stress-testing someone else's service.

**Anti-Unfair Competition Law.** Prohibits obstructing others' lawfully provided network products by technical means. It has been amended and article numbers have shifted; verify the current text. In practice: scraping, interference, cracking.

**Cybersecurity Law Art. 27.** Prohibits illegal intrusion into others' networks, interference with normal functions, and theft of network data. It does not ask whether you caused loss, only whether the act is intrusion, interference, or theft. Art. 21 puts multi-level protection duties on operators; against critical infrastructure the stakes differ entirely.

**Criminal Law Art. 285.** Paragraph 1 covers state affairs, national defence, and advanced technology systems; paragraph 2 illegally obtaining system data and controlling systems; paragraph 3 providing intrusion tools. Unauthorised testing can be "obtaining data" under paragraph 2 without any loss.

## United States: DMCA §1201 and the CFAA

**DMCA §1201.** §1201(a)(1) prohibits circumventing measures that effectively control access to a work. It protects the access-control layer, not the infringement result: circumvention is unlawful on its own. Two openings: the §1201(j) security-testing exception, permitting circumvention **with the owner's authorisation** solely to test or fix a flaw in that system, and the exemptions the Librarian of Congress issues every three years under §1201(a)(1)(C).

§1201(j) requires owner authorisation and is confined to the system under test.

**CFAA.** 18 U.S.C. §1030 punishes unauthorised access and access exceeding authorisation; the argument is whether "exceeds" covers ToS breaches. After *Van Buren v. United States* (2021) the reading is gates-up-or-down: if you may access a dataset, an improper purpose does not make access unauthorised; technical entry where you have no right to be does. Most courts treat a bare ToS violation as insufficient — contract liability and criminal exposure remain.

## Terms of service and NDAs stack on top

Copyright licences and contracts are separate relationships. AGPL lets you copy, modify, and run the code; it cannot discharge a ToS or NDA signed with the instance operator. **What the license permits, the contract may forbid.**

| License layer | Contract layer | Practical conclusion |
|---|---|---|
| AGPL permits running and modifying | ToS forbids scanning and automated access | Read the code, run your own copy — not theirs |
| AGPL permits distributing modified versions | NDA covers what you saw in the customer environment | Code is distributable; configuration, data, topology are not |
| AGPL §8 terminates on breach | Breaching the ToS means account closure and damages | Independent consequences; a live license settles nothing |
| AGPL requires network providers to offer source | The contract may forbid disclosing customisations | Handle each liability separately; legal is usually involved |

The misconception is "the source is public, so what secrecy is left". Confidentiality attaches to information obtained in a relationship — configuration, data, topology, unpublished modifications — not public code.

## If you publish a safe harbour

A safe harbour carves good-faith research out of unauthorised access. "White hats welcome, no liability accepted" promises nothing anyone can rely on. Six elements:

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

Element 3 matters most: without an explicit non-enforcement statement, the most careful scope grants nothing. Elements 1 and 4 set the boundary; 5 sets the researcher's time cost. See [Vulnerability disclosure](vulnerability-disclosure.en.md) and the [policy template](templates/vulnerability-disclosure-policy.en.md).

A safe harbour covers only assets you operate. If customers self-host, you cannot authorise testing for them; the policy must say so.

## How researchers protect themselves

Self-protection is evidential: in a dispute you must show you stayed in scope and touched only what you needed. The owner confirms the record in writing; keep the original.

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

- **Written authorisation precedes any request.** Verbal consent is hard to prove; the document must name assets, techniques, window, accounts.
- **Data minimisation.** One record proves an authorisation flaw; do not export the table. On real personal data, stop, record, report — do not copy it locally.
- **No lateral movement, no persistence.** Stop at the first foothold: no escalation, no backdoors. That step separates a civil dispute from a criminal case.
- **Disclose on the agreed schedule.** Report first with reproducible steps, publish within the coordinated window. Time exploit releases carefully: they turn research into help for intruders.

### Pre-engagement self-check

- [ ] Is the target your instance, a VDP-scope asset, or a customer's deployment? The last two need that party's written authorisation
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
| Penetration testing your own deployment | Low | Confirm you control it; keep customer data out |
| Testing the project's assets within its VDP scope | Low to medium | Written authorisation and scope list; respect rate limits |
| Testing a customer's instance under authorisation | Medium | Authorisation from that customer, not the project; agree data handling |
| Unauthorised black-box scanning of an internet-facing instance | Medium to high | Find the VDP first; passive collection only; stop on overreach |
| Circumventing auth, license checks, rate limits | High | Do not; if necessary, get explicit permission and use a test copy |
| Publishing a usable exploit | High | Delay until after the fix; report fully first; check your authorisation |

The last row's risk comes from what you publish, not what you found. A private report is generally protected; runnable exploit code against unpatched systems can trigger copyright, anti-circumvention, and contributory infringement at once.

**On an AGPL project, reading source carries almost no legal risk; touching someone else's server does.** Do the paperwork before the second. See [Security and privacy checklist](security-privacy-checklist.en.md).
