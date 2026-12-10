# 模型许可证对比

> 本文缘起于关于 Kimi K3 License 适用性的咨询。文中将主流模型许可证并列对比，说明其不宜作为代码仓库协议的原因，以及代码与模型应如何分别声明。
>
> 本文基于公开许可证文本整理，**不构成法律意见**。许可证文本可能更新，使用前应核对官方原文。

## 目录

- [核心结论](#核心结论)
- [为什么模型许可证不能直接套在代码上](#为什么模型许可证不能直接套在代码上)
- [主流模型许可证对比](#主流模型许可证对比)
- [Kimi K3 License 逐条拆解](#kimi-k3-license-逐条拆解)
- [badgeware 模式](#badgeware-模式)
- [开源 AI 定义](#开源-ai-定义)
- [代码与模型如何分开声明](#代码与模型如何分开声明)
- [选型建议](#选型建议)

---

## 核心结论

1. **模型许可证不属于 OSI 认证协议**，GitHub 无法识别，`licenseInfo` 为空，依赖扫描结果为 unknown。
2. 此类许可证面向**模型权重**制定，条款通篇为「weights, parameters」，用于代码仓库时产生语义错位。
3. 主流模型许可证**均允许商用**，仅附带阈值触发的义务。若需「禁止商用」，须改用另一类协议。
4. 代码采用 OSI 认证协议，模型采用厂商协议，**两者应分别声明**，不得混于同一 LICENSE 文件。

---

## 为什么模型许可证不能直接套在代码上

| 问题 | 说明 |
|---|---|
| **不是 OSI 认证** | GitHub 无法识别，无徽章，不出现在 license 筛选里 |
| **语义错位** | 授权对象写的是「model weights, parameters, configuration files」，与代码仓库无关 |
| **阈值条款无法执行** | 「月活 1 亿」「月收入 2000 万美元」这类条件对普通项目无意义，但会让审计工具困惑 |
| **自拟文本风险** | 解释权在厂商，条款边界模糊，争议时无先例可循 |
| **版本不稳定** | 厂商可随时改版，仓库协议随之变动，下游无法预期 |
| **法律定性不明** | 未经司法检验，中国法院对其性质尚无判例 |

**结论**：此类许可证可以使用，但不建议使用。若需表达「小规模自由使用、规模扩大后另行协商」，应采用 **BSL 1.1** 或 **PolyForm Small Business**，二者均有现成文本、解释先例与社区共识。

---

## 主流模型许可证对比

| 模型 | 许可证名称 | 允许商用 | 关键限制 | OSI 认证 |
|---|---|---|---|---|
| **Kimi K3** | Kimi K3 License（自拟 5 条） | ✅ | MaaS 业务 12 个月总收入 > 2000 万美元需另签约；> 1 亿 MAU 需 UI 标注 | ❌ |
| **Kimi K2** | Modified MIT | ✅ | 商用产品 > 1 亿 MAU 或月收入 > 2000 万美元需在 UI 显著展示 "Kimi K2" | ❌ |
| **Llama 3/4** | Llama Community License | ✅ | > 7 亿 MAU 需单独授权；禁止用输出训练其他 LLM；命名要求 | ❌ |
| **Qwen** | Apache-2.0（多数） | ✅ | 无额外限制 | ✅ |
| **DeepSeek** | MIT / Model License | ✅ | 视具体版本，部分有使用限制 | 部分 |
| **Mistral** | Apache-2.0 / MRL | ✅ | MRL 版本对商用有收入门槛 | 部分 |
| **Gemma** | Gemma Terms of Use | ✅ | 禁止用途清单；再分发需传递条款 | ❌ |
| **Phi** | MIT | ✅ | 无 | ✅ |

### 观察

- 采用 **Apache-2.0 或 MIT 的模型**（Qwen、Phi）对使用者最为友好，亦最易为企业接受。
- **自拟协议**（Kimi、Llama、Gemma）均试图解决同一问题：**如何在保持开放的同时，对超大规模使用者保留议价能力。**
- 此类协议的共同模式称为 **badgeware**，即小规模免费使用，规模达到一定阈值后须署名或另行协商。

---

## Kimi K3 License 逐条拆解

原文共 5 条（约 3000 字节），结构如下：

### 授权范围

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software — including the model weights, parameters, configuration files, inference and training code, and associated documentation — to deal in the Software without restriction.

授予的权利包括：使用、复制、修改、合并、发布、分发、再许可、**销售**；运行、部署、微调、制作衍生作品。

**授权范围宽于 MIT**：MIT 未明确列出「run, deploy, fine-tune」，K3 予以列明。

### 第 1 条：保留声明 + 合法合规

- 保留版权声明与许可声明；
- 使用须遵守适用法律法规。

### 第 2 条：MaaS 收入门槛

> "Model as a Service" means giving a third party access to language model inference or fine-tuning (e.g., via API) in a manner that allows such third party to exercise meaningful control over the inputs, parameters, or training data.

**定义范围较窄**，明确排除两类情形：
- (a) 把模型能力嵌入具体功能或产品的终端用户产品；
- (b) 仅转发请求给他人托管的模型。

**触发条件**：从事 MaaS 业务，且自身及关联方连续 12 个月**总收入超过 2000 万美元**。

**义务**：商用前须与月之暗面**另行签约**。

### 第 3 条：署名义务

**触发条件**：商用产品 > **1 亿 MAU**，或 > **2000 万美元月收入**。

**义务**：须在用户界面**显著展示** "Kimi K3"。

### 第 4 条：豁免

下列情形第 2 条与第 3 条**均不适用**：
- (a) 纯内部使用（不向第三方提供模型、输出或底层能力）；
- (b) 通过月之暗面官方产品或认证推理合作方访问。

### 第 5 条：免责

标准免责条款，AS IS，无担保。

### 评价

| 维度 | 评价 |
|---|---|
| 授权清晰度 | 较高，定义较多数自拟协议清晰 |
| 商用友好度 | 高，门槛（2000 万美元）对绝大多数公司不可达 |
| 可预测性 | 中，第 2 条的「另行签约」内容未公开 |
| 可移植性 | 低，不宜作为代码仓库协议 |
| 法律风险 | 中，无判例，解释权在厂商 |

---

## badgeware 模式

### badgeware 的定义

一种许可证设计模式：基本权利全部授予，仅在规模显著扩大时触发义务（通常为署名或另行协商）。

OSI 邮件列表于 2025 年讨论 Kimi K2 的 Modified MIT 时，将其称为 "a new kind of badgeware license"。

### 厂商采用该模式的原因

```
完全开源（MIT）      → 大型企业取用后无任何回报
完全闭源            → 无使用者，无生态
badgeware           → 小规模自由扩散，大规模保留议价能力
```

此为商业上合理的第三条路径。

### 该模式的代价

- **不是开源**（按 OSI 定义，含规模限制的协议不构成开源许可）；
- 无法进入要求「OSI 认证许可证」的企业采购白名单；
- 生态工具（SBOM、依赖扫描、许可证合规平台）无法正确分类；
- 法律上未经检验。

### 模仿该模式的可行路径

不得自行起草，应采用现成协议：

| 需求 | 推荐 |
|---|---|
| 小规模自由，做大要谈 | **BSL 1.1**（有 4 年自动转 Apache 的失效期） |
| 小企业免费，大企业付费 | **PolyForm Small Business** |
| 禁止商用 | **PolyForm Noncommercial 1.0.0** |
| 完全自由 | MIT / Apache-2.0 |

---

## 开源 AI 定义

OSI 于 2024 年发布 **Open Source AI Definition (OSAID)**，明确了「开源 AI」的四个自由：

1. 为任何目的使用；
2. 研究其工作原理并检查其组件；
3. 为任何目的修改；
4. 无论是否修改，共享给他人。

**关键要求**：须提供**训练数据的充分信息**（data information），使具备相应技能者能够重建实质等同的系统。

### 多数「开源模型」不满足的原因

| 要求 | Kimi K3 | Llama | Qwen |
|---|---|---|---|
| 权重可得 | ✅ | ✅ | ✅ |
| 训练代码 | ✅ | ⚠️ 部分 | ⚠️ 部分 |
| 训练数据信息 | ❌ | ❌ | ❌ |
| 完整训练流程 | ❌ | ❌ | ❌ |
| 无使用限制 | ⚠️ 有阈值 | ⚠️ 有 MAU 限制 | ✅ |

厂商自称 "open-weight" 而非 "open source"，该措辞是准确的。

### 对使用者的意义

- 不得假设「开源模型即可随意使用」；
- 企业采购时应区分 **open-weight** 与 **open source**；
- 合规要求「OSI 认证」时，多数大模型均不满足。

---

## 代码与模型如何分开声明

项目同时包含代码与模型时，应分别声明：

```
LICENSE                  ← 代码：AGPL-3.0（或其他选定的 OSI 协议）
MODEL_LICENSE            ← 模型：厂商许可证（如 Kimi K3 License）
THIRD_PARTY_NOTICES.md   ← 依赖的模型与库及其许可证
README.md                ← 说明哪部分适用哪个协议
```

### README 中的写法

```markdown
## 许可

本仓库包含两类内容，适用不同许可证：

| 内容 | 许可证 | 说明 |
|---|---|---|
| 源代码（`src/`、`scripts/`） | AGPL-3.0，见 [LICENSE](LICENSE) | 可自由使用、修改、分发，含商用 |
| 模型权重（`models/`） | 依上游厂商许可证 | 见 [MODEL_LICENSE](MODEL_LICENSE) |

两者互不影响。使用源代码不意味着获得模型权重的授权，反之亦然。
```

### 常见错误

| 错误 | 问题 |
|---|---|
| 把模型许可证复制成 `LICENSE` | GitHub 识别不出，且代码部分的授权不明确 |
| 在一个 LICENSE 里拼接两种协议 | 法律上无法确定适用边界 |
| 用模型许可证覆盖整个仓库 | 代码部分变成非开源 |
| 声称「模型是开源的」 | 若数据信息未提供，按 OSAID 不成立 |

---

## 选型建议

### 代码仓库的选型

| 目标 | 选 |
|---|---|
| 最大化采用 | MIT / Apache-2.0 |
| 要求衍生品开源（分发场景） | GPL-3.0 |
| 要求衍生品开源（含 SaaS） | **AGPL-3.0** |
| 禁止商用 | PolyForm Noncommercial 1.0.0 |
| 小规模自由，做大要谈 | BSL 1.1 |
| 小企业免费 | PolyForm Small Business |

不得采用模型许可证。

### 模型发布的选型

| 目标 | 选 |
|---|---|
| 最大化采用 | Apache-2.0 |
| 保留大规模议价能力 | 自拟 badgeware（参考 Kimi K3 结构）或 Llama Community License |
| 完全开放（符合 OSAID） | 需要提供训练数据信息，成本极高 |

### 使用第三方模型的核查

1. 阅读**许可证原文**，不采用二手总结；
2. 确认是否允许商用、是否允许微调、是否允许再分发；
3. 确认阈值条款是否可能触发（多数公司不会）；
4. 确认输出归属（多数协议明确输出归使用者）；
5. 记录在 SBOM 中。

---

## 参考

- Kimi K3 License 原文：<https://huggingface.co/moonshotai/Kimi-K3/blob/main/LICENSE>
- Kimi K3 开放日公告：<https://www.kimi.com/news/kimi-k3-open-source>
- OSI Open Source AI Definition：<https://opensource.org/ai/open-source-ai-definition>
- OSI 关于 badgeware 的讨论：<https://lists.opensource.org/pipermail/license-discuss_lists.opensource.org/2025-July/022379.html>
- Llama Community License：<https://www.llama.com/llama4/license/>

> 许可证文本可能更新，使用前应核对官方原文。本文不构成法律意见。
