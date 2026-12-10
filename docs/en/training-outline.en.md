# Training Outline (English)

> Chinese original: [../training-outline.md](../training-outline.md).

## Engineers (90 minutes)

| Time | Content | Format |
|---|---|---|
| 5 min | The significance: a real case (CNY 710,000 judgment) | Talk |
| 10 min | Open source ≠ free: three common misconceptions | Talk + questions |
| 10 min | The only difference between AGPL and GPL (Section 13) | Diagram |
| 15 min | Three questions: external, modified, degree of coupling | Decision tree |
| 20 min | Five architectures analyzed | Case discussion |
| 10 min | The content of the Corresponding Source | Checklist |
| 10 min | What CI will block: four checks demonstrated | Live demo |
| 10 min | Q&A | Discussion |

**Key messages**: internal use carries no obligations; the same process or static linking
produces a derivative work; a separate process using standard protocols is usually safe;
new dependencies must declare a license in the pull request; where the position is
uncertain, guidance is requested rather than a decision taken on assumption.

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
| 10 min | The cost of an incorrect assessment |
| 10 min | Q&A |

**Exercise**: an architecture diagram (frontend, backend, and one AGPL library) is
provided; the coupling points are identified, a verdict is reached, and the record is
written.

## Product and marketing (45 minutes)

| Time | Content |
|---|---|
| 5 min | Why product naming matters |
| 10 min | Three items the UI must display |
| 10 min | Marketing red lines ("official", "certified", "only") |
| 10 min | Responding to questions about open source use |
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

**Simulation**: a scenario is provided (SaaS without source, notice received); the
violated section is identified, the reply is drafted, the remediation steps are listed, and
the deadlines are stated.

## Management (30 minutes)

| Time | Content |
|---|---|
| 5 min | One sentence: the open source in use and the obligations that follow |
| 10 min | Worst case (service shutdown + damages + forced open-sourcing) |
| 10 min | Three options and their costs |
| 5 min | What resources are needed |

**One-line summary**: "A risk exists that could halt a product line. X person-months
removes it; failure to spend that amount costs Y."

## New employees (30 minutes)

| Time | Content |
|---|---|
| 5 min | The open source in use and the reasons for it |
| 10 min | The three questions |
| 5 min | Individual obligations (declare licenses, ask when unsure) |
| 5 min | What CI will block |
| 5 min | Where reference material is located |

## Quiz bank

### True / false

1. Internal use requires open-sourcing. (False)
2. AGPL prohibits commercial use. (False)
3. Static linking an AGPL library creates a derivative work. (True)
4. Separate processes over HTTP are usually not a derivative work. (True)
5. Open-sourcing the modifications alone is sufficient. (False)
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

**16. A SaaS runs on an unmodified AGPL backend. Is source provision required?**
Section 13 presupposes modification, so the answer is negative. The offering of a source
link is nevertheless recommended, and where binaries are distributed to customers,
Section 6 applies.

**17. A customer requires the contract to state "deliverables contain no open source",
whereas the product includes AGPL components. What is the appropriate course?**
The clause cannot be signed. The components and licenses are declared accurately, an SBOM
is attached, and the fulfilment of the obligations is documented. Where the customer
insists, replacement of the components or the purchase of a commercial license is assessed.

**18. The frontend is closed and the backend is a modified AGPL version. Does this present
a risk?**
The risk is high. Section 13 requires provision of the Corresponding Source; whether the
frontend forms part of it depends on coupling. Where code is shared or the two are built
together, the whole work is open-sourced. Where they are independent, the architecture is
documented. Where the position is uncertain, the work is open-sourced or a license is
purchased.
