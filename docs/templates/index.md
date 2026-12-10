# 模板索引

> 19 份可直接套用的模板。按场景选，不需要从头写。

## 按场景选

| 我要… | 用这个 |
|---|---|
| 在 SaaS 界面上挂源码入口（第 13 条） | [source-offer-page.md](source-offer-page.md) |
| 随硬件/光盘给一份源码书面要约 | [written-offer.md](written-offer.md) |
| 记录一次架构判定（留痕用） | [compliance-record.md](compliance-record.md) |
| 通知别人违反了 AGPL | [notice-letter.md](notice-letter.md) |
| 回应收到的合规通知（4 种情形） | [reply-to-complaint.md](reply-to-complaint.md) |
| 随分发物附第三方组件声明 | [third-party-notices.md](third-party-notices.md) |
| 配置 CI 的许可证白名单 | [license-policy.yml](license-policy.yml) |
| 制定公司内部开源合规制度 | [corporate-policy.md](corporate-policy.md) |
| 和客户签商业授权协议 | [commercial-license-agreement.md](commercial-license-agreement.md) |
| 授权别人用项目名 | [trademark-license.md](trademark-license.md) |
| 向平台投诉 / 应对投诉 | [dmca-response.md](dmca-response.md) |
| 出一份审计报告 | [audit-report.md](audit-report.md) |
| 处理合规事故 | [incident-response.md](incident-response.md) |
| 立一份安全基线 | [security-policy.md](security-policy.md) |
| 开一个漏洞接收渠道 | [vulnerability-disclosure-policy.md](vulnerability-disclosure-policy.md) |
| 和客户签数据处理协议 | [dpa.md](dpa.md) |
| 对外公示隐私声明 | [privacy-notice.md](privacy-notice.md) |
| 密钥泄露了，按分钟处置 | [secret-leak-runbook.md](secret-leak-runbook.md) |
| 出安全事件，谁做什么 | [security-incident-response-plan.md](security-incident-response-plan.md) |

## 全部模板

| 文件 | 用途 | 谁来填 |
|---|---|---|
| [source-offer-page.md](source-offer-page.md) | SaaS 界面的源码获取入口文案（中英双版） | 研发 + 产品 |
| [written-offer.md](written-offer.md) | 第 6 条 b 项的书面要约（仅物理介质分发） | 法务 + 交付 |
| [compliance-record.md](compliance-record.md) | 合规判定记录表（含签名与复核日期） | 架构 + 法务 |
| [notice-letter.md](notice-letter.md) | 我方主张权利时的通知函 | 维护者 + 法务 |
| [reply-to-complaint.md](reply-to-complaint.md) | 收到通知后的四种回复情形 | 法务 |
| [third-party-notices.md](third-party-notices.md) | 分发时随附的组件与许可证声明 | 研发 |
| [license-policy.yml](license-policy.yml) | CI 用的许可证白名单/黑名单/豁免配置 | 研发 |
| [corporate-policy.md](corporate-policy.md) | 企业开源合规制度（9 章 25 条） | 法务 + 管理层 |
| [commercial-license-agreement.md](commercial-license-agreement.md) | 商业授权协议条款框架 | 法务 |
| [trademark-license.md](trademark-license.md) | 商标使用许可协议 | 法务 + 商务 |
| [dmca-response.md](dmca-response.md) | 平台投诉提交与应对 | 法务 |
| [audit-report.md](audit-report.md) | 合规审计报告 | 审计 + 合规 |
| [incident-response.md](incident-response.md) | 合规事件响应预案与记录表 | 合规 + 法务 |
| [security-policy.md](security-policy.md) | 安全策略基线（范围、联系人、支持版本、时限） | 安全 + 研发 |
| [vulnerability-disclosure-policy.md](vulnerability-disclosure-policy.md) | 漏洞披露政策（渠道、SLA、安全港） | 安全 + 法务 |
| [dpa.md](dpa.md) | 数据处理协议（12 个核心条款） | 法务 + 安全 |
| [privacy-notice.md](privacy-notice.md) | 隐私声明（SaaS 版 + 自托管版） | 法务 + 产品 |
| [secret-leak-runbook.md](secret-leak-runbook.md) | 凭据泄漏的分钟级处置剧本 | 运维 + 安全 |
| [security-incident-response-plan.md](security-incident-response-plan.md) | 安全事件响应计划与通知判定树 | 安全 + 法务 |

## 使用注意

**模板不是合同。** 涉及签署的（商业授权、商标授权），必须由执业律师起草或审核后再用。

**模板要改。** 里面的 `<...>` 占位符、部门名、金额、期限，都必须按实际情况替换。

**模板要留痕。** 判定记录、审计报告这类，没有签名和日期的版本在尽调中没有价值。

## 相关

- [compliance-playbook.md](../compliance-playbook.md) —— 模板在流程中的位置
- [audit-checklist.md](../audit-checklist.md) —— 配套的检查清单
- [quick-reference.md](../quick-reference.md) —— 速查卡
- [security-privacy-checklist.md](../security-privacy-checklist.md) —— 安全与隐私上线清单
- [security-privacy-overview.md](../security-privacy-overview.md) —— 安全与隐私专题入口
