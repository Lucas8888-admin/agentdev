# Maintainer Guide (English)

> Chinese original: [../maintainer-guide.md](../maintainer-guide.md).

## Three identities

| Identity | Duty | Conflict |
|---|---|---|
| **Open source maintainer** | Accept contributions, stay open | Conflicts with commercial interests |
| **Copyright holder** | Enforce rights, issue commercial licenses | Conflicts with community expectations |
| **Brand owner** | Protect the name and marks | Conflicts with forking freedom |

**These three necessarily conflict.** Decide the boundaries in advance — cheaper
than handling disputes later.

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

**Give a reason and a path forward.** Never just "doesn't fit our guidelines."

### Response targets

| Type | Target |
|---|---|
| Security issue | Acknowledge within 3 business days |
| Bug fix | Initial review within 1 week |
| Feature request | Directional reply within 2 weeks |
| Documentation | As soon as practical |

If you can't meet these, say so. "Limited bandwidth right now" beats silence.

## CLA execution

For small projects, a statement pasted in the PR description is sufficient. Keep a
record:

```markdown
# CLA Sign-off Log

| Date | GitHub ID | Name | Email | Type | PR |
|---|---|---|---|---|---|
| 2026-12-09 | @alice | Alice | a@example.com | individual | #12 |
```

**This is your evidence of relicense rights later.**

| Situation | Handling |
|---|---|
| Trivial change (typo, formatting) | Acceptable risk, record it |
| Substantive code | **Must sign** before merge |
| Already merged without a CLA | Request a signature; if unreachable, consider rewriting |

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

**Do not publish prices.** Once public, everyone negotiates at the lowest tier.

### Don't

- ❌ Promise "free forever for you" — conflicts with AGPL and you'll regret it
- ❌ Discuss specific prices in a public issue
- ❌ Give a large company a free license (small customers will notice)

## Handling compliance complaints

1. **Verify the facts** — screenshots, binary strings, code comparison
2. **Assess severity** — negligent or malicious? how wide?
3. **Send a notice** — email or issue, citing the specific sections
4. **Allow 30 days** (Section 8)
5. **Escalate** — platform complaint / demand letter / litigation

Template: [templates/notice-letter.md](../templates/notice-letter.md).

**Be professional, not threatening.** Most violations are ignorance, not malice.

## Trademark violations

| Situation | Handling |
|---|---|
| Fork keeps the original name | Ask them to rename |
| Cloud service uses the project name | Rename request, or negotiate a trademark license |
| Implied endorsement | Ask them to remove the claim |
| Domain registered with the name | Escalate directly, no cure period |

Order: notice → 30-day cure → escalation. Malicious cases (impersonation, malware
under the original name) skip the cure period.

## Versions and releases

Semantic versioning: breaking changes bump major; backward-compatible features bump
minor; bug fixes bump patch.

**A license change is a breaking change** — it affects downstream compliance, so
bump major.

Release checklist: CHANGELOG updated; LICENSE unchanged (or the change recorded);
source package generated; SBOM generated; compliance record archived; release notes
include compliance information.

## Community

Signals of openness: respond to issues even just to acknowledge; publish a roadmap;
explain rejections; admit uncertainty.

### The dual-licensing tension

The community will ask: "You're selling our contributions?"

**Answer honestly**:

> Yes — that is exactly what the CLA is for. In exchange, the project stays AGPL
> open source and anyone can use it for free. Commercial users who cannot accept
> the open source obligations pay, and that revenue sustains maintenance.
> If you don't accept this arrangement, you can fork — AGPL guarantees that freedom.

**Don't dodge the question.** Dodging damages trust more than admitting it.

## Six dilemmas

**1. A large company free-rides without violating anything.**
Internal use is legal under AGPL. To change it you'd need a non-open-source license
— and then you're no longer open source.

**2. A contributor demands relicensing to MIT.**
Explain why AGPL was chosen and what would be lost. If they insist, they can fork.

**3. A fork surpasses the original.**
That is the design intent. Your advantages are brand, community, and the commercial
channel — not code exclusivity.

**4. A customer demands a warranty.**
Sections 15 and 16 disclaim all warranties. A commercial license can include limited
indemnity — assess the risk.

**5. You run out of energy.**
Mark the maintenance status in the README; look for co-maintainers; or announce
you're looking for a successor. **The worst option is pretending you're still
maintaining it.**

**6. You receive a demand letter.**
Don't argue publicly. Verify the facts, consult a lawyer, follow the legal process,
and assess whether to take down the code temporarily.
