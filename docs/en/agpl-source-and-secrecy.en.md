# Source Obligations and the Limits of Secrecy

> Chinese original: [../agpl-source-and-secrecy.md](../agpl-source-and-secrecy.md).

A user invokes §13 and requests the source. The question is what enters the archive. Too little constitutes a breach; too much constitutes an incident, and incidents arrive sooner and cost more.

This is the page most prone to accident, and not because the clause is difficult: fulfilling the obligation and causing the leak are the same act of bundling files. Under pressure, teams omit the stripping step and later discover a test administrator account in the tarball.

Intended readers: SaaS operators, release engineers, and the lawyer approving the handover.

## The requirements of §13

The operative sentence (AGPL-3.0 §13, first paragraph):

> Notwithstanding any other provision of this License, if you modify the Program, your modified version must prominently offer all users interacting with it remotely through a computer network (if your version supports such interaction) an opportunity to receive the Corresponding Source of your version by providing access to the Corresponding Source from a network server at no charge, through some standard or customary means of facilitating copying of software.

Five elements, none of them optional:

| Element | Text | In practice |
|---|---|---|
| Trigger one | `if you modify the Program` | Unmodified versions owe nothing new |
| Trigger two | `supports such interaction` | Remote interaction; SaaS almost always provides it |
| Who is owed | `all users interacting with it remotely` | Users, not the public at large, and not payers alone |
| What is owed | `opportunity to receive the Corresponding Source` | An opportunity; delivery is not required |
| How | `prominently`, `at no charge`, `standard or customary means` | Prominent, free of charge, ordinary |

Three points that readers commonly overlook:

- **Every remote user is owed.** Not "all customers", not "anyone who passes review": any party able to interact with the instance.
- **"Opportunity" is not "publication".** A homepage link is not required; however, once a user holds the source, §10 grants redistribution rights, and its spread cannot be prevented.
- **The modification notice is a separate obligation.** §5a requires prominent dated notices on modified works, alongside §13; SaaS does not waive that requirement.

The second paragraph of §13: combined GPLv3 works require their source to be included as well.

## Required and prohibited content

The left column cannot be omitted; the right column must not be included: not merely "need not be mentioned", but must not be handed over.

| Item | Verdict | Note |
|---|---|---|
| Complete modified source, including the distributor's own code | Required | "Your version" |
| Build scripts, compile and install instructions | Required | "scripts to control those activities" |
| Interface definition files (IDL, `.proto`, types) | Required | Named explicitly |
| Source of shared libraries designed to be required | Required | Intimate data or control flow qualifies |
| Full license text, copyright notices, change notices | Required | §5a, §5b, §4 |
| User data (tables, uploads, message content) | Never | Unrelated to source; data law applies |
| Keys, tokens, private certificates, signing keys | Never | Handing them over is an incident |
| Production config (real DB hosts, internal domains, accounts) | Never | Placeholders and documented variables are used instead |
| Code or documents under third-party NDA | Never | Obtain permission, or remove from the deliverable |
| Personal data (log samples, real datasets) | Never | Synthetic or redacted samples |

The difficult case: **the conflict falls on build scripts.** They must be delivered, and they habitually hardcode internal registries and deployment credentials. The script must not be deleted; it must be parameterised, with structure retained and values extracted.

```bash
# Wrong: internal address and credential baked into the script
docker login registry.internal.corp -u deploy -p 'ghp_xxxxxxxx'

# Right: structure kept, values external, .env.example shipped alongside
docker login "$REGISTRY_HOST" -u "$REGISTRY_USER" -p "$REGISTRY_TOKEN"
```

## The boundary of Corresponding Source

The definition in §1 draws the boundary:

> ... all the source code needed to generate, install, and (for an executable work) run the object code and to modify the work, including scripts to control those activities. However, it does not include the work's System Libraries, or general-purpose tools or generally available free programs ... not part of the work.

| Inside Corresponding Source | Outside it |
|---|---|
| All source needed to generate the work | System libraries |
| Scripts and information needed to install | Unmodified general-purpose tools (compilers) |
| Configuration structure to run (values excluded) | Generally available free programs |
| Source and interface definitions to modify | Anything regenerable from that source |
| Source of libraries designed to be required | Independent programs with no tight coupling |

Boundary determinations:

- **Frontend bundle:** not source; the generator code and build script are.
- **Vendored npm packages:** usually not, being generally available. Lockfiles (`package-lock.json`, `go.sum`) and the retrieval method must be supplied, or the build cannot be reproduced.
- **Schema and migrations:** required for installation, therefore included. Seed data: excluded.
- **Internal admin console:** a single work with the main service (shared sessions, direct writes on the same tables, internal RPC), therefore included. Public API only: usually excluded, and the determination requires architectural evidence.
- **Model weights:** not the preferred form for modification, therefore outside. The loading and fine-tuning code: inside.

## The remaining scope of trade secrets

The costly misunderstanding: **an AGPL project holds no trade secret in its code.** Serving users, together with the redistribution right in §10, defeats the strategy of hiding the code for competitive advantage; NDAs and approval gates contend against the legal structure.

The company nevertheless retains trade secrets:

| Still protected | Why |
|---|---|
| Internal systems outside the deliverable | Outside "the work": no duty attaches |
| Customer data and contract terms | Unrelated to source; contract and data law protect it |
| Risk rules, pricing, fraud thresholds | Business decisions, not needed to build or run |
| Operations knowledge (runbooks, capacity models) | Not Corresponding Source |
| Trademarks and brand | Trademark law governs; AGPL §7(e) grants no trademark rights |

The boundary is drawn by **deliverable boundary, not company boundary**: a list, each item marked in or out, signed by the architect and updated with each release.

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

A final pitfall: **splitting a module into an "internal microservice" in order to avoid the obligation.** Shared session state, direct writes on the same tables, tight internal RPC: the split changes nothing.

## Failure of obfuscation, minification, and binaries

Three independent grounds, any one of them fatal.

**The definition.** §13 requires Corresponding Source; §1 defines Source Code as the preferred form for making modifications. Obfuscated code, minified single-line output and compiled output are not that form.

**The format.** §6 requires a form that `must require no special password or key for unpacking, reading or copying`. Encrypted archives and proprietary formats violate this requirement.

**Further restrictions.** §10 forbids further restrictions on the rights granted. "Sign an NDA to receive it" adds a contractual condition, which the mainstream reading treats as a further restriction. The debate continues; the safe course is to **attach no condition**, at most a working contact address.

"Binaries only" fails at the definitional level: a binary is not source.

## Four recurring situations

### Recipients of the source in multi-tenant SaaS

Every user who interacts over the network, end users and tenant administrators alike. Restriction to paying customers, with trials excluded, fails the requirement of `all users`. The least costly arrangement is a Source link visible to every logged-in user, pointing at a single archive. A process of "submit a request, legal reviews, reply in seven days" should not be built: approval deviates from `at no charge` and `standard or customary means`.

### Exposure of the customer list

No, provided the list was never part of the deliverable. The risk lies in packaging production config, seed data, tenant fixtures and log samples. Scanning for data patterns should precede release (table names, email shapes, internal domains, personal names). See [Hardening a source release](source-release-hardening.en.md).

### Distribution of a diff alone

No. §13 requires the complete Corresponding Source of the version distributed. A diff suffices in one case: the baseline version plus the full patch series, with the baseline publicly obtainable. Even then, build scripts, dependency locks and interface changes are commonly omitted. The full archive should be shipped, with changes recorded in `CHANGELOG`, which also satisfies §5a.

### Downstream duty transmission on redistribution

§10: on each conveyance the recipient automatically receives a license from the original licensor. Where a customer resells (white label, private deployment), that customer becomes the provider and §13 applies to it, but the original party remains the origin: the customer must be able to hand over the original source. The contract should require downstream parties to keep a source offer live and to add no further restrictions. OEM and channel agreements commonly omit this; see [vendor management](vendor-management.en.md).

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

**Recommended (reduces the likelihood of an incident)**

- [ ] `delivery-boundary.yaml` updated each release, signed by the architect
- [ ] Credential and data scans in the release pipeline, blocking on any hit
- [ ] Archive generated with `git archive`, not hand-packed, so that untracked files stay out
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

The last command proves more than the fact that the build succeeds: it proves that the build **needs no production secret**. If it fails, the scripts still depend on internal credentials, and whatever the archive holds, the recipient does not receive genuine Corresponding Source.

For the audit dimension see [Audit rights vs. data protection](audit-vs-privacy.en.md); for a leak that has already occurred see [Credential leak response](secret-leak-response.en.md).
