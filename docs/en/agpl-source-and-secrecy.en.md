# Source Obligations and the Limits of Secrecy

> Chinese original: [../agpl-source-and-secrecy.md](../agpl-source-and-secrecy.md).

A user invokes §13 and asks for the source. What goes into the archive? Too little is a breach; too much is an incident — and incidents arrive faster and cost more.

The most accident-prone page here, and not because the clause is hard: fulfilling the obligation and causing the leak are the same act of bundling files. Teams skip stripping under pressure, then find a test admin account in the tarball later.

Readers: SaaS operators, release engineers, and the lawyer signing off on the handover.

## What §13 actually requires

The operative sentence (AGPL-3.0 §13, first paragraph):

> Notwithstanding any other provision of this License, if you modify the Program, your modified version must prominently offer all users interacting with it remotely through a computer network (if your version supports such interaction) an opportunity to receive the Corresponding Source of your version by providing access to the Corresponding Source from a network server at no charge, through some standard or customary means of facilitating copying of software.

Five elements, none optional:

| Element | Text | In practice |
|---|---|---|
| Trigger one | `if you modify the Program` | Unmodified versions owe nothing new |
| Trigger two | `supports such interaction` | Remote interaction — SaaS almost always does |
| Who is owed | `all users interacting with it remotely` | Users, not the world, not payers only |
| What is owed | `opportunity to receive the Corresponding Source` | An opportunity; no need to push it |
| How | `prominently`, `at no charge`, `standard or customary means` | Prominent, free, ordinary |

Three things people read past:

- **Every remote user is owed.** Not "all customers", not "anyone who passes review": anyone who can interact with your instance.
- **"Opportunity" is not "publication".** No homepage link is required — but once a user holds the source, §10 grants redistribution rights, so nothing stops it spreading.
- **The modification notice is separate.** §5a requires prominent dated notices on modified works, alongside §13; SaaS does not waive it.

§13's second paragraph: combined GPLv3 works need their source included too.

## What you must provide, what you must never provide

The left column cannot be omitted; the right must not be included — not "need not be mentioned", but must not be handed over.

| Item | Verdict | Note |
|---|---|---|
| Complete modified source, including your own code | Required | "Your version" |
| Build scripts, compile and install instructions | Required | "scripts to control those activities" |
| Interface definition files (IDL, `.proto`, types) | Required | Named explicitly |
| Source of shared libraries designed to be required | Required | Intimate data or control flow qualifies |
| Full license text, copyright notices, change notices | Required | §5a, §5b, §4 |
| User data (tables, uploads, message content) | Never | Unrelated to source; data law applies |
| Keys, tokens, private certificates, signing keys | Never | Handing them over is an incident |
| Production config (real DB hosts, internal domains, accounts) | Never | Use placeholders and documented variables |
| Code or documents under third-party NDA | Never | Get permission, or remove from the deliverable |
| Personal data (log samples, real datasets) | Never | Synthetic or redacted samples |

The hard call: **the conflict lands on build scripts.** They must be delivered, and they habitually hardcode internal registries and deploy credentials. Do not delete the script; parameterize it — keep structure, extract values.

```bash
# Wrong: internal address and credential baked into the script
docker login registry.internal.corp -u deploy -p 'ghp_xxxxxxxx'

# Right: structure kept, values external, .env.example shipped alongside
docker login "$REGISTRY_HOST" -u "$REGISTRY_USER" -p "$REGISTRY_TOKEN"
```

## Where Corresponding Source ends

The §1 definition draws the line:

> ... all the source code needed to generate, install, and (for an executable work) run the object code and to modify the work, including scripts to control those activities. However, it does not include the work's System Libraries, or general-purpose tools or generally available free programs ... not part of the work.

| Inside Corresponding Source | Outside it |
|---|---|
| All source needed to generate the work | System libraries |
| Scripts and information needed to install | Unmodified general-purpose tools (compilers) |
| Configuration structure to run (values excluded) | Generally available free programs |
| Source and interface definitions to modify | Anything regenerable from that source |
| Source of libraries designed to be required | Independent programs with no tight coupling |

Boundary calls:

- **Frontend bundle?** Not source; the generator code and build script are.
- **Vendored npm packages?** Usually not — generally available. Supply lockfiles (`package-lock.json`, `go.sum`) and retrieval method, or the build cannot be reproduced.
- **Schema and migrations?** Needed to install: yes. Seed data: no.
- **Internal admin console?** A single work with the main service (shared sessions, direct writes on the same tables, internal RPC): yes. Public API only: usually no — and the line needs architectural evidence.
- **Model weights?** Not the preferred form for modification: outside. The loading and fine-tuning code: inside.

## What is left of trade secrets

The costly misunderstanding: **an AGPL project has no trade secret in its code.** Serving users plus §10's redistribution right kills "we hide the code for advantage"; NDAs and approval gates fight the legal structure.

Your company still has trade secrets:

| Still protected | Why |
|---|---|
| Internal systems outside the deliverable | Outside "the work": no duty attaches |
| Customer data and contract terms | Unrelated to source; contract and data law protect it |
| Risk rules, pricing, fraud thresholds | Business decisions, not needed to build or run |
| Operations knowledge (runbooks, capacity models) | Not Corresponding Source |
| Trademarks and brand | Trademark law governs; AGPL §7(e) grants no trademark rights |

Draw the line by **deliverable boundary, not company boundary**: a list, each item marked in or out, signed by the architect, updated per release.

```yaml
# delivery-boundary.yaml — updated with every release
release: 1.2.3
in_scope:                      # inside the deliverable: archive it
  - apps/web
  - apps/api
  - packages/shared
  - migrations/
  - build/
out_of_scope:                  # outside it: never archive
  - internal/admin-legacy      # separate deployment, public API only
  - infra/terraform/prod       # production config, real addresses
  - data/seed                  # real customer samples
  - notebooks/risk-rules       # business rules, not needed to build
judgement_owner: architecture  # decides boundary disputes
```

Last trap: **splitting a module into an "internal microservice" to dodge the obligation.** Shared session state, direct writes on the same tables, tight internal RPC — the split changes nothing.

## Why obfuscation, minification, and binaries fail

Three independent reasons, any one fatal.

**The definition.** §13 requires Corresponding Source; §1 defines Source Code as the preferred form for making modifications. Obfuscated code, minified one-liners, and compiled output are not that form.

**The format.** §6 requires a form that `must require no special password or key for unpacking, reading or copying`. Encrypted archives and proprietary formats violate this.

**Further restrictions.** §10 forbids further restrictions on granted rights. "Sign an NDA to receive it" adds a contractual condition — mainstream reading calls that a further restriction. Debate continues; the safe course: **attach no condition**, at most a working contact address.

"Binaries only" fails at the definitional level: a binary is not source.

## Four recurring situations

### Who gets the source in multi-tenant SaaS

Every user who interacts over the network — end users and tenant administrators alike. Paying customers only, trials excluded, fails `all users`. Cheapest: a Source link visible to every logged-in user, pointing at one archive. Do not build "submit a request, legal reviews, reply in seven days" — approval deviates from `at no charge` and `standard or customary means`.

### Does the source expose the customer list

No — provided the list was never in the deliverable. The risk is packaging production config, seed data, tenant fixtures, and log samples. Scan for data patterns first (table names, email shapes, internal domains, personal names). See [Hardening a source release](source-release-hardening.en.md).

### Can I ship only a diff

No. §13 wants the complete Corresponding Source of "your version". A diff works in one case: baseline version plus full patch series, baseline publicly obtainable. Even then, build scripts, dependency locks, and interface changes get missed. Ship the full archive and log changes in `CHANGELOG`, which also satisfies §5a.

### Passing duties downstream on redistribution

§10: on each conveyance the recipient automatically receives a license from the original licensor. If your customer resells — white label, private deployment — they become the provider and §13 lands on them, but you remain the origin: they must be able to hand over yours. The contract should require downstream to keep a source offer live and add no further restrictions. OEM and channel deals miss it; see [vendor management](vendor-management.en.md).

## Checklist

**Required (the compliance floor)**

- [ ] Archive holds the complete modified source; builds from zero on a clean machine
- [ ] Archive holds build scripts, lockfiles, install instructions
- [ ] Archive holds the full license, copyright notices, dated change notices (§5a, §5b)
- [ ] Source offer reaches all remote users: no approval, no payment
- [ ] Format publicly documented: no encryption, no proprietary unpacker, no password
- [ ] GPLv3 components combined in: their source ships too
- [ ] No keys, tokens, private certificates, production config values
- [ ] Archive holds no user data, personal data, or real test samples
- [ ] No NDA or other contractual condition attached to obtaining the source

**Recommended (lower the odds of an incident)**

- [ ] `delivery-boundary.yaml` updated each release, signed by the architect
- [ ] Credential and data scans in the release pipeline, blocking on any hit
- [ ] Archive generated with `git archive`, not hand-packed, so untracked files stay out
- [ ] "What changed" recorded in `CHANGELOG`, serving §5a and customers
- [ ] One named owner for source requests, on the rota
- [ ] Boundary reviewed annually, especially after splitting microservices

Pipeline:

```bash
# Tracked files only: no local .env, logs, or caches in the archive
git archive --format=tar.gz --prefix=myapp-1.2.3/ \
  -o dist/myapp-1.2.3-src.tar.gz HEAD

# Unpack and scan again: credentials and data traces
mkdir -p /tmp/rel && tar -xzf dist/myapp-1.2.3-src.tar.gz -C /tmp/rel
gitleaks detect --source /tmp/rel --no-banner
trufflehog filesystem /tmp/rel --only-verified

# Prove reproducibility: does it build in a clean environment?
docker run --rm -v /tmp/rel/myapp-1.2.3:/src -w /src \
  -e REGISTRY_HOST=example.invalid golang:1.22 make build
```

The last command proves more than "it builds": it proves the build **needs no production secret**. If it fails, the scripts still depend on internal credentials — and whatever the archive holds, the recipient never gets real Corresponding Source.

For the audit side see [Audit rights vs. data protection](audit-vs-privacy.en.md); for a leak that already happened see [Credential leak response](secret-leak-response.en.md).
