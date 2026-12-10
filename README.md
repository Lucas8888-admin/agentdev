# agentdev

> 本仓库的授权、合规与商业使用说明。

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](docs/agpl-text.md)

> 📖 **在线文档**：<https://qa.moespark.dev/> —— 全文搜索、侧边栏导航、深浅色主题。

## 先看这里

不同的人该看不同的文件。按你的身份直接跳：

| 你是谁 | 先读 | 再读 |
|---|---|---|
| 只是想用一下 | [30 秒判断](#30-秒判断) | — |
| 公司工程师，要评估能不能用 | [合规自查清单](#合规自查清单) | [docs/compliance-playbook.md](docs/compliance-playbook.md) |
| 公司法务 / 合规 | [docs/agpl-guide.md](docs/agpl-guide.md) | [docs/licensing-matrix.md](docs/licensing-matrix.md) |
| 想基于它做闭源产品 | [COMMERCIAL.md](COMMERCIAL.md) | [docs/faq.md](docs/faq.md) |
| 想 fork 改造后发布 | [TRADEMARK.md](TRADEMARK.md) | [docs/faq.md](docs/faq.md) |
| 想贡献代码 | [CONTRIBUTING.md](CONTRIBUTING.md) | [CLA.md](CLA.md) |
| 发现安全漏洞 | [SECURITY.md](SECURITY.md) | — |
| 被投诉了，想知道后果 | [docs/enforcement.md](docs/enforcement.md) | — |

## 目录

- [授权](#授权)
- [30 秒判断](#30-秒判断)
- [你可以做什么](#你可以做什么)
- [你必须做什么](#你必须做什么)
- [免费的边界在哪](#免费的边界在哪)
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

AGPL-3.0 是在 GPL-3.0 之上增加了**网络使用条款**（第 13 条）的强著佐权协议。它只解决一个问题：**防止有人把本项目做成闭源的网络服务。**

著作权由 Lucas8888-admin 单独持有。本仓库采用**双许可（dual licensing）**模式：开源路径走 AGPL-3.0，闭源商用另行购买商业授权，见 [COMMERCIAL.md](COMMERCIAL.md)。

**唯一权威文本是英文版 [LICENSE](docs/agpl-text.md)。** 本仓库所有中文说明仅为便于理解的解释，不构成对协议的修改。若中文解释与英文原文冲突，以英文原文为准。

---

## 30 秒判断

```
你打算怎么用？
│
├─ 只读代码、本地跑跑看看
│     → 无任何义务
│
├─ 公司内网部署，不对外
│     → 无任何义务
│
├─ 改了，但也只在内部用
│     → 无任何义务
│
├─ 改了，对外分发二进制 / 镜像 / 安装包
│     → 必须向接收者提供完整对应源代码（第 6 条）
│
├─ 改了，做成 SaaS / API 服务对外提供
│     → 必须向使用者提供完整对应源代码（第 13 条）
│
├─ 集成进闭源产品对外卖
│     → 必须把该产品整体按 AGPL-3.0 开源
│       或者 → 买商业授权
│
└─ 以上任何一条做不到
      → 买商业授权
```

**一句话：不对外就随便，一对外就得开源，不想开源就买。**

---

## 你可以做什么

以下行为**无需任何授权、无需通知、无需付费**：

- 下载、阅读、编译、运行本项目
- 在自己的机器、公司内网、私有云上部署
- 修改源码，改多少都行，改成什么样都行
- 内部二次开发，接入自己的业务流程
- 用于教学、研究、安全审计、技术评估
- 分发源码或编译后的程序（同时履行下方义务）
- **商业使用** —— 只要不闭源，AGPL-3.0 允许你拿它赚钱，不需要给作者分钱
- 把本项目的输出（运行结果、生成的文件）用于任何用途 —— 输出不受 AGPL 约束
- 用本项目做收费的技术服务、咨询、培训、二次开发外包

---

## 你必须做什么

| 你的行为 | 义务 |
|---|---|
| 原样分发源码 | 保留 `LICENSE`、版权声明与修改说明 |
| 分发修改后的源码 | 以上全部 + 修改部分同样以 AGPL-3.0 授权 |
| 分发编译后的二进制 | 向接收者提供**完整对应源代码**（第 6 条） |
| 修改后通过网络向他人提供服务 | 向该服务的使用者提供**完整对应源代码**（第 13 条） |
| 任何形式的分发或提供服务 | 保留「无担保」声明，不得暗示作者背书 |

**「完整对应源代码」**指能生成该二进制的全部源码、构建脚本、安装信息，以及 AGPL 第 1 条定义的「对应源码」。只给一部分、或只丢一个指向上游原版的链接，**不算履行义务**。

**关于「通过网络提供服务」的具体含义**，以及源码该以什么形式提供（下载页、命令行、书面要约），见 [docs/agpl-guide.md](docs/agpl-guide.md) 第 13 条的解读。

---

## 免费的边界在哪

**纯内部使用、不向第三方提供任何形式（分发或网络服务）的访问 —— 无任何开源义务。**

一旦越过这条线，就必须开源。这条线正是 AGPL 与 GPL 的分界：

- **GPL-3.0** 认为「通过网络提供服务」**不算**分发。所以理论上，一家公司可以把 GPL 代码改成闭源 SaaS 对外卖，只要不发布二进制，就完全不违反 GPL。
- **AGPL-3.0** 第 13 条把这条路堵上了：只要用户通过网络与本程序交互，你就必须向这些用户提供源码。

这是本项目选 AGPL 而不是 GPL 的唯一原因。

「内部」的判定有一个容易踩的坑：**外包、合作伙伴、子公司之外的关联方，通常被视为「第三方」。** 如果你给客户开了账号访问你的系统，那已经是「对外提供服务」了。详见 [docs/compliance-playbook.md](docs/compliance-playbook.md)。

---

## 为什么是 AGPL-3.0

因为这个项目的作者不接受「改完闭源做成云服务卖钱，一分钱不回来」这种模式。可选的路只有三条：

1. **完全不开源** —— 最彻底，但没人用、没人审计、没人贡献。
2. **MIT / Apache-2.0** —— 最受欢迎，但等于放弃一切约束，大公司拿走改个名就卖。
3. **AGPL-3.0** —— 保持开源生态的所有好处，同时把「白嫖成闭源服务」这条最赚钱的路堵死。

选 3。代价是：一部分企业出于内部合规政策会直接排除 AGPL 依赖。这类用户如果确实需要，走商业授权。

**这个代价是明确的、被接受的。** 不是没想到，是权衡后的选择。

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

最后一行值得单独说：模型厂商常用的自拟许可证（如 Kimi K3 License）**不是 OSI 认证协议**，GitHub 无法识别，`licenseInfo` 为空，依赖扫描工具会报 unknown。那类文本是为模型权重写的，不适合当代码仓库协议。

更详细的兼容性矩阵（含 20+ 种协议两两组合）见 [docs/licensing-matrix.md](docs/licensing-matrix.md)。

---

## 常见误解

**「我们只是内部用，是不是也要开源？」**
不用。内部使用不构成分发，也不构成网络服务，AGPL 完全不介入。

**「我们做了个 SaaS，但只给公司员工用，算不算？」**
如果是纯员工内部系统，不对外提供服务，通常不算。但如果员工本身属于「第三方」范畴（例如外包、合作伙伴），或者系统对客户开放，就必须开源。

**「我们把 Docker 镜像推到公开仓库，算分发吗？」**
算。镜像里包含编译后的程序，属于分发二进制，必须同时提供对应源码。

**「我们改了名、换了 UI，是不是就不受约束了？」**
不是。AGPL 约束的是代码本身，与名称无关。改名只是不违反商标条款，不改变开源义务。

**「前端调后端 API，后端是 AGPL，前端也要开源吗？」**
**这是 AGPL 里最有争议的一块，没有统一定论。** 保守做法是：把后端视为独立程序，通过标准网络协议通信，前端可以不开源；但只要前后端共享代码、一起构建、或前端直接链接 AGPL 库，就应整体开源。**拿不准就按「要开源」处理，或者买商业授权。**

**「AGPL 代码能放进我们的闭源产品里吗？」**
不能，除非该部分也以 AGPL-3.0 开源，或者购买商业授权。

**「AGPL 有传染性，那我们的整个系统都要开源？」**
传染的是**衍生作品**，不是「同一台服务器上跑的所有东西」。独立的、通过进程边界或网络协议通信的程序，一般不构成衍生作品。但这依赖具体架构，需要个案判断。

**「作者自己违反过 AGPL，是不是就不能告我了？」**
不是。中国法院已明确：开发者自身违反开源协议属于合同义务违反，不影响其独创性作品的著作权。见 `(2021)最高法知民终51号`，详见 [docs/enforcement.md](docs/enforcement.md)。

**「我用了这个项目，它生成的报告/文件归谁？」**
归你。程序输出不受 AGPL 约束，第 2 条明确「运行程序」本身不产生义务。

**「我们只在内部分发，给同事发了个压缩包，算分发吗？」**
同一法人实体内部的传递通常不构成「分发」。跨法人主体（包括给外包公司）就是分发。

**「AGPL 要求我们开源，是不是等于放弃商业机密？」**
不是。你只需公开**基于本项目的部分**，与它无关的代码、数据、算法不必公开。但如果两者深度耦合到无法分割，那就得一起公开 —— 这也是很多人选择商业授权的原因。

**「买商业授权后，还要保留 LICENSE 文件吗？」**
要。授权协议会明确约定，通常仍要求保留原始版权声明。

更多问题见 [docs/faq.md](docs/faq.md)（60+ 条）。

---

## 合规自查清单

在把本项目用于商业场景前，逐项确认：

- [ ] 我们是否**分发**了本项目（二进制、镜像、安装包、源码）？
- [ ] 我们是否**修改**了本项目？
- [ ] 我们是否**通过网络**向第三方提供基于本项目的服务？
- [ ] 若以上任一为「是」：能否向接收者/使用者提供**完整对应源代码**？
- [ ] 我们的构建流程能否**可复现地**生成所分发的二进制？
- [ ] 我们是否保留了原始版权声明与 `LICENSE`？
- [ ] 我们是否在文档中说明了修改内容与日期？
- [ ] 我们的产品名是否与本项目名称冲突？见 [TRADEMARK.md](TRADEMARK.md)
- [ ] 我们引入的第三方依赖是否与 AGPL-3.0 兼容？见 [docs/licensing-matrix.md](docs/licensing-matrix.md)
- [ ] 我们的「内部使用」是否真的内部（不含外包、合作伙伴、客户账号）？
- [ ] 如果以上有任何一项做不到，是否已考虑购买商业授权？

完整的合规操作流程（含各角色分工、交付物清单、审计留痕）见 [docs/compliance-playbook.md](docs/compliance-playbook.md)。

---

## 完整文档索引

共 **100+ 篇**，约 **890 KB**。按用途分组。

### 入门

| 文件 | 内容 | 适合谁 |
|---|---|---|
| [README.md](README.md) | 本文件：总览与 30 秒判断 | 所有人 |
| [docs/onboarding.md](docs/onboarding.md) | 新人上手：5 / 15 / 30 分钟三条路径 | 第一次接触 |
| [docs/decision-tree.md](docs/decision-tree.md) | 一页纸决策树 | 所有人 |
| [docs/quick-reference.md](docs/quick-reference.md) | 18 张速查卡，可打印 | 所有人 |
| [docs/checklist-index.md](docs/checklist-index.md) | 10 类清单汇总 | 所有人 |
| [docs/glossary.md](docs/glossary.md) · [docs/glossary-extended.md](docs/glossary-extended.md) | 术语表（基础 + 扩展） | 所有人 |

### 授权与法律

| 文件 | 内容 | 适合谁 |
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

| 文件 | 内容 | 适合谁 |
|---|---|---|
| [docs/architecture-patterns.md](docs/architecture-patterns.md) | 12 种架构模式的合规判定 | 架构师、工程师 |
| [docs/industry-cases.md](docs/industry-cases.md) | 8 个行业 20+ 场景 | 所有人 |
| [docs/scenarios.md](docs/scenarios.md) | **60 个情景演练**：处境 → 结论 → 依据 → 下一步 | 所有人 |
| [docs/dependency-policy.md](docs/dependency-policy.md) | 依赖准入标准与评审流程 | 研发、法务 |

### 落地执行

| 文件 | 内容 | 适合谁 |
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

| 文件 | 内容 | 适合谁 |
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

| 文件 | 内容 | 适合谁 |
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

AGPL-3.0 的开源义务不适合所有场景（例如必须闭源交付、或不能向客户披露源码）。这类情况可以购买**商业授权**，获得不受 AGPL 约束的使用权。

联系方式：在本仓库 [Issues](https://github.com/Lucas8888-admin/agentdev/issues) 发起，标题以 `[商业授权]` 开头，或直接联系仓库所有者 [@Lucas8888-admin](https://github.com/Lucas8888-admin)。

本项目采用**双许可（dual licensing）**模式。这要求版权集中：所有外部贡献必须先签署 [CLA.md](CLA.md)，否则无法向商业客户提供统一授权。

判断是否需要、授权类型、申请流程见 [COMMERCIAL.md](COMMERCIAL.md)。

---

## 商标与名称

**代码的授权不包含名称与标识。** 你可以 fork 和修改代码，但不得继续使用 `agentdev` 作为你的分发版或服务的名称。详见 [TRADEMARK.md](TRADEMARK.md)。

---

## 安全

漏洞请勿公开披露，按 [SECURITY.md](SECURITY.md) 私下报告。

**报告渠道**：GitHub Security Advisory（首选）或 SECURITY.md 里的邮箱。我们承诺 3 个工作日内人工确认。

**研究者的安全港**：只测试自己的实例与数据、不做拒绝服务与社会工程、在公开前给我们协调窗口 —— 符合这些条件的行为，我们不会追究。完整边界见 [docs/security-research-boundaries.md](docs/security-research-boundaries.md)。

**凭据泄漏**：如果你在本仓库任何位置发现了密钥、令牌、口令，请立即按 [docs/secret-leak-response.md](docs/secret-leak-response.md) 的流程通知我们，不要开公开 issue。

**供应链**：每个发布附 SBOM；依赖策略见 [docs/supply-chain-security.md](docs/supply-chain-security.md)。

**隐私**：本项目文档站不采集访问者个人信息、不使用第三方分析、不加载外部字体。自托管部署的数据处理责任在部署方，见 [docs/privacy-by-design-agpl.md](docs/privacy-by-design-agpl.md)。

---

## 贡献

提交 Pull Request 前请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 并签署 [CLA.md](CLA.md)。**未签署 CLA 的 PR 不予合并。**

---

## 版本策略

- 协议变更遵循语义化版本：主版本号变更表示**不兼容的协议或授权变更**。
- 历史版本的授权不可撤销：你按旧版本获得的授权，不会因新版本发布而失效。
- 已发布版本的 `LICENSE` 变更不影响该版本此前的授权状态，见 [CHANGELOG.md](CHANGELOG.md) 中的记录。
- 本项目历史上曾使用 MIT、GPL-3.0，当前为 AGPL-3.0。**旧提交中的旧许可证对该提交仍然有效** —— 任何人在 git 历史里 checkout 到那个提交，仍可按当时的许可证使用。

---

## 版权

Copyright (C) 2026 Lucas8888-admin

本程序是自由软件：你可以依据自由软件基金会发布的 GNU Affero 通用公共许可证（第 3 版或你选择的任何更新版本）条款重新分发和/或修改它。

本程序基于「有用」的目的分发，但**不附带任何担保**，甚至不包含适销性或特定用途适用性的默示担保。详见 [LICENSE](docs/agpl-text.md)。
