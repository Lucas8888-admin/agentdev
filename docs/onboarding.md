# 新人上手

> 给第一次接触本仓库的人：30 分钟了解这个项目在授权上是怎么回事。

## 5 分钟版

**一句话**：这个项目是 AGPL-3.0 开源的，你可以免费商用，但如果对外提供服务或分发，必须开源你的修改。

**三条线**：

| 你在做什么 | 要开源吗 |
|---|---|
| 自己用、公司内部用 | ❌ 不用 |
| 改完对外提供服务（SaaS） | ✅ 要，给你的用户 |
| 分发出去（二进制/镜像/源码） | ✅ 要，给接收者 |

**做不到就买商业授权。**

---

## 15 分钟版：按角色读

### 我是工程师，想用这个库

读这个：

1. [decision-tree.md](decision-tree.md) —— 5 分钟判断你的场景
2. [architecture-patterns.md](architecture-patterns.md) —— 找到你的架构模式
3. [faq.md](faq.md) 的 E 类（技术架构）—— 具体问题

**记住三件事**：

- 内部使用零义务
- 同一进程/静态链接 = 衍生作品
- 独立进程 + 标准协议 = 通常安全

### 我是法务，要评估风险

读这个：

1. [LICENSE.zh-CN.md](LICENSE.zh-CN.md) —— 中文参考译文（**不具法律效力**）
2. [../LICENSE](agpl-text.md) —— 英文原文（**唯一权威**）
3. [agpl-guide.md](agpl-guide.md) —— 逐条解读
4. [china-law.md](china-law.md) —— 中国法下的定性
5. [enforcement.md](enforcement.md) —— 违约后果与判例

### 我是采购，要判断是否付费

读这个：

1. [../COMMERCIAL.md](../COMMERCIAL.md) —— 一句话判断
2. 结论：**能接受开源就不付费，不能接受就付费**

### 我是管理者，要做决策

读这个：

1. 本文的 5 分钟版
2. [compliance-playbook.md](compliance-playbook.md#谁负责什么) —— 团队分工
3. [audit-checklist.md](audit-checklist.md#6-发布前检查5-分钟版) —— 上线检查

**决策要点**：合规成本 vs 商业授权成本。通常后者更低。

### 我想贡献代码

读这个：

1. [../CONTRIBUTING.md](../CONTRIBUTING.md) —— 流程
2. [../CLA.md](../CLA.md) —— **必须先签**

---

## 30 分钟版：完整路径

### 第 1 步：理解许可证（10 分钟）

AGPL-3.0 的三个关键点：

**① 它是开源协议，允许商用**

不是「禁止商用」。你可以拿它赚钱，不需要给作者分钱。

**② 它有著佐权（传染性）**

衍生作品必须继续以 AGPL-3.0 授权。传染范围取决于耦合程度。

**③ 它有网络条款（第 13 条）**

这是它与 GPL 的唯一实质区别：如果用户通过网络与你的修改版交互，你必须向他们提供源码。

```
GPL：分发二进制 → 要开源
     做 SaaS     → 不用开源 ← 漏洞

AGPL：分发二进制 → 要开源
      做 SaaS     → 要开源 ← 堵上了
```

### 第 2 步：判断你的场景（10 分钟）

用 [decision-tree.md](decision-tree.md) 走一遍。

三个问题：

1. **对外了吗？**（分发 or 网络服务）
2. **改了吗？**
3. **耦合多深？**（是否构成衍生作品）

### 第 3 步：选择路径（10 分钟）

| 结论 | 行动 |
|---|---|
| 无义务 | 直接用 |
| 需要开源 | 准备对应源码，见 [compliance-playbook.md](compliance-playbook.md#第三步准备交付物) |
| 不能开源 | 买商业授权，见 [../COMMERCIAL.md](../COMMERCIAL.md) |
| 不确定 | 按「需要开源」处理，或咨询律师 |

---

## 常见的第一反应（都是错的）

**「开源就是免费的，我可以随便用」**
开源是许可，不是放弃权利。违反条件即侵权。

**「我们只是内部用」**
先确认「内部」的边界 —— 外包、客户、合作伙伴都不算内部。

**「我们改了名，应该就没事了」**
许可证约束代码，不约束名字。改名只解决商标问题。

**「AGPL 太严了，我们换个库吧」**
可以，但要评估替换成本。而且很多「更宽松」的库其实也是 GPL 系。

**「先用了再说，反正没人发现」**
这不是路径，是风险。发现机制见 [enforcement.md](enforcement.md#权利人如何发现违约)。

**「买授权好贵」**
比起被要求停止服务、或整条产品线被迫开源，通常便宜得多。

---

## 术语速查

| 术语 | 含义 |
|---|---|
| **分发 / 传递（convey）** | 使他人能获得副本 |
| **传播（propagate）** | 更大的范围，但运行和私下修改不算 |
| **衍生作品** | 基于原作品产生的改编，判定看耦合度 |
| **对应源码** | 生成该二进制所需的全部内容，不只是 `src/` |
| **著佐权 / copyleft** | 要求衍生品同协议授权的机制 |
| **双许可** | 同时提供开源版和商业版 |
| **CLA** | 贡献者许可协议，保住再许可权 |

完整术语表见 [glossary.md](glossary.md)。

---

## 文件导航

```
必须先读
├── ../LICENSE              英文原文（唯一权威）
└── README.md               项目总览

判断你的场景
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

## 还有问题

1. 先查 [faq.md](faq.md)（70 条）
2. 再开 [Issue](https://github.com/Lucas8888-admin/agentdev/issues)，标题以 `[FAQ]` 开头
3. 商业授权走 [../COMMERCIAL.md](../COMMERCIAL.md)

> 本仓库的回复是工程实践建议，不构成法律意见。
