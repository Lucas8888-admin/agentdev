# FAQ (English)

> Not legal advice. The authoritative text is [LICENSE](../agpl-text.md).
> Full 70-question Chinese FAQ: [../faq.md](../faq.md).

## Basics

**Is AGPL-3.0 an open source license?**
Yes. It is OSI-approved and FSF-published. Open source does not mean
"non-commercial" — AGPL explicitly permits commercial use.

**How is AGPL different from GPL?**
Only Section 13: if users interact with your modified version over a network,
you must offer them the source. GPL has no such clause, which is why closed-source
SaaS on GPL code is legal.

**Is AGPL viral?**
Yes, it is strong copyleft. Derivative works must be licensed under AGPL-3.0.
But the scope is derivative works — not "everything on the same server".

**How far does the copyleft reach?**
Until "is it a derivative work". The test is coupling: static linking, same
process, same compilation unit → yes; separate processes over standard protocols
→ usually no.

**Does AGPL allow charging money?**
Yes. You may sell media, services, support, and custom development. You just
cannot forbid downstream redistribution.

**Does AGPL allow commercial use?**
Yes. A project cannot add "no commercial use" on top of AGPL — such added terms
conflict with the license and have been held invalid in Chinese courts.

**Does "open source" mean "free of charge"?**
No. Open source is about source availability and redistribution freedom; "free"
is about price. Unrelated concepts.

**Will AGPL force me to reveal trade secrets?**
Not automatically, but it depends on coupling. You only need to publish the part
derived from this project. If the two are inseparable, everything must be
published — in which case a commercial license is usually the answer.

**Is the program's output covered by AGPL?**
No. Section 2: output from running the program is not covered. Files, reports,
and data you generate are entirely yours.

**Do I owe the author royalties?**
No. AGPL requires no royalty or revenue share.

**Does AGPL have a patent clause?**
Yes, Section 11. Contributors grant a patent license; if you sue over the project,
your patent license terminates.

**Is this project "AGPL-3.0 only" or "or later"?**
Check the LICENSE header and package metadata — they must agree.

## Internal use and SaaS

**We only deploy on the intranet — must we open-source?**
No. Internal use is neither distribution nor a network service.

**We modified it but only use it internally — must we publish?**
No. Section 2: modifying a private copy is not conveying.

**Sending a zip to a colleague — is that distribution?**
Within the same legal entity, usually not. Across legal entities, yes.

**We gave a contractor an account — is that still internal?**
No. A contractor is a separate legal entity, i.e. a third party. If you modified
the code, Section 13 is triggered.

**We gave a customer an account — must we open-source?**
If the system includes your modified version and the customer interacts with it
over a network, yes — Section 13 requires providing them the source.

**Does a free public beta count?**
Yes. Open to unspecified persons is a public service regardless of price.

**We deploy at the customer's site — is that distribution?**
Yes. Delivery is distribution (Section 6), and customer access is network
interaction (Section 13).

**Are parent and subsidiary "internal"?**
Separate legal entities are usually external. Same entity, different departments
is internal. Controlled affiliates are grey — treat as external.

**Must SaaS publish source to everyone?**
Not to everyone — to **the users of that service**. Section 13 requires offering
source access to each user interacting with the modified version over a network.

**We didn't modify it, just deploy as SaaS — must we open-source?**
Section 13 presupposes modification, so no. But if you **distribute** binaries,
Section 6 still applies.

**What counts as "offering" the source?**
A prominent link in the interface, or an equivalent means. It must point to
*your* version's complete Corresponding Source, be permanently available, and be
free to access.

**Is a footer link prominent enough?**
Usually yes. "Prominent" means not buried several clicks deep. Footer, "About",
or "Legal" pages are common and accepted.

**Is a public GitHub repo enough?**
Yes, provided it is *your modified version's* complete source, publicly
accessible, and matches what is running in production.

**Can I just link to the upstream original?**
No. If you modified it, you must provide your version.

## Distribution and source

**What counts as distribution?**
Any act enabling others to make or receive copies: binaries, images, installers,
source, network downloads.

**Is pushing a Docker image to a public registry distribution?**
Yes. You must provide the Corresponding Source.

**What if we don't?**
You violate Section 6. Your license may terminate and continued distribution is
infringement.

**What's the difference between "source" and "Corresponding Source"?**
Corresponding Source includes everything needed to generate, install, and run
that binary: source, build scripts, interface definitions, code generator inputs.
A `src/` directory alone is often insufficient.

**Must we provide third-party dependency source?**
Not their source, but you must keep their notices, ensure license compatibility,
and list them in documentation.

**Must we provide system libraries and compilers?**
No. Section 1 excludes System Libraries and general-purpose tools.

**Must the source be free?**
Yes. You may charge media cost, not a source license fee.

**Can we use a written offer instead?**
Yes, but only for physical media distribution. Network distribution requires
equivalent access from the same place.

**How long must a written offer remain valid?**
At least three years, and as long as you offer spare parts or support for that
product model.

**What extra applies when shipping in hardware?**
If it is a User Product (consumer), you must provide **Installation Information** —
methods, procedures, and keys needed to install and run modified versions.
A locked bootloader means you cannot comply.

**Are industrial devices and servers "User Products"?**
Usually not. The Installation Information requirement targets consumer products.

**Can we add a "no commercial use" notice when distributing?**
No. Section 7 permits adding obligations, never removing rights.

**Can we require attribution?**
Yes — that falls under Section 7(b), preservation of reasonable legal notices.

## Commercial and procurement

**When do we need a commercial license?**
When you need closed-source use and cannot accept AGPL's obligations.

**What exactly are we buying?**
A license exempting you from AGPL's source-disclosure obligations. Not ownership,
not a warranty.

**Does it include support?**
Depends on the agreement. By default no.

**Is it perpetual?**
Depends. Common structures: perpetual license + annual maintenance, or subscription.

**Our policy bans AGPL dependencies. What now?**
Either buy a commercial license (which provides a non-AGPL authorization
document suitable for compliance review), or don't use the project.

**We already received a complaint — can we still buy a license?**
Yes, that can be negotiated. But the infringement period that already occurred
does not disappear. The earlier you reach out, the more room there is.

**Can we use the AGPL version in a closed product without buying?**
No, unless the closed part is genuinely independent (not a derivative work).
That boundary is narrow and the downside of guessing wrong is severe.

## Architecture

**AGPL backend, closed frontend — allowed?**
**The most contested question in AGPL; there is no settled answer.** The
conservative view: a frontend communicating over standard HTTP, sharing no code,
built separately, can be argued to be independent. But the risk is high — either
open-source the whole thing or buy a license.

**Does calling over gRPC/REST count as linking?**
Usually not "linking", but it may still be "intimate". The test is overall
coupling, not the wire protocol.

**We dynamically link an AGPL library — must we open-source?**
Very likely yes. LGPL has the dynamic-linking exemption; AGPL does not.

**We invoke the executable via subprocess — must we open-source?**
Usually not. Separate process + CLI is a classic independent program. But if you
exchange internal data structures over pipes, the analysis gets harder.

**We load it as an in-process plugin — must we open-source?**
Yes. In-process plugin loading is generally a derivative work.

**We only share a database — derivative work?**
Usually not. Sharing data is not sharing code.

**We use it as a build tool in CI — must we open-source?**
Usually not. Tool input/output is not a derivative work.

**We use it to generate code — is the generated code covered?**
Output is not covered (Section 2). But if the generator's templates are embedded
in the output, analyze case by case.

**Does containerization change anything?**
No. A container is just a distribution format. Pushing an image is distribution.

**Our AGPL part and our code run in separate containers — independent?**
Container isolation is a favorable signal but not decisive. What matters is
whether code and build are shared.

## Contributing and forking

**Why must contributors sign a CLA?**
The project is dual-licensed and needs copyright concentration. Without a CLA,
one external contribution permanently blocks commercial licensing.

**Does the CLA take my copyright?**
No. You keep copyright; you grant the project the right to relicense under any
terms. You may use the same code anywhere else.

**I'm an employee — do I need my employer's consent?**
If the contribution relates to your work, usually yes. See the corporate
contributor process in [CLA.md](../../CLA.md).

**Can I fork and relicense as MIT?**
No. Forks remain bound by AGPL-3.0; derivatives must stay AGPL-3.0.

**Can I fork and use it closed-source commercially?**
No, unless you buy a commercial license.

**Must I rename a fork?**
If you distribute it, yes — use a non-confusing name. See [TRADEMARK.md](../../TRADEMARK.md).

**Can I write "based on agentdev" in my README?**
Yes, that is encouraged. Factual references are permitted.

**Can I bundle it into my commercial distribution?**
Yes, provided you fulfill all AGPL distribution obligations including source.

**Can I copy code into my open source project?**
Yes, but your project must become AGPL-3.0 overall if it is a derivative work.

**Can I submit a PR without signing the CLA?**
No. It will not be merged.

## Other

**Is there any warranty?**
No. Sections 15 and 16 disclaim all warranties.

**How do I report a security issue?**
Privately, per [SECURITY.md](../../SECURITY.md). Do not open a public issue.

**Will the author keep maintaining it?**
No commitment. Maintenance depends on the author's time and interest. A commercial
license can include support terms.

**What if the project is renamed or moved?**
Your license remains valid.

**What if the project is sold to another company?**
Your license remains valid; the assignee inherits the obligations.

**Can I name my product after this project?**
No, not without a trademark license.

**Old versions had a different license — which applies?**
Each commit is licensed as of that commit. Rights you obtained under an older
license are not revoked by a newer release.

**Do I need permission to cite this project in a paper?**
No. Academic citation is fair use.

**Can I run paid training based on this project?**
Yes. Training is a service, not distribution. But if you distribute modified
code during training, AGPL still applies.

**Is this FAQ legal advice?**
No. It is engineering guidance. For material commercial stakes, consult a lawyer
and rely on the English text in [LICENSE](../agpl-text.md).
