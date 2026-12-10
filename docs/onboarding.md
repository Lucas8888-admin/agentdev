# 新人上手

> 面向首次接触本仓库的读者：用 30 分钟了解本项目的授权状况。

## 5 分钟版

结论：本项目以 AGPL-3.0 授权。商业使用无需付费，但对外提供服务或分发时，须公开修改部分。

三条判定线：

| 使用情形 | 开源义务 |
|---|---|
| 自行使用或企业内部使用 | ❌ 无义务 |
| 修改后对外提供服务（SaaS） | ✅ 有，向本服务的使用者提供 |
| 对外分发（二进制、镜像或源码） | ✅ 有，向接收方提供 |

不接受开源义务的，应取得商业授权。

---

## 15 分钟版：按角色阅读

### 工程师：引入本库

阅读顺序：

1. [decision-tree.md](decision-tree.md) —— 用 5 分钟判定所属场景
2. [architecture-patterns.md](architecture-patterns.md) —— 定位对应的架构模式
3. [faq.md](faq.md) 的 E 类（技术架构）—— 查询具体问题

须注意以下三点：

- 内部使用不产生义务；
- 同一进程内集成或静态链接构成衍生作品；
- 独立进程配合标准协议通信，通常不构成衍生作品。

### 法务：评估风险

阅读顺序：

1. [LICENSE.zh-CN.md](LICENSE.zh-CN.md) —— 中文参考译文（**不具法律效力**）
2. [../LICENSE](agpl-text.md) —— 英文原文（**唯一权威文本**）
3. [agpl-guide.md](agpl-guide.md) —— 逐条解读
4. [china-law.md](china-law.md) —— 中国法下的定性
5. [enforcement.md](enforcement.md) —— 违约后果与判例

### 采购：判断是否付费

阅读顺序：

1. [../COMMERCIAL.md](../COMMERCIAL.md) —— 判定要点
2. 结论：可接受开源义务的不付费；不可接受的付费。

### 管理者：决策

阅读顺序：

1. 本文的 5 分钟版
2. [compliance-playbook.md](compliance-playbook.md#谁负责什么) —— 团队分工
3. [audit-checklist.md](audit-checklist.md#6-发布前检查5-分钟版) —— 上线前检查

决策要点：比较合规成本与商业授权成本。通常后者较低。

### 贡献者：提交代码

阅读顺序：

1. [../CONTRIBUTING.md](../CONTRIBUTING.md) —— 贡献流程
2. [../CLA.md](../CLA.md) —— **须先签署**

---

## 30 分钟版：完整路径

### 第 1 步：理解许可证（10 分钟）

AGPL-3.0 的三个关键点：

**① 开源协议，允许商用**

它不禁止商业使用。使用者可据此营利，无需向作者分成。

**② 具有著佐权（传染性）**

衍生作品须继续以 AGPL-3.0 授权。传染范围取决于耦合程度。

**③ 含网络条款（第 13 条）**

这是它与 GPL 的唯一实质区别：使用者通过网络与修改版交互时，提供方须向其提供源码。

```
GPL：分发二进制 → 要开源
     做 SaaS     → 不用开源 ← 漏洞

AGPL：分发二进制 → 要开源
      做 SaaS     → 要开源 ← 堵上了
```

### 第 2 步：判定场景（10 分钟）

按 [decision-tree.md](decision-tree.md) 逐项判定。

三个判定问题：

1. 是否对外（分发或网络服务）；
2. 是否修改；
3. 耦合程度（是否构成衍生作品）。

### 第 3 步：选择路径（10 分钟）

| 结论 | 行动 |
|---|---|
| 无义务 | 直接使用 |
| 须开源 | 准备对应源码，见 [compliance-playbook.md](compliance-playbook.md#第三步准备交付物) |
| 不能开源 | 取得商业授权，见 [../COMMERCIAL.md](../COMMERCIAL.md) |
| 不确定 | 按「须开源」处理，或咨询律师 |

---

## 常见的错误认知

**「开源即免费，可随意使用」**
开源是许可，不是放弃权利。违反条件即构成侵权。

**「仅为内部使用」**
应先界定「内部」的边界：外包、客户与合作伙伴均不属于内部。

**「改名后即无风险」**
许可证约束代码，不约束名称。改名仅解决商标问题。

**「AGPL 过严，改用其他库」**
可行，但须评估替换成本。且部分「更宽松」的库同属 GPL 系。

**「先使用，无人发现」**
这不是路径，是风险。发现机制见 [enforcement.md](enforcement.md#权利人如何发现违约)。

**「商业授权费用过高」**
与被要求停止服务、或整条产品线被迫开源相比，通常更低。

---

## 术语速查

| 术语 | 含义 |
|---|---|
| **分发 / 传递（convey）** | 使他人能够获得副本 |
| **传播（propagate）** | 范围更大，但运行与私下修改不计入 |
| **衍生作品** | 基于原作品产生的改编，判定取决于耦合程度 |
| **对应源码** | 生成该二进制所需的全部内容，不限于 `src/` |
| **著佐权 / copyleft** | 要求衍生作品以同一协议授权的机制 |
| **双许可** | 同时提供开源版与商业版 |
| **CLA** | 贡献者许可协议，用于保留再许可权 |

完整术语表见 [glossary.md](glossary.md)。

---

## 文件导航

```
必须先读
├── ../LICENSE              英文原文（唯一权威）
└── README.md               项目总览

判定使用场景
├── decision-tree.md        一页纸决策树
├── architecture-patterns.md 12 种架构判定
└── industry-cases.md       行业案例

深入了解
├── agpl-guide.md           逐条解读
├── LICENSE.zh-CN.md        中文参考译文（不具法律效力）
└── glossary.md             术语表

要落地执行
├── compliance-playbook.md  操作手册
├── release-process.md      发布流程
├── sbom-guide.md           SBOM 生成
└── audit-checklist.md      审计清单

法律与风险
├── china-law.md            中国法
├── enforcement.md          判例与维权
└── licensing-matrix.md     兼容性矩阵

要贡献
├── ../CONTRIBUTING.md      贡献流程
├── ../CLA.md               贡献者协议
└── maintainer-guide.md     维护者视角
```

---

## 其他问题

1. 先查 [faq.md](faq.md)（70 条）
2. 未解决的，提交 [Issue](https://github.com/Lucas8888-admin/agentdev/issues)，标题以 `[FAQ]` 开头
3. 商业授权相关事宜见 [../COMMERCIAL.md](../COMMERCIAL.md)

> 本仓库的回复属工程实践建议，不构成法律意见。
