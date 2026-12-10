# Maintainer Guide (English)

> Chinese original: [../maintainer-guide.md](../maintainer-guide.md).

## Three identities

| Identity | Duty | Conflict |
|---|---|---|
| **Open source maintainer** | Accepts contributions, stays open | Conflicts with commercial interests |
| **Copyright holder** | Enforces rights, issues commercial licenses | Conflicts with community expectations |
| **Brand owner** | Protects the name and marks | Conflicts with forking freedom |

**These three roles necessarily conflict.** The boundaries are to be decided in advance,
which is cheaper than handling disputes at a later stage.

## Contribution management

```
1. CLA signed?          → No → close immediately
2. License compatible?  → No → close immediately
3. Change reasonable?   → No → explain and close
```

### Standard close message

```markdown
Thanks for the contribution. This PR cannot be merged because:

- [ ] No CLA. Please read [CLA.md](../../CLA.md) and paste the statement in the PR description.
- [ ] Introduces license-incompatible code (`<package>`, `<license>`). This project is AGPL-3.0.
- [ ] Scope too broad — one PR should solve one problem.
- [ ] Out of scope for the project: <specific reason>.

Happy to review a revised submission.
```

**A reason and a path forward are to be given**, not merely the statement that the
contribution does not fit the guidelines.

### Response targets

| Type | Target |
|---|---|
| Security issue | Acknowledge within 3 business days |
| Bug fix | Initial review within 1 week |
| Feature request | Directional reply within 2 weeks |
| Documentation | As soon as practical |

Where these targets cannot be met, that fact is to be stated; an explicit statement of
limited bandwidth is preferable to silence.

## CLA execution

For small projects, a statement pasted in the PR description is sufficient. A record is
to be kept:

```markdown
# CLA Sign-off Log

| Date | GitHub ID | Name | Email | Type | PR |
|---|---|---|---|---|---|
| 2026-12-09 | @alice | Alice | a@example.com | individual | #12 |
```

**This record is the evidence of relicense rights at a later date.**

| Situation | Handling |
|---|---|
| Trivial change (typo, formatting) | Acceptable risk; to be recorded |
| Substantive code | **Must sign** before merge |
| Already merged without a CLA | A signature is requested; if unreachable, a rewrite is considered |

## Handling commercial licensing inquiries

### Reply framework

```markdown
Thanks for reaching out. First, the conclusion: **if you can accept open-sourcing,
you don't need to pay.**

AGPL-3.0 already permits commercial use. A commercial license is needed when you
cannot fulfil the open source obligations (closed-source delivery, contractual bans
on disclosing source, or corporate policies excluding AGPL dependencies).

Please confirm:

1. Usage: internal deployment / binary distribution / SaaS / embedded in a closed product?
2. Do you modify the code?
3. Who are the users: employees / customers / the general public?
4. Do you need OEM redistribution?
5. Do you need a trademark license?

See [COMMERCIAL.md](../../COMMERCIAL.md) for the full decision flow.
```

### Pricing dimensions

Deployment scale; number of product lines; OEM redistribution; trademark use;
support/SLA requirements; industry.

**Prices are not to be published.** Once public, every counterparty negotiates at the
lowest tier.

### Prohibitions

- ❌ A promise of "free forever" to a named customer: conflicts with AGPL, and the
  commitment will be regretted
- ❌ Discussion of specific prices in a public issue
- ❌ Granting a large company a free license (small customers will notice)

## Handling compliance complaints

1. **Verification of the facts**: screenshots, binary strings, code comparison
2. **Assessment of severity**: negligent or malicious; extent of the impact
3. **Dispatch of a notice**: by email or issue, citing the specific sections
4. **Allowance of 30 days** (Section 8)
5. **Escalation**: platform complaint / demand letter / litigation

Template: [templates/notice-letter.md](../templates/notice-letter.md).

**The tone is to be professional, not threatening.** Most violations arise from
ignorance rather than malice.

## Trademark violations

| Situation | Handling |
|---|---|
| Fork keeps the original name | Renaming is requested |
| Cloud service uses the project name | Renaming request, or negotiation of a trademark license |
| Implied endorsement | Removal of the claim is requested |
| Domain registered with the name | Immediate escalation, no cure period |

Order: notice → 30-day cure → escalation. Malicious cases (impersonation, malware under
the original name) skip the cure period.

## Versions and releases

Semantic versioning: breaking changes bump major; backward-compatible features bump
minor; bug fixes bump patch.

**A license change is a breaking change**: it affects downstream compliance, so the major
version is to be bumped.

Release checklist: CHANGELOG updated; LICENSE unchanged (or the change recorded); source
package generated; SBOM generated; compliance record archived; release notes include
compliance information.

## Community

Signals of openness: a response to issues, if only an acknowledgement; a published
roadmap; explanations of rejections; admission of uncertainty.

### The dual-licensing tension

The community will ask whether its contributions are being sold.

**The answer is affirmative, and is to be given honestly**:

> That is exactly what the CLA is for. In exchange, the project stays AGPL open source
> and anyone can use it for free. Commercial users who cannot accept the open source
> obligations pay, and that revenue sustains maintenance. Where this arrangement is not
> accepted, forking remains available; AGPL guarantees that freedom.

**The question is not to be evaded.** Evasion damages trust more than admission does.

## Six dilemmas

**1. A large company free-rides without violating any provision.**
Internal use is lawful under AGPL. Any change would require a non-open-source license,
and the project would then no longer be open source.

**2. A contributor demands relicensing to MIT.**
The reasons for the choice of AGPL, and what would be lost, are to be explained. Where
the contributor insists, forking remains available.

**3. A fork surpasses the original.**
That is the design intent. The advantages are brand, community and the commercial
channel, not code exclusivity.

**4. A customer demands a warranty.**
Sections 15 and 16 disclaim all warranties. A commercial license can include limited
indemnity; the risk is to be assessed.

**5. Maintainer capacity is exhausted.**
The maintenance status is to be marked in the README; co-maintainers are to be sought;
or a search for a successor is to be announced. **The worst option is to continue
presenting the project as actively maintained.**

**6. A demand letter is received.**
No public argument is to be entered into. The facts are verified, a lawyer is consulted,
the legal process is followed, and whether to take the code down temporarily is assessed.
