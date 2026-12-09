# Model License Comparison (English)

> Why model licenses (Kimi K3, Llama, etc.) should not be used as code repository
> licenses. Chinese original: [../model-licenses.md](../model-licenses.md).
> Based on public license texts. Not legal advice.

## Core conclusions

1. **Model licenses are not OSI-approved.** GitHub cannot detect them; `licenseInfo`
   is null; dependency scanners report "unknown".
2. They are written **for model weights**. Terms reference "weights, parameters,
   configuration files" — semantically wrong for a code repository.
3. Most model licenses **permit commercial use**, with threshold-triggered
   obligations. If you want "no commercial use", you need a different license family.
4. **Declare code and model separately.** Do not merge them into one LICENSE file.

## Comparison

| Model | License | Commercial use | Key restriction | OSI-approved |
|---|---|---|---|---|
| **Kimi K3** | Kimi K3 License (custom, 5 clauses) | ✅ | MaaS business with > USD 20M revenue over 12 months requires a separate agreement; > 100M MAU requires UI attribution | ❌ |
| **Kimi K2** | Modified MIT | ✅ | Commercial products > 100M MAU or > USD 20M monthly revenue must prominently display "Kimi K2" | ❌ |
| **Llama 3/4** | Llama Community License | ✅ | > 700M MAU requires a separate license; cannot use outputs to train other LLMs; naming requirements | ❌ |
| **Qwen** | Apache-2.0 (most) | ✅ | None | ✅ |
| **DeepSeek** | MIT / Model License | ✅ | Varies by version | Partial |
| **Mistral** | Apache-2.0 / MRL | ✅ | MRL versions have revenue thresholds | Partial |
| **Gemma** | Gemma Terms of Use | ✅ | Prohibited-use list; must pass terms downstream | ❌ |
| **Phi** | MIT | ✅ | None | ✅ |

## Kimi K3 License, clause by clause

### Grant

Permission is granted to deal in the Software without restriction — including
model weights, parameters, configuration files, inference and training code, and
documentation. Rights include use, copy, modify, merge, publish, distribute,
sublicense, **sell**, and to run, deploy, fine-tune, and create derivative works.

**Broader than MIT**: MIT does not explicitly enumerate "run, deploy, fine-tune".

### Clause 1 — Notices and lawful use

Keep the copyright and permission notices. Use must comply with applicable laws.

### Clause 2 — MaaS revenue threshold

> "Model as a Service" means giving a third party access to language model
> inference or fine-tuning (e.g. via API) in a manner that allows such third party
> to exercise meaningful control over the inputs, parameters, or training data.

**Narrow definition**, expressly excluding (a) end-user products with model
capabilities embedded within specific features or harnesses, and (b) mere relaying
of requests to models hosted by others.

**Trigger**: operating a MaaS business, and the aggregate revenue of the licensee
and its affiliates exceeds **USD 20 million over any consecutive 12 months**.

**Obligation**: enter into a separate agreement with Moonshot AI before any
commercial use.

### Clause 3 — Attribution

**Trigger**: commercial products or services with more than **100 million MAU**,
or more than **USD 20 million monthly revenue**.

**Obligation**: prominently display "Kimi K3" on the user interface.

### Clause 4 — Exemptions

Clauses 2 and 3 do not apply to: (a) internal use — any use that does not make the
Software, its outputs, or its underlying capabilities available to third parties;
or (b) use through Moonshot AI's official products or certified inference partners.

### Clause 5 — Disclaimer

Standard AS IS disclaimer, no warranty.

### Assessment

| Dimension | Rating |
|---|---|
| Clarity | Relatively high — definitions are clearer than most custom licenses |
| Commercial friendliness | High — the USD 20M threshold is unreachable for most companies |
| Predictability | Medium — the content of the "separate agreement" is not public |
| Portability | Low — cannot serve as a code repository license |
| Legal risk | Medium — no case law; interpretation rests with the vendor |

## The badgeware pattern

A licensing design pattern: **grant all the basic rights, trigger obligations only
when you get very large** (usually attribution or a separate negotiation).

The OSI license-discuss list called Kimi K2's Modified MIT "a new kind of badgeware
license" in 2025.

### Why vendors do it

```
Fully open (MIT)   → large companies take it, nothing comes back
Fully closed       → nobody uses it, no ecosystem
Badgeware          → free diffusion at small scale, leverage at large scale
```

Commercially rational. But:

- **Not open source** under the OSI definition (scale restrictions disqualify it);
- Cannot enter enterprise procurement allowlists requiring OSI-approved licenses;
- Ecosystem tooling (SBOM, scanners, compliance platforms) cannot classify it;
- Untested in court.

### If you want to imitate it

**Do not write your own.** Use existing texts:

| Need | Recommended |
|---|---|
| Small-scale free, large-scale negotiate | **BSL 1.1** (auto-converts to Apache after 4 years) |
| Small businesses free | **PolyForm Small Business** |
| No commercial use | **PolyForm Noncommercial 1.0.0** |
| Fully free | MIT / Apache-2.0 |

## The Open Source AI Definition

OSI published the **Open Source AI Definition (OSAID)** in 2024, defining four
freedoms: use for any purpose, study and inspect, modify for any purpose, and
share with or without modifications.

**Key requirement**: sufficient **data information** for a skilled person to
rebuild a substantially equivalent system.

### Why most "open models" fail it

| Requirement | Kimi K3 | Llama | Qwen |
|---|---|---|---|
| Weights available | ✅ | ✅ | ✅ |
| Training code | ✅ | ⚠️ partial | ⚠️ partial |
| Training data information | ❌ | ❌ | ❌ |
| Full training pipeline | ❌ | ❌ | ❌ |
| No use restrictions | ⚠️ thresholds | ⚠️ MAU cap | ✅ |

**This is why vendors say "open-weight", not "open source".** The wording is accurate.

## Declaring code and model separately

```
LICENSE                  ← code: AGPL-3.0 (or another OSI license)
MODEL_LICENSE            ← model: vendor license (e.g. Kimi K3 License)
THIRD_PARTY_NOTICES.md   ← dependencies, models, and libraries
README.md                ← explains which part is under which license
```

### README wording

```markdown
## Licensing

This repository contains two kinds of content under different licenses:

| Content | License | Notes |
|---|---|---|
| Source code (`src/`, `scripts/`) | AGPL-3.0, see [LICENSE](LICENSE) | Free to use, modify, distribute, including commercially |
| Model weights (`models/`) | Upstream vendor license | See [MODEL_LICENSE](MODEL_LICENSE) |

Neither grants rights over the other.
```

### Common mistakes

| Mistake | Problem |
|---|---|
| Copying a model license into `LICENSE` | GitHub cannot detect it; code licensing unclear |
| Concatenating two licenses in one file | No determinable boundary |
| Applying the model license to the whole repo | The code is no longer open source |
| Claiming "the model is open source" | Fails OSAID without data information |

## References

- Kimi K3 License: <https://huggingface.co/moonshotai/Kimi-K3/blob/main/LICENSE>
- Kimi K3 announcement: <https://www.kimi.com/news/kimi-k3-open-source>
- OSI Open Source AI Definition: <https://opensource.org/ai/open-source-ai-definition>
- OSI badgeware discussion: <https://lists.opensource.org/pipermail/license-discuss_lists.opensource.org/2025-July/022379.html>
- Llama Community License: <https://www.llama.com/llama4/license/>

> License texts change. Verify against the official originals before use.
