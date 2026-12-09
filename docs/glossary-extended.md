# 术语表（扩展）

> 接续 [glossary.md](glossary.md)。本文件覆盖更细的概念、中国法术语、以及易混淆的对照。

## 目录

- [一、许可证机制类](#一许可证机制类)
- [二、主体与角色类](#二主体与角色类)
- [三、行为类](#三行为类)
- [四、作品与边界类](#四作品与边界类)
- [五、合规流程类](#五合规流程类)
- [六、中国法术语](#六中国法术语)
- [七、易混淆对照](#七易混淆对照)
- [八、缩写速查](#八缩写速查)

---

## 一、许可证机制类

**Additional Permissions（附加许可）**
第 7 条：通过对本许可证的一项或多项条件作出例外来补充的条款。只能放宽，不能收紧。适用于整个程序时视为许可证的一部分。

**Additional Terms（附加条款）**
第 7 条列举的六类可附加条款（免责、署名、反虚假陈述、限制使用作者姓名、拒绝授予商标权、要求赔偿）。只能加义务，不能减权利。

**Copyleft（著佐权）**
要求衍生作品继续以同样自由条款授权的机制。中文常译「传染性」，但那是比喻。强弱之分见 Strong / Weak Copyleft。

**Dual Licensing（双许可）**
同一份代码同时以两种许可证提供，通常是开源协议 + 商业授权。使用者任选其一。

**Effective License（生效许可证）**
一个项目实际适用的许可证。含多份不同许可证代码时，整体取最严格的。

**Further Restriction（进一步限制）**
第 10 条：除第 7 条六类之外的限制性条款。收到带有此类条款的程序时，你可以移除它。

**License Compatibility（许可证兼容性）**
两个许可证能否用于同一作品。**不具对称性**。

**License Proliferation（许可证泛滥）**
OSI 认证协议超过 100 种，导致兼容性问题。SPDX 标准就是为了管理这种泛滥。

**Permissive License（宽松许可证）**
不要求衍生作品同协议授权的许可证。MIT、BSD、Apache-2.0。

**Source-available（源码可得）**
源码公开但带有使用限制，不符合开源定义。例如 BSL、SSPL、Elastic License、PolyForm Noncommercial。

**Strong Copyleft（强著佐权）**
要求整个衍生作品同协议授权。GPL、AGPL。

**Sublicense（再许可）**
把你获得的授权再授予下游。AGPL 不允许，但第 10 条让下游自动从原始许可人处获得授权。

**Weak Copyleft（弱著佐权）**
只对部分范围施加同协议要求。LGPL（库本身）、MPL（文件级）。

---

## 二、主体与角色类

**Contributor（贡献者）**
向项目提交成果的人。第 11 条下，贡献者授予专利许可。

**Contributor Version（贡献者版本）**
第 11 条：贡献者授权使用本程序、或本程序已被其贡献并入的那个作品版本。

**Copyright Holder（著作权人）**
享有著作权的自然人或法人。只有著作权人（或有全部授权者）才能变更许可证或提供商业授权。

**Licensee（被许可人）**
获得许可的人。AGPL 中称为「你」，可以是个人或组织。

**Maintainer（维护者）**
负责合并贡献、发布版本、处理争议的人。通常也是著作权人或其代表。

**Recipient（接收者）**
收到作品副本的人。第 10 条下自动获得许可。

**Relicensor（重新授权者）**
有权以不同条款授权同一作品的人。通常是著作权人。

**Upstream / Downstream（上游 / 下游）**
上游 = 你获取代码的来源；下游 = 从你处获取代码的人。义务方向通常是向下游。

---

## 三、行为类

**Convey（传递）★**
第 0 条：使他人能够制作或接收副本的传播。**主要义务由它触发**。

**Distribute（分发）**
日常用语，通常与 convey 同义，但 AGPL 用的是 convey，含义更精确。

**Install（安装）**
第 1 条「对应源码」要求包含安装所需内容。安装不是分发，但安装能力是义务的一部分。

**Make Available to the Public（向公众提供）**
属于 propagate 的一种。不一定构成 convey（例如仅网络交互）。

**Modify（修改）**
第 0 条：以需要著作权许可的方式复制或改编全部或部分，精确复制除外。

**Propagate（传播）★**
第 0 条：任何在著作权法下需要许可的行为，**但运行程序与私下修改除外**。范围大于 convey。

**Run（运行）**
第 2.2 条明确：无限制地运行未修改的本程序，不需要额外许可。

**Tivoization（蒂沃化）**
把开源软件装进锁定 bootloader 的设备，用户拿到源码也无法安装修改版。第 6 条的安装信息义务禁止此行为。

---

## 四、作品与边界类

**Aggregate（聚合体）**
第 5 条：与其他独立作品一起放在同一介质上分发，不构成单一作品。不传染其他部分。

**Appropriate Legal Notices（适当法律声明）**
第 0 条：交互界面展示的著作权声明 + 无担保声明 + 许可证获取方式。

**Consumer Product（消费品）**
通常用于个人、家庭或家居目的的有形动产。触发安装信息义务。

**Corresponding Source（对应源码）★**
第 1 条：生成、安装、运行目标代码以及修改作品所需的**全部**源代码，包括控制这些活动的脚本。不等于「源码」。

**Derivative Work（衍生作品）★**
基于原作品产生的改编。判定看耦合度，不看声明。

**Installation Information（安装信息）**
第 6 条：在用户产品中安装并执行修改版所需的方法、流程、授权密钥等。

**Major Component（主要组件）**
第 1 条：操作系统内核、窗口系统、编译器、目标代码解释器。

**Object Code（目标代码）**
任何非源码形式。二进制、字节码、混淆代码、WASM。

**Source Code（源代码）**
修改它更可取的形式。不限于文本文件。

**Standard Interface（标准接口）**
公认标准组织定义的官方标准，或特定语言中广泛使用的接口。

**System Libraries（系统库）**
第 1 条：随主要组件打包但不是其一部分，且仅用于使作品与主要组件配合或实现标准接口。

**User Product（用户产品）**
消费品，或为并入住宅而设计/销售的东西。存疑时从宽认定。

---

## 五、合规流程类

**Audit Trail（审计留痕）**
证明你在当时做了合理判断的材料。包括 SBOM、判定记录、源码归档、交付记录。

**CLA（Contributor License Agreement）**
贡献者许可协议。本项目的 CLA 不转让著作权，只授予「以任意条款再许可」的权利。

**Compliance Gate（合规门禁）**
CI 或发布流程中的自动检查点。失败则阻断合并或发布。

**DCO（Developer Certificate of Origin）**
一种轻量的贡献声明（`Signed-off-by`），只证明你有权提交，**不授予再许可权**。Linux 内核用 DCO 而非 CLA。

**Due Diligence（尽调）**
并购、投资前的审查。开源合规是必查项。

**Exemption（豁免）**
对禁止类依赖的书面例外，须有理由、批准人、期限。

**Reproducible Build（可复现构建）**
相同源码与环境下产出相同产物。对应源码义务的技术前提。

**SBOM（软件物料清单）**
组件、版本、许可证的清单。合规与安全的共同基础设施。

**SPDX Identifier（SPDX 标识符）**
标准许可证短标识。`AGPL-3.0-only`、`MIT`、`Apache-2.0`。

**Third-party Notices（第三方声明）**
分发时随附的组件与许可证声明文件。

---

## 六、中国法术语

**附解除条件的著作权许可合同**
中国法院对 GPL/AGPL 的定性。许可条件是解除条件，违反即条件成就、授权终止。

**不洁之手（Unclean Hands）**
普通法原则：原告自身行为不当则不应获得救济。中国法院在开源案件中未采纳以否定著作权。

**开源抗辩**
被诉方主张「原告自己也违反开源协议，故无权起诉」。已被 `(2021)最高法知民终51号` 否定。

**著作权登记**
软件著作权登记证书是初步证据，可显著降低举证难度。

**实质性相似**
侵权判定的核心标准之一。通常需司法鉴定。

**接触**
侵权判定的另一要件：被告有机会接触到原作品。公开开源即构成可接触。

**停止侵害**
侵权救济之一。对 SaaS 而言意味着停止服务，是代价最大的后果。

**行为保全**
诉前或诉中的临时措施，可要求立即停止服务。威慑力最强。

**消除影响**
侵权救济之一，通常表现为公开声明。

**法定赔偿**
著作权侵权中，实际损失与侵权获利难以计算时，法院在法定幅度内酌定。

**职务作品**
《计算机软件保护条例》第 13 条：职务作品中软件著作权归单位（除非另有约定）。

---

## 七、易混淆对照

### convey vs propagate

| | propagate | convey |
|---|---|---|
| 范围 | 更大 | 更小 |
| 含运行 | ✅（但排除） | ❌ |
| 含私下修改 | ✅（但排除） | ❌ |
| 触发主要义务 | ❌ | ✅ |
| 触发第 13 条 | ❌ | ❌（第 13 条独立） |

### 源码 vs 对应源码

| | 源码 | 对应源码 |
|---|---|---|
| 范围 | 代码本身 | 生成+安装+运行所需全部 |
| 含构建脚本 | 通常不含 | ✅ 必须含 |
| 含代码生成器输入 | 通常不含 | ✅ |
| 含系统库 | ❌ | ❌（排除） |

### 分发 vs 提供服务

| | 分发 | 提供服务 |
|---|---|---|
| 触发条款 | 第 4-6 条 | 第 13 条 |
| 提供对象 | 接收者 | 服务使用者 |
| 是否要求修改 | 不要求 | **要求修改** |
| 是否要求 convey | ✅ | ❌ |

### 开源 vs 源码可得 vs 免费

| | 开源 | 源码可得 | 免费 |
|---|---|---|---|
| 源码公开 | ✅ | ✅ | 不一定 |
| 允许商用 | ✅ | 不一定 | 不一定 |
| 允许修改 | ✅ | 不一定 | 不一定 |
| OSI 认证 | ✅ | ❌ | 无关 |

### CLA vs DCO

| | CLA | DCO |
|---|---|---|
| 作用 | 授予再许可权 | 声明有权提交 |
| 能否支持双许可 | ✅ | ❌ |
| 签署成本 | 较高 | 极低 |
| 典型用户 | MySQL、Qt | Linux 内核 |

### 版权 vs 商标

| | 版权 | 商标 |
|---|---|---|
| 保护对象 | 代码表达 | 名称、标识 |
| 授权文件 | LICENSE | TRADEMARK 政策 |
| 能否 fork | ✅ | ❌ 需改名 |
| 是否可分离 | ✅ 完全独立 | ✅ |

---

## 八、缩写速查

| 缩写 | 全称 | 中文 |
|---|---|---|
| AGPL | Affero General Public License | Affero 通用公共许可证 |
| GPL | GNU General Public License | GNU 通用公共许可证 |
| LGPL | GNU Lesser General Public License | GNU 宽通用公共许可证 |
| MPL | Mozilla Public License | Mozilla 公共许可证 |
| BSL | Business Source License | 商业源码许可证 |
| SSPL | Server Side Public License | 服务端公共许可证 |
| CDDL | Common Development and Distribution License | 通用开发与分发许可证 |
| EPL | Eclipse Public License | Eclipse 公共许可证 |
| CLA | Contributor License Agreement | 贡献者许可协议 |
| DCO | Developer Certificate of Origin | 开发者原创声明 |
| OSI | Open Source Initiative | 开源促进会 |
| FSF | Free Software Foundation | 自由软件基金会 |
| SPDX | Software Package Data Exchange | 软件包数据交换标准 |
| SBOM | Software Bill of Materials | 软件物料清单 |
| CVE | Common Vulnerabilities and Exposures | 通用漏洞披露 |
| OSAID | Open Source AI Definition | 开源 AI 定义 |
| SaaS | Software as a Service | 软件即服务 |
| FaaS | Function as a Service | 函数即服务 |
| MaaS | Model as a Service | 模型即服务 |
| MAU | Monthly Active Users | 月活跃用户 |
| OEM | Original Equipment Manufacturer | 原始设备制造商 |
| SLA | Service Level Agreement | 服务级别协议 |
| IP | Intellectual Property | 知识产权 |
| PR | Pull Request | 合并请求 |

---

## 相关文件

- [glossary.md](glossary.md) —— 基础术语表
- [agpl-guide.md](agpl-guide.md) —— 逐条解读
- [agpl-annotated.md](agpl-annotated.md) —— 逐段注解
- [licensing-matrix.md](licensing-matrix.md) —— 兼容性矩阵
