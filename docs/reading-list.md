# 延伸阅读

> 按主题整理。标注「★」者为优先推荐。

## 官方文本

| 资源 | 说明 |
|---|---|
| ★ [GNU AGPL-3.0 原文](https://www.gnu.org/licenses/agpl-3.0.html) | 唯一权威文本 |
| ★ [GNU AGPL-3.0 FAQ](https://www.gnu.org/licenses/gpl-faq.html) | FSF 官方答疑，多数具体问题可在此查得 |
| [GNU 许可证列表](https://www.gnu.org/licenses/license-list.html) | 各许可证兼容性说明 |
| [GNU 许可证如何选择](https://www.gnu.org/licenses/agpl-3.0.html#howto) | 官方建议的文件头写法 |
| [SPDX License List](https://spdx.org/licenses/) | 标准许可证标识符 |
| [OSI 认证许可证列表](https://opensource.org/licenses) | 开源资格判定 |
| [OSI 开源定义](https://opensource.org/osd) | 开源的定义（10 条） |
| [OSI 开源 AI 定义](https://opensource.org/ai/open-source-ai-definition) | OSAID，模型领域的开源标准 |

## 协议文本

| 资源 | 说明 |
|---|---|
| [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) | AGPL 的基础 |
| [LGPL-3.0](https://www.gnu.org/licenses/lgpl-3.0.html) | 库的著佐权 |
| [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) | 含专利条款的宽松协议 |
| [MPL-2.0](https://www.mozilla.org/en-US/MPL/2.0/) | 文件级著佐权 |
| [BSL 1.1](https://mariadb.com/bsl11/) | 有时间失效期的商业源码协议 |
| [PolyForm 系列](https://polyformproject.org/licenses/) | 文本清晰的非开源协议家族 |
| [SSPL](https://www.mongodb.com/licensing/server-side-public-license) | 服务端公共许可证 |
| [Elastic License 2.0](https://www.elastic.co/licensing/elastic-license) | 禁止托管服务 |

## 合规实践

| 资源 | 说明 |
|---|---|
| ★ [SPDX 规范](https://spdx.github.io/spdx-spec/) | SBOM 的国际标准 |
| ★ [CycloneDX 规范](https://cyclonedx.org/specification/overview/) | 更轻量的 SBOM 格式 |
| [OpenChain 标准](https://www.openchainproject.org/) | 开源合规管理体系标准，适用于大型企业 |
| [SPDX 最佳实践](https://spdx.dev/use/) | SBOM 的落地方法 |
| [CISA SBOM 指南](https://www.cisa.gov/sbom) | 美国政府的 SBOM 要求 |
| [NTIA SBOM 最小要素](https://www.ntia.gov/page/software-bill-materials) | SBOM 的最低构成要素 |

## 中国法相关

| 资源 | 说明 |
|---|---|
| 《中华人民共和国著作权法》 | 基础法律 |
| 《计算机软件保护条例》 | 软件著作权专门规定 |
| 《民法典》合同编 | 开源许可证的合同定性 |
| 《网络安全法》 | 供应链安全 |
| 《数据安全法》 | 数据合规 |
| 《个人信息保护法》 | 个人信息处理 |
| 《密码法》 | 涉及加密算法的开源项目 |

### 判例检索

| 案号/案件 | 要点 |
|---|---|
| 数字天堂诉柚子（2019，北京高院） | 中国 GPL 第一案；许可证文件位置影响传染范围 |
| 罗盒诉玩友（广州知产法院） | GPLv3 定性为附解除条件合同；附加商用限制无效 |
| `(2021)最高法知民终2063号` | 最高院确认 GPL3.0 效力 |
| `(2021)最高法知民终51号` | 否定「不洁之手」抗辩 |

**检索建议**：在中国裁判文书网、知产宝、北大法宝以「计算机软件著作权 + 开源」「GPL」「通用公共许可」为关键词检索。

## 工具

| 工具 | 用途 |
|---|---|
| [syft](https://github.com/anchore/syft) | SBOM 生成（多语言 + 镜像） |
| [cdxgen](https://github.com/CycloneDX/cdxgen) | CycloneDX 官方生成器 |
| [trivy](https://github.com/aquasecurity/trivy) | 漏洞 + SBOM + 配置扫描 |
| [grype](https://github.com/anchore/grype) | 基于 SBOM 的漏洞扫描 |
| [FOSSA](https://fossa.com/) | 商业合规平台 |
| [ScanCode](https://github.com/nexB/scancode-toolkit) | 代码级许可证识别 |
| [license-checker](https://github.com/davglass/license-checker) | npm 许可证检查 |
| [pip-licenses](https://github.com/raimon49/pip-licenses) | Python 许可证检查 |
| [cargo-license](https://github.com/onur/cargo-license) | Rust 许可证检查 |
| [gitleaks](https://github.com/gitleaks/gitleaks) | 密钥扫描 |
| [REUSE](https://reuse.software/) | 许可证信息标准化（FSF Europe） |

## 项目案例

研究既有实践较研读抽象规则更为有效：

| 项目 | 许可证策略 | 可学什么 |
|---|---|---|
| **MySQL** | GPL + 商业授权 | 双许可模式的经典案例 |
| **Qt** | LGPL + 商业授权 | 库的双许可 |
| **MongoDB** | SSPL | 被社区抵制的原因 |
| **Elasticsearch** | Apache → Elastic → AGPL | 协议反复变更的代价 |
| **Redis** | BSD → RSAL/SSPL → AGPL | 云厂商无偿使用的应对 |
| **HashiCorp（Terraform 等）** | MPL → BUSL | 商业化的激进路线 |
| **GitLab** | MIT（CE）+ 专有（EE） | 开源核心 + 闭源企业版 |
| **Sentry** | BSL → FSL | 从 BSL 迁移的经验 |
| **Kubernetes** | Apache-2.0 | 最大化采用的典范 |
| **Linux 内核** | GPL-2.0-only | 不采用 CLA，采用 DCO |
| **Kimi K3** | 自拟 badgeware | 模型领域的探索 |

## 阅读顺序建议

### 工程师路径（2 小时）

1. 本仓库 [decision-tree.md](decision-tree.md)（10 分钟）
2. 本仓库 [architecture-patterns.md](architecture-patterns.md)（30 分钟）
3. GNU AGPL FAQ 中关于 Section 13 的部分（30 分钟）
4. 本仓库 [faq.md](faq.md) 的 E 类（30 分钟）

### 法务路径（4 小时）

1. [LICENSE](agpl-text.md) 英文原文通读（60 分钟）
2. 本仓库 [agpl-guide.md](agpl-guide.md)（60 分钟）
3. 本仓库 [china-law.md](china-law.md)（40 分钟）
4. 四个中国判例的判决书（60 分钟）
5. GNU 许可证列表中的兼容性说明（20 分钟）

### 管理者路径（1 小时）

1. 本仓库 [onboarding.md](onboarding.md) 的 5 分钟版（5 分钟）
2. 本仓库 [compliance-playbook.md](compliance-playbook.md)（30 分钟）
3. 本仓库 [audit-checklist.md](audit-checklist.md) 的发布前检查（10 分钟）
4. OpenChain 标准概览（15 分钟）

### 自拟协议（谨慎）

先读：

1. [OSI 开源定义](https://opensource.org/osd) —— 协议是否符合开源定义
2. 本仓库 [model-licenses.md](model-licenses.md) —— 自拟协议的风险点
3. 本仓库 [agpl-vs-others.md](agpl-vs-others.md) —— 已有方案的取舍

**强烈建议不自行拟定。** 应采用现成文本。自拟协议的解释风险远高于其带来的灵活性。

## 相关文件

- [agpl-guide.md](agpl-guide.md) —— 逐条解读
- [agpl-vs-others.md](agpl-vs-others.md) —— 深度对比
- [model-licenses.md](model-licenses.md) —— 模型许可证
- [glossary.md](glossary.md) —— 术语表
