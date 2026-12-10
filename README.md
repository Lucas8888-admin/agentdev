# agentdev

> 本仓库的授权、合规与商业使用说明。

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](docs/agpl-text.md)

> **在线文档**：<https://qa.moespark.dev/>（全文搜索、侧边栏导航、深浅色主题）。

## 先看这里

不同读者所需查阅的文件不同，可按读者身份直接跳转：

| 读者身份 | 先读 | 再读 |
|---|---|---|
| 仅作一般使用 | [30 秒判断](#30-秒判断) | — |
| 企业工程师：评估可用性 | [合规自查清单](#合规自查清单) | [docs/compliance-playbook.md](docs/compliance-playbook.md) |
| 企业法务 / 合规 | [docs/agpl-guide.md](docs/agpl-guide.md) | [docs/licensing-matrix.md](docs/licensing-matrix.md) |
| 拟基于本项目开发闭源产品 | [COMMERCIAL.md](COMMERCIAL.md) | [docs/faq.md](docs/faq.md) |
| 拟 fork 改造后发布 | [TRADEMARK.md](TRADEMARK.md) | [docs/faq.md](docs/faq.md) |
| 拟贡献代码 | [CONTRIBUTING.md](CONTRIBUTING.md) | [CLA.md](CLA.md) |
| 发现安全漏洞 | [SECURITY.md](SECURITY.md) | — |
| 已收到投诉，需了解后果 | [docs/enforcement.md](docs/enforcement.md) | — |

## 目录

- [授权](#授权)
- [30 秒判断](#30-秒判断)
- [允许的行为](#允许的行为)
- [须履行的义务](#须履行的义务)
- [免费使用的边界](#免费使用的边界)
- [为什么是-agpl-30](#为什么是-agpl-30)
- [与其他协议的对比](#与其他协议的对比)
- [常见误解](#常见误解)
- [合规自查清单](#合规自查清单)
- [完整文档索引](#完整文档索引)
- [商业授权](#商业授权)
- [商标与名称](#商标与名称)
- [安全](#安全)
- [贡献](#贡献)
- [版本策略](#版本策略)
- [版权](#版权)

---

## 授权

本项目以 **GNU Affero General Public License v3.0（AGPL-3.0）** 授权，全文见 [LICENSE](docs/agpl-text.md)。

AGPL-3.0 系在 GPL-3.0 基础上增加**网络使用条款**（第 13 条）的强著佐权协议，其作用集中于一点：**防止将本项目改造为闭源的网络服务。**

著作权由 Lucas8888-admin 单独持有。本仓库采用**双许可（dual licensing）**模式：开源路径走 AGPL-3.0，闭源商用另行取得商业授权，见 [COMMERCIAL.md](COMMERCIAL.md)。

**唯一权威文本为英文版 [LICENSE](docs/agpl-text.md)。** 本仓库所有中文说明仅为便于理解的解释，不构成对协议的修改。中文解释与英文原文冲突的，以英文原文为准。

---

## 30 秒判断

```
使用方式的判定
│
├─ 仅阅读代码、本地试运行
│     → 无任何义务
│
├─ 企业内网部署，不对外
│     → 无任何义务
│
├─ 修改后仅在内部使用
│     → 无任何义务
│
├─ 修改后对外分发二进制 / 镜像 / 安装包
│     → 须向接收方提供完整对应源代码（第 6 条）
│
├─ 修改后做成 SaaS / API 服务对外提供
│     → 须向使用者提供完整对应源代码（第 13 条）
│
├─ 集成进闭源产品对外销售
│     → 须将该产品整体按 AGPL-3.0 开源
│       或者 → 取得商业授权
│
└─ 以上任何一项无法履行
      → 取得商业授权
```

**结论：仅在内部使用不产生义务；一旦对外提供，即触发开源义务；不接受开源义务的，须取得商业授权。**

---

## 允许的行为

下列行为**无需授权、无需通知、无需支付费用**：

- 下载、阅读、编译、运行本项目
- 在自有设备、企业内网或私有云上部署
- 修改源码，修改范围与程度不受限制
- 内部二次开发，接入自有业务流程
- 用于教学、研究、安全审计、技术评估
- 分发源码或编译后的程序（同时履行下方义务）
- **商业使用**：在不闭源的前提下，AGPL-3.0 允许据此营利，无需向作者支付费用
- 将本项目的输出（运行结果、生成的文件）用于任何用途：输出不受 AGPL 约束
- 以本项目提供收费的技术服务、咨询、培训或二次开发外包

---

## 须履行的义务

| 行为 | 义务 |
|---|---|
| 原样分发源码 | 保留 `LICENSE`、版权声明与修改说明 |
| 分发修改后的源码 | 以上全部，且修改部分同样以 AGPL-3.0 授权 |
| 分发编译后的二进制 | 向接收方提供**完整对应源代码**（第 6 条） |
| 修改后通过网络向他人提供服务 | 向该服务的使用者提供**完整对应源代码**（第 13 条） |
| 任何形式的分发或提供服务 | 保留「无担保」声明，不得暗示作者背书 |

**「完整对应源代码」**指生成该二进制所需的全部源码、构建脚本与安装信息，以及 AGPL 第 1 条定义的「对应源码」。仅提供其中一部分，或仅提供指向上游原版的链接，**不构成义务的履行**。

**「通过网络提供服务」的具体含义**，以及源码的提供形式（下载页、命令行、书面要约），见 [docs/agpl-guide.md](docs/agpl-guide.md) 第 13 条的解读。

---

## 免费使用的边界

**纯内部使用，且不向第三方提供任何形式（分发或网络服务）访问的，不产生开源义务。**

一旦超出该边界，即须开源。该边界正是 AGPL 与 GPL 的分界：

- **GPL-3.0** 认为「通过网络提供服务」**不构成**分发。因此在理论上，企业可将 GPL 代码改造为闭源 SaaS 对外提供，只要不发布二进制，即不违反 GPL。
- **AGPL-3.0** 第 13 条封闭了该路径：只要用户通过网络与本程序交互，提供方即须向该等用户提供源码。

此为本项目选择 AGPL 而非 GPL 的唯一原因。

「内部」的判定存在一项易被忽略的边界：**外包方、合作伙伴及子公司之外的关联方，通常被视为「第三方」。** 已为客户开设系统访问账号的，即构成「对外提供服务」。详见 [docs/compliance-playbook.md](docs/compliance-playbook.md)。

---

## 为什么是 AGPL-3.0

本项目作者不接受「修改后闭源并以云服务销售、不向项目回馈任何收益」的模式。可选路径仅有三种：

1. **完全不开源**：最为彻底，但无人使用、无人审计、无人贡献。
2. **MIT / Apache-2.0**：采用最广，但等同于放弃全部约束，大型企业可径行改名销售。
3. **AGPL-3.0**：保留开源生态的全部优势，同时封闭「无偿使用后转为闭源服务」这一获利路径。

本项目选择第 3 种。其代价为：部分企业出于内部合规政策将直接排除 AGPL 依赖。该类主体确有需要的，应取得商业授权。

**该代价是明确的，并已被接受。** 此系权衡后的选择，而非未予考虑。

---

## 与其他协议的对比

| 协议 | 允许商业使用 | 分发时必须开源 | **SaaS 场景必须开源** | 衍生作品必须同协议 | GitHub 识别 |
|---|---|---|---|---|---|
| MIT | ✅ | ❌ | ❌ | ❌ | ✅ |
| Apache-2.0 | ✅ | ❌ | ❌ | ❌ | ✅ |
| MPL-2.0 | ✅ | 仅修改的文件 | ❌ | 仅修改的文件 | ✅ |
| LGPL-3.0 | ✅ | 仅库本身 | ❌ | 仅库本身 | ✅ |
| GPL-3.0 | ✅ | ✅ | ❌ | ✅ | ✅ |
| **AGPL-3.0** | ✅ | ✅ | **✅** | ✅ | ✅ |
| BSL 1.1 | ⚠️ 有额外限制 | 视配置 | 视配置 | ❌ | ✅ |
| PolyForm Noncommercial | ❌ 禁止 | — | — | — | ✅ |
| Kimi K3 License 等自拟协议 | ✅ | ❌ | ❌ | ❌ | ❌ 识别不出 |

最后一行须单独说明：模型厂商常用的自拟许可证（如 Kimi K3 License）**并非 OSI 认证协议**，GitHub 无法识别，`licenseInfo` 为空，依赖扫描工具将报告 unknown。此类文本系为模型权重拟定，不适用于代码仓库。

更详细的兼容性矩阵（含 20+ 种协议两两组合）见 [docs/licensing-matrix.md](docs/licensing-matrix.md)。

---

## 常见误解

**「仅内部使用是否亦须开源？」**
不需要。内部使用不构成分发，亦不构成网络服务，AGPL 不予介入。

**「SaaS 仅面向本企业员工，是否构成对外提供服务？」**
若为纯员工内部系统且不对外提供服务，通常不构成。但员工本身属于「第三方」范畴（例如外包、合作伙伴）的，或系统对客户开放的，即须开源。

**「将 Docker 镜像推送至公开仓库是否构成分发？」**
构成。镜像包含编译后的程序，属于分发二进制，须同时提供对应源码。

**「更名并更换 UI 后是否即不受约束？」**
否。AGPL 约束的对象是代码本身，与名称无关。更名仅不违反商标条款，不改变开源义务。

**「前端调用 AGPL 后端 API 时，前端是否亦须开源？」**
**此为 AGPL 适用中最具争议的问题，尚无统一定论。** 保守做法为：将后端视为独立程序、通过标准网络协议通信的，前端可以不开源；但前后端共享代码、一并构建，或前端直接链接 AGPL 库的，应整体开源。**无法确定的，按「须开源」处理，或取得商业授权。**

**「AGPL 代码能否用于闭源产品？」**
不能，除该部分亦以 AGPL-3.0 开源，或取得商业授权外。

**「AGPL 的传染性是否及于整个系统？」**
受约束的是**衍生作品**，而非「同一台服务器上运行的全部组件」。独立的、通过进程边界或网络协议通信的程序，一般不构成衍生作品。但此取决于具体架构，须个案判断。

**「作者自身曾违反 AGPL，是否影响其主张权利？」**
否。中国法院已明确：开发者自身违反开源协议属合同义务违反，不影响其独创性作品的著作权。见 `(2021)最高法知民终51号`，详见 [docs/enforcement.md](docs/enforcement.md)。

**「使用本项目所生成报告与文件的归属？」**
归使用者。程序输出不受 AGPL 约束，第 2 条明确「运行程序」本身不产生义务。

**「同一法人实体内部发送压缩包是否构成分发？」**
同一法人实体内部的传递通常不构成「分发」。跨法人主体（包括向外包公司提供）的，构成分发。

**「履行 AGPL 开源义务是否等同于放弃商业秘密？」**
否。仅须公开**基于本项目的部分**，与之无关的代码、数据、算法不必公开。但两者深度耦合至无法分割的，须一并公开，此亦为多数主体选择商业授权的原因之一。

**「取得商业授权后是否仍须保留 LICENSE 文件？」**
须保留。授权协议将明确约定，通常仍要求保留原始版权声明。

更多问题见 [docs/faq.md](docs/faq.md)（60+ 条）。

---

## 合规自查清单

将本项目用于商业场景前，应逐项确认：

- [ ] 是否已**分发**本项目（二进制、镜像、安装包、源码）？
- [ ] 是否已**修改**本项目？
- [ ] 是否**通过网络**向第三方提供基于本项目的服务？
- [ ] 以上任一为「是」的，能否向接收方/使用者提供**完整对应源代码**？
- [ ] 构建流程能否**可复现地**生成所分发的二进制？
- [ ] 是否保留原始版权声明与 `LICENSE`？
- [ ] 是否在文档中说明修改内容与日期？
- [ ] 产品名是否与本项目名称冲突？见 [TRADEMARK.md](TRADEMARK.md)
- [ ] 引入的第三方依赖是否与 AGPL-3.0 兼容？见 [docs/licensing-matrix.md](docs/licensing-matrix.md)
- [ ] 「内部使用」是否确属内部（不含外包方、合作伙伴、客户账号）？
- [ ] 以上任何一项无法满足的，是否已考虑取得商业授权？

完整的合规操作流程（含各角色分工、交付物清单、审计留痕）见 [docs/compliance-playbook.md](docs/compliance-playbook.md)。

---

## 完整文档索引

共 **100+ 篇**，约 **890 KB**。按用途分组。

### 入门

| 文件 | 内容 | 适用读者 |
|---|---|---|
| [README.md](./) | 本文件：总览与 30 秒判断 | 所有人 |
| [docs/onboarding.md](docs/onboarding.md) | 新人上手：5 / 15 / 30 分钟三条路径 | 第一次接触 |
| [docs/decision-tree.md](docs/decision-tree.md) | 一页纸决策树 | 所有人 |
| [docs/quick-reference.md](docs/quick-reference.md) | 18 张速查卡，可打印 | 所有人 |
| [docs/checklist-index.md](docs/checklist-index.md) | 10 类清单汇总 | 所有人 |
| [docs/glossary.md](docs/glossary.md) · [docs/glossary-extended.md](docs/glossary-extended.md) | 术语表（基础 + 扩展） | 所有人 |

### 授权与法律

| 文件 | 内容 | 适用读者 |
|---|---|---|
| [LICENSE](docs/agpl-text.md) | AGPL-3.0 官方英文全文，**唯一权威文本** | 所有人 |
| [docs/LICENSE.zh-CN.md](docs/LICENSE.zh-CN.md) | 中文参考译文（**不具法律效力**） | 中文读者 |
| [docs/agpl-guide.md](docs/agpl-guide.md) | 第 0–17 条逐条解读 | 法务、架构师 |
| [docs/agpl-annotated.md](docs/agpl-annotated.md) | **逐段注解**：原文摘录 + 直译 + 解读 + 误读 | 法务、争议应对 |
| [docs/agpl-vs-others.md](docs/agpl-vs-others.md) | 与 GPL / MIT / BSL / SSPL / Elastic / PolyForm 深度对比 | 决策者 |
| [docs/licensing-matrix.md](docs/licensing-matrix.md) | 20+ 种许可证兼容性矩阵 | 法务、依赖管理 |
| [docs/enforcement.md](docs/enforcement.md) | 违约后果、维权路径、发现机制 | 法务 |
| [docs/china-law.md](docs/china-law.md) | 中国法框架、举证要点、七个误区 | 中国法务 |
| [docs/case-law.md](docs/case-law.md) | **12 个判例汇编**（中国 6 + 境外 6），含检索方法 | 法务 |
| [docs/history-of-copyleft.md](docs/history-of-copyleft.md) | 从打印机到云：著佐权的历史 | 所有人 |
| [docs/fsf-faq-summary.md](docs/fsf-faq-summary.md) | FSF 官方 FAQ 中文整理 | 所有人 |
| [docs/model-licenses.md](docs/model-licenses.md) | 模型许可证对比（Kimi K3 / Llama / Qwen…） | 用模型的人 |
| [docs/faq.md](docs/faq.md) · [docs/faq-extended.md](docs/faq-extended.md) | 150 条常见问题 | 所有人 |

### 技术判断

| 文件 | 内容 | 适用读者 |
|---|---|---|
| [docs/architecture-patterns.md](docs/architecture-patterns.md) | 12 种架构模式的合规判定 | 架构师、工程师 |
| [docs/industry-cases.md](docs/industry-cases.md) | 8 个行业 20+ 场景 | 所有人 |
| [docs/scenarios.md](docs/scenarios.md) | **60 个情景演练**：处境 → 结论 → 依据 → 下一步 | 所有人 |
| [docs/dependency-policy.md](docs/dependency-policy.md) | 依赖准入标准与评审流程 | 研发、法务 |

### 落地执行

| 文件 | 内容 | 适用读者 |
|---|---|---|
| [docs/implementation-roadmap.md](docs/implementation-roadmap.md) | 90 天落地路线图，分四阶段 | 管理者、合规 |
| [docs/compliance-playbook.md](docs/compliance-playbook.md) | 角色分工、判定流程、交付物模板 | 合规、架构 |
| [docs/release-process.md](docs/release-process.md) | 发布流水线中的合规门禁 | 研发、运维 |
| [docs/sbom-guide.md](docs/sbom-guide.md) · [docs/sbom-policy.md](docs/sbom-policy.md) | SBOM 生成实操 + 内部政策 | 研发、安全 |
| [docs/audit-checklist.md](docs/audit-checklist.md) | 审计清单（尽调 / 年审 / 上线） | 审计、法务 |
| [docs/metrics.md](docs/metrics.md) | 22 项合规度量指标与看板设计 | 合规负责人 |
| [docs/training-outline.md](docs/training-outline.md) | 6 类角色的培训大纲 + 考核题库 | HR、合规 |
| [docs/templates/](docs/templates/) | **19 份可直接套用的模板** | 所有人 |

### 安全与隐私

| 文件 | 内容 | 适用读者 |
|---|---|---|
| [docs/security-privacy-overview.md](docs/security-privacy-overview.md) | 专题入口：三条主线、角色责任分工、文档地图 | 所有人 |
| [docs/agpl-source-and-secrecy.md](docs/agpl-source-and-secrecy.md) | 源码义务的边界：必须给什么、绝不能给什么 | 架构、法务 |
| [docs/audit-vs-privacy.md](docs/audit-vs-privacy.md) | 审计权与数据保护的冲突与三种解法 | 法务、采购 |
| [docs/source-release-hardening.md](docs/source-release-hardening.md) | 公开源码前的脱敏、历史清洗、发布门禁 | 研发、安全 |
| [docs/secret-leak-response.md](docs/secret-leak-response.md) | 凭据泄漏的分钟级处置：先吊销后排查 | 运维、安全 |
| [docs/vulnerability-disclosure.md](docs/vulnerability-disclosure.md) | 漏洞接收渠道、时效承诺、安全港措辞 | 维护者、安全 |
| [docs/cve-response-playbook.md](docs/cve-response-playbook.md) | 从确认 CVE 到通知下游的完整剧本 | 维护者、安全 |
| [docs/supply-chain-security.md](docs/supply-chain-security.md) | 依赖混淆、账号接管、构建投毒与 SLSA | 研发、安全 |
| [docs/sbom-operations.md](docs/sbom-operations.md) | SBOM 的生产、签名、消费与 VEX | 安全、合规 |
| [docs/security-research-boundaries.md](docs/security-research-boundaries.md) | 逆向、漏洞公开、规避技术措施的法律边界 | 安全、法务 |
| [docs/privacy-by-design-agpl.md](docs/privacy-by-design-agpl.md) | 七项隐私原则落到自托管与 SaaS | 架构、产品 |
| [docs/gdpr-agpl-intersection.md](docs/gdpr-agpl-intersection.md) | GDPR 与 AGPL 的角色划分与五个误解 | 法务、出海 |
| [docs/pipl-china-privacy.md](docs/pipl-china-privacy.md) | 三法框架、出境三条路径、双重义务排序 | 法务、合规 |
| [docs/dpa-clause-guide.md](docs/dpa-clause-guide.md) | DPA 12 个核心条款逐条解读 | 法务、商务 |
| [docs/saas-threat-model.md](docs/saas-threat-model.md) | 托管 AGPL 服务的信任边界与 STRIDE | 安全、架构 |
| [docs/incident-notification.md](docs/incident-notification.md) | 通知判定树、辖区时限、内容最小集 | 安全、法务 |
| [docs/security-compliance.md](docs/security-compliance.md) | 安全与合规的五个交叉点 | 安全、法务 |
| [docs/security-privacy-checklist.md](docs/security-privacy-checklist.md) | 按阶段的上线清单，59 条必须/建议项 | 所有人 |

### 组织与外部

| 文件 | 内容 | 适用读者 |
|---|---|---|
| [docs/vendor-management.md](docs/vendor-management.md) | 供应商与外包：6 类合同条款、验收、台账 | 采购、法务 |
| [docs/merger-due-diligence.md](docs/merger-due-diligence.md) | 并购尽调清单、20 问、估值影响 | 投资、法务 |

### 商业与品牌

| 文件 | 内容 |
|---|---|
| [COMMERCIAL.md](COMMERCIAL.md) | 商业授权：何时需要、类型、申请流程 |
| [docs/sales-playbook.md](docs/sales-playbook.md) | 销售话术、异议处理、报价思路 |
| [TRADEMARK.md](TRADEMARK.md) | 商标与名称使用政策、fork 命名指引 |

### 参与项目

| 文件 | 内容 |
|---|---|
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献流程、提交规范、评审标准 |
| [docs/contributor-handbook.md](docs/contributor-handbook.md) | 贡献者手册：怎么写好 PR / Issue |
| [docs/maintainer-guide.md](docs/maintainer-guide.md) | 维护者手册：贡献管理、争议、困境 |
| [CLA.md](CLA.md) | 贡献者许可协议（13 条，含企业流程） |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 行为准则 |
| [SECURITY.md](SECURITY.md) | 漏洞披露流程与响应时限 |
| [CHANGELOG.md](CHANGELOG.md) | 变更记录 |

### 迁移与参考

| 文件 | 内容 |
|---|---|
| [docs/migration-guide.md](docs/migration-guide.md) | 许可证迁移的完整步骤与常见错误 |
| [docs/reading-list.md](docs/reading-list.md) | 延伸阅读：官方文本、工具、项目案例 |

### English

完整英文文档集（含模板）：

| 文件 | 内容 |
|---|---|
| [docs/en/README.en.md](docs/en/README.en.md) | Overview |
| [docs/en/onboarding.en.md](docs/en/onboarding.en.md) | Getting started |
| [docs/en/decision-tree.en.md](docs/en/decision-tree.en.md) | Decision tree |
| [docs/en/checklist-index.en.md](docs/en/checklist-index.en.md) | Checklist index |
| [docs/en/agpl-guide.en.md](docs/en/agpl-guide.en.md) | Section-by-section guide |
| [docs/en/agpl-vs-others.en.md](docs/en/agpl-vs-others.en.md) | License comparison |
| [docs/en/licensing-matrix.en.md](docs/en/licensing-matrix.en.md) | Compatibility matrix |
| [docs/en/enforcement.en.md](docs/en/enforcement.en.md) | Breach and enforcement |
| [docs/en/china-law.en.md](docs/en/china-law.en.md) | Chinese legal framework |
| [docs/en/case-law.en.md](docs/en/case-law.en.md) | Case law |
| [docs/en/history-of-copyleft.en.md](docs/en/history-of-copyleft.en.md) | History |
| [docs/en/model-licenses.en.md](docs/en/model-licenses.en.md) | Model licenses |
| [docs/en/faq.en.md](docs/en/faq.en.md) · [docs/en/faq-extended.en.md](docs/en/faq-extended.en.md) | FAQ |
| [docs/en/scenarios.en.md](docs/en/scenarios.en.md) | Scenarios |
| [docs/en/architecture-patterns.en.md](docs/en/architecture-patterns.en.md) | Architecture patterns |
| [docs/en/industry-cases.en.md](docs/en/industry-cases.en.md) | Industry scenarios |
| [docs/en/dependency-policy.en.md](docs/en/dependency-policy.en.md) | Dependency policy |
| [docs/en/implementation-roadmap.en.md](docs/en/implementation-roadmap.en.md) | Roadmap |
| [docs/en/compliance-playbook.en.md](docs/en/compliance-playbook.en.md) | Compliance playbook |
| [docs/en/release-process.en.md](docs/en/release-process.en.md) | Release process |
| [docs/en/sbom-guide.en.md](docs/en/sbom-guide.en.md) · [docs/en/sbom-policy.en.md](docs/en/sbom-policy.en.md) | SBOM |
| [docs/en/audit-checklist.en.md](docs/en/audit-checklist.en.md) | Audit checklist |
| [docs/en/metrics.en.md](docs/en/metrics.en.md) | Metrics |
| [docs/en/security-compliance.en.md](docs/en/security-compliance.en.md) | Security intersections |
| [docs/en/training-outline.en.md](docs/en/training-outline.en.md) | Training outline |
| [docs/en/vendor-management.en.md](docs/en/vendor-management.en.md) | Vendor management |
| [docs/en/merger-due-diligence.en.md](docs/en/merger-due-diligence.en.md) | M&A diligence |
| [docs/en/sales-playbook.en.md](docs/en/sales-playbook.en.md) | Sales playbook |
| [docs/en/contributor-handbook.en.md](docs/en/contributor-handbook.en.md) | Contributor handbook |
| [docs/en/maintainer-guide.en.md](docs/en/maintainer-guide.en.md) | Maintainer guide |
| [docs/en/migration-guide.en.md](docs/en/migration-guide.en.md) | Migration guide |
| [docs/en/reading-list.en.md](docs/en/reading-list.en.md) | Further reading |
| [docs/en/glossary.en.md](docs/en/glossary.en.md) · [docs/en/glossary-extended.en.md](docs/en/glossary-extended.en.md) | Glossary |
| [docs/en/templates/](docs/en/templates/) | Templates |

## 商业授权

AGPL-3.0 的开源义务并非适用于全部场景（例如必须闭源交付，或不能向客户披露源码）。此类情形可取得**商业授权**，从而获得不受 AGPL 约束的使用权。

联系方式：在本仓库 [Issues](https://github.com/Lucas8888-admin/agentdev/issues) 发起，标题以 `[商业授权]` 开头，或直接联系仓库所有者 [@Lucas8888-admin](https://github.com/Lucas8888-admin)。

本项目采用**双许可（dual licensing）**模式。该模式要求版权集中：所有外部贡献须先签署 [CLA.md](CLA.md)，否则无法向商业客户提供统一授权。

是否需要授权、授权类型与申请流程见 [COMMERCIAL.md](COMMERCIAL.md)。

---

## 商标与名称

**代码的授权不包含名称与标识。** 可 fork 并修改代码，但不得继续使用 `agentdev` 作为分发版或服务的名称。详见 [TRADEMARK.md](TRADEMARK.md)。

---

## 安全

漏洞不得公开披露，应按 [SECURITY.md](SECURITY.md) 私下报告。

**报告渠道**：GitHub Security Advisory（首选）或 SECURITY.md 所列邮箱。本项目承诺于 3 个工作日内人工确认。

**研究者的安全港**：仅测试自有实例与数据、不实施拒绝服务与社会工程攻击、在公开前预留协调窗口。符合上述条件的行为不予追究。完整边界见 [docs/security-research-boundaries.md](docs/security-research-boundaries.md)。

**凭据泄漏**：在本仓库任何位置发现密钥、令牌或口令的，应立即按 [docs/secret-leak-response.md](docs/secret-leak-response.md) 的流程通知本项目，不得提交公开 issue。

**供应链**：每个发布附 SBOM；依赖策略见 [docs/supply-chain-security.md](docs/supply-chain-security.md)。

**隐私**：本项目文档站不采集访问者个人信息、不使用第三方分析、不加载外部字体。自托管部署的数据处理责任在部署方，见 [docs/privacy-by-design-agpl.md](docs/privacy-by-design-agpl.md)。

---

## 贡献

提交 Pull Request 前应先阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 并签署 [CLA.md](CLA.md)。**未签署 CLA 的 PR 不予合并。**

---

## 版本策略

- 协议变更遵循语义化版本：主版本号变更表示**不兼容的协议或授权变更**。
- 历史版本的授权不可撤销：依旧版本取得的授权，不因新版本发布而失效。
- 已发布版本的 `LICENSE` 变更不影响该版本此前的授权状态，见 [CHANGELOG.md](CHANGELOG.md) 中的记录。
- 本项目历史上曾使用 MIT、GPL-3.0，当前为 AGPL-3.0。**旧提交中的旧许可证对该提交仍然有效**：任何主体在 git 历史中 checkout 至该提交，仍可按当时的许可证使用。

---

## 版权

Copyright (C) 2026 Lucas8888-admin

本程序是自由软件：可依据自由软件基金会发布的 GNU Affero 通用公共许可证（第 3 版或任一更新版本）的条款重新分发和/或修改本程序。

本程序基于「有用」的目的分发，但**不附带任何担保**，甚至不包含适销性或特定用途适用性的默示担保。详见 [LICENSE](docs/agpl-text.md)。
