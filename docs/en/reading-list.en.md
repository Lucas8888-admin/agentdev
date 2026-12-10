# Further Reading (English)

> Chinese original: [../reading-list.md](../reading-list.md).

## Official texts

| Resource | Notes |
|---|---|
| ★ [GNU AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) | The authoritative text |
| ★ [GNU GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html) | FSF answers; many specific questions are addressed there |
| [GNU license list](https://www.gnu.org/licenses/license-list.html) | Compatibility guidance |
| [SPDX License List](https://spdx.org/licenses/) | Standard identifiers |
| [OSI approved licenses](https://opensource.org/licenses) | The criteria for open source |
| [Open Source Definition](https://opensource.org/osd) | The ten criteria |
| [Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition) | OSAID for models |

## License texts

| Resource | Notes |
|---|---|
| [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) | AGPL's basis |
| [LGPL-3.0](https://www.gnu.org/licenses/lgpl-3.0.html) | Library copyleft |
| [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) | Permissive with patent terms |
| [MPL-2.0](https://www.mozilla.org/en-US/MPL/2.0/) | File-level copyleft |
| [BSL 1.1](https://mariadb.com/bsl11/) | Time-converting source-available |
| [PolyForm licenses](https://polyformproject.org/licenses/) | Clear-text non-open-source family |
| [SSPL](https://www.mongodb.com/licensing/server-side-public-license) | Server Side Public License |
| [Elastic License 2.0](https://www.elastic.co/licensing/elastic-license) | Prohibits managed service |

## Compliance practice

| Resource | Notes |
|---|---|
| ★ [SPDX specification](https://spdx.github.io/spdx-spec/) | ISO-standard SBOM format |
| ★ [CycloneDX specification](https://cyclonedx.org/specification/overview/) | Lighter SBOM format |
| [OpenChain](https://www.openchainproject.org/) | Compliance management standard for large organizations |
| [CISA SBOM](https://www.cisa.gov/sbom) | US government SBOM guidance |
| [NTIA SBOM minimum elements](https://www.ntia.gov/page/software-bill-materials) | The mandatory content of an SBOM |

## Chinese law

| Resource | Notes |
|---|---|
| Copyright Law of the PRC | Foundation |
| Regulations on Computer Software Protection | Software-specific rules |
| Civil Code, Contract Part | Contract characterization of licenses |
| Cybersecurity Law / Data Security Law / PIPL | Adjacent obligations |
| Cryptography Law | Relevant to encryption-related projects |

### Case law

| Case | Point |
|---|---|
| Digital Heaven v. Youzi (2019) | China's first GPL case; license file placement matters |
| Luohe v. Wanyou | GPLv3 as a condition subsequent; added commercial restrictions void |
| `(2021)最高法知民终2063号` | SPC confirms GPL 3.0's effect |
| `(2021)最高法知民终51号` | "Unclean hands" rejected |

## Tooling

| Tool | Purpose |
|---|---|
| [syft](https://github.com/anchore/syft) | SBOM generation |
| [cdxgen](https://github.com/CycloneDX/cdxgen) | Official CycloneDX generator |
| [trivy](https://github.com/aquasecurity/trivy) | Vulnerabilities + SBOM |
| [grype](https://github.com/anchore/grype) | SBOM-based vulnerability scanning |
| [FOSSA](https://fossa.com/) | Commercial compliance platform |
| [ScanCode](https://github.com/nexB/scancode-toolkit) | Code-level license detection |
| [license-checker](https://github.com/davglass/license-checker) | npm |
| [pip-licenses](https://github.com/raimon49/pip-licenses) | Python |
| [cargo-license](https://github.com/onur/cargo-license) | Rust |
| [gitleaks](https://github.com/gitleaks/gitleaks) | Secret scanning |
| [REUSE](https://reuse.software/) | License information standardization |

## Project case studies

| Project | Strategy | Lesson |
|---|---|---|
| **MySQL** | GPL + commercial | The classic dual-licensing model |
| **Qt** | LGPL + commercial | Dual licensing for a library |
| **MongoDB** | SSPL | The reasons for community opposition |
| **Elasticsearch** | Apache → Elastic → AGPL | The cost of repeated relicensing |
| **Redis** | BSD → RSAL/SSPL → AGPL | Responding to cloud free-riding |
| **HashiCorp** | MPL → BUSL | An aggressive commercialization path |
| **GitLab** | MIT (CE) + proprietary (EE) | Open core |
| **Sentry** | BSL → FSL | Lessons from migrating off BSL |
| **Kubernetes** | Apache-2.0 | The adoption-maximizing model |
| **Linux kernel** | GPL-2.0-only | DCO instead of CLA |
| **Kimi K3** | Custom badgeware | Exploration in the model space |

## Reading order

### Engineer (2 hours)
1. [decision-tree.en.md](decision-tree.en.md) (10 min)
2. [architecture-patterns.en.md](architecture-patterns.en.md) (30 min)
3. GNU AGPL FAQ, the Section 13 portion (30 min)
4. [faq.en.md](faq.en.md) (30 min)

### Lawyer (4 hours)
1. Read [../../LICENSE](../agpl-text.md) in full (60 min)
2. [agpl-guide.en.md](agpl-guide.en.md) (60 min)
3. [china-law.en.md](china-law.en.md) (40 min)
4. The four Chinese judgments (60 min)
5. Compatibility notes in the GNU license list (20 min)

### Manager (1 hour)
1. [onboarding.en.md](onboarding.en.md) 5-minute version (5 min)
2. [compliance-playbook.en.md](compliance-playbook.en.md) (30 min)
3. [audit-checklist.en.md](audit-checklist.en.md) pre-launch section (10 min)
4. OpenChain overview (15 min)

### Drafting a custom license (caution advised)
1. [Open Source Definition](https://opensource.org/osd) — whether the result still qualifies as open source
2. [model-licenses.en.md](model-licenses.en.md) — the pitfalls of custom licenses
3. [agpl-vs-others.en.md](agpl-vs-others.en.md) — trade-offs of existing options

**Strong recommendation: no custom license should be drafted.** An existing text is used
instead. The interpretation risk of a custom license far exceeds the flexibility that it
provides.
