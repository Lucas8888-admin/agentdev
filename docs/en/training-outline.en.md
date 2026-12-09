# Training Outline (English)

> Chinese original: [../training-outline.md](../training-outline.md).

## Engineers (90 minutes)

| Time | Content | Format |
|---|---|---|
| 5 min | Why this matters: a real case (CNY 710,000 judgment) | Talk |
| 10 min | Open source ≠ free: three common misconceptions | Talk + questions |
| 10 min | The only difference between AGPL and GPL (Section 13) | Diagram |
| 15 min | Three questions: external? modified? how coupled? | Decision tree |
| 20 min | Five architectures analyzed | Case discussion |
| 10 min | What the Corresponding Source contains | Checklist |
| 10 min | What CI will block: four checks demoed | Live demo |
| 10 min | Q&A | Discussion |

**Key messages**: internal use carries zero obligations; same process or static linking
is a derivative work; separate process with standard protocols is usually safe; new
dependencies must declare a license in the PR; when unsure, ask — don't gamble.

Materials: [decision-tree.en.md](decision-tree.en.md),
[architecture-patterns.en.md](architecture-patterns.en.md),
[../quick-reference.md](../quick-reference.md).

## Architects (120 minutes)

| Time | Content |
|---|---|
| 10 min | Why assessment is hard: no universal standard |
| 15 min | Four coupling dimensions (compilation / linking / memory / data) |
| 25 min | Twelve architecture patterns |
| 20 min | The most contested case: frontend + AGPL backend |
| 15 min | Writing an assessment record (hands-on) |
| 15 min | Anti-Tivoization in embedded systems |
| 10 min | The cost of getting it wrong |
| 10 min | Q&A |

**Exercise**: given an architecture diagram (frontend + backend + one AGPL library),
identify coupling points, reach a verdict, and write the record.

## Product and marketing (45 minutes)

| Time | Content |
|---|---|
| 5 min | Why product naming matters |
| 10 min | Three things the UI must display |
| 10 min | Marketing red lines ("official", "certified", "only") |
| 10 min | Answering "do you use open source?" |
| 10 min | Q&A |

## Legal (180 minutes)

| Time | Content |
|---|---|
| 30 min | AGPL sections 0–17 |
| 20 min | Chinese legal framework and four cases |
| 20 min | Compatibility matrix and dependency review |
| 20 min | Contract clauses: customer side and supplier side |
| 20 min | Handling a notice (simulation) |
| 20 min | Commercial license agreement essentials |
| 20 min | M&A due diligence essentials |
| 20 min | Case discussion and Q&A |

**Simulation**: given a scenario (SaaS without source, notice received): identify the
violated section, draft the reply, list remediation steps, and state the deadlines.

## Management (30 minutes)

| Time | Content |
|---|---|
| 5 min | One sentence: what we use and what obligations follow |
| 10 min | Worst case (service shutdown + damages + forced open-sourcing) |
| 10 min | Three options and their costs |
| 5 min | What resources are needed |

**One-line summary**: "We have a risk that could halt a product line. X person-months
removes it; not spending that costs Y."

## New employees (30 minutes)

| Time | Content |
|---|---|
| 5 min | What open source we use and why |
| 10 min | The three questions |
| 5 min | What I need to do (declare licenses, ask when unsure) |
| 5 min | What CI will block |
| 5 min | Where to look things up |

## Quiz bank

### True / false

1. Internal use requires open-sourcing. (False)
2. AGPL prohibits commercial use. (False)
3. Static linking an AGPL library creates a derivative work. (True)
4. Separate processes over HTTP are usually not a derivative work. (True)
5. Open-sourcing only your modifications is enough. (False)
6. Using an AGPL tool means its output must be open-sourced. (False)
7. Renaming the product removes the AGPL obligations. (False)
8. Giving customers accounts counts as internal use. (False)
9. Dynamic linking an AGPL library has the same effect as an LGPL one. (False)
10. Curing within 30 days of a first notice permanently reinstates the license. (True)

### Multiple choice

**11. Which situation requires providing source to users?**
A. Internal deployment B. Modified version offered as SaaS C. Running locally D. Internal distribution
**Answer: B**

**12. Which is NOT part of the Corresponding Source?**
A. Build scripts B. Code generator inputs C. System libraries D. Installation instructions
**Answer: C**

**13. Which license is incompatible with AGPL-3.0?**
A. MIT B. Apache-2.0 C. GPL-2.0-only D. MPL-2.0
**Answer: C**

**14. What is the first thing to do after receiving a compliance notice?**
A. Call a lawyer B. Stop the violating activity C. Delete the repository D. Respond publicly
**Answer: B**

**15. Which statement is false?**
A. AGPL permits charging money B. AGPL permits commercial use C. AGPL requires derivatives to use the same license D. AGPL requires all users to publish their own code
**Answer: D**

### Scenario questions

**16. We run a SaaS on an unmodified AGPL backend. Must we provide source?**
Section 13 presupposes modification, so no. But offering a source link is recommended,
and if you distribute binaries to customers, Section 6 applies.

**17. A customer wants the contract to state "deliverables contain no open source", but
our product includes AGPL components. What do we do?**
You cannot sign it. Declare the components and licenses accurately, attach an SBOM, and
document that obligations are fulfilled. If the customer insists, assess replacing the
components or buying a commercial license.

**18. Our frontend is closed and the backend is a modified AGPL version. Is that risky?**
High risk. Section 13 requires providing the Corresponding Source; whether the frontend
is part of it depends on coupling. If they share code or are built together, open-source
the whole thing. If independent, document the architecture. When unsure, open-source or
buy a license.
