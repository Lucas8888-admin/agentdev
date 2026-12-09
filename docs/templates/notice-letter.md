# 模板：合规通知函

> 用途：发现他人违反 AGPL-3.0 时发出。
> **语气要专业，不要威胁。** 大多数违规是无知，不是恶意。

---

## 中文版

```
主题：[合规通知] 关于 <产品名> 使用 <项目名> 的 AGPL-3.0 合规问题

您好，

我们是 <项目名>（<仓库地址>）的维护者。我们注意到 <产品名>
（<URL>）使用了本项目的代码，但未按 GNU Affero General Public
License v3.0 的要求履行相应义务。

## 具体观察

1. <事实描述，附证据>
   例如：产品的 Docker 镜像 <image:tag> 中包含本项目的文件
   `<路径>`，与上游版本 <版本> 一致。

2. <事实描述>
   例如：产品界面未提供获取对应源代码的入口。

## 相关条款

- AGPL-3.0 第 13 条：若修改版通过网络支持远程用户交互，须向该用户
  显著提供获取对应源码的机会。
- AGPL-3.0 第 6 条：分发目标代码时须提供机器可读的对应源码。

## 我们希望的处理

我们愿意以合作方式解决。请在收到本通知后 30 日内采取以下任一措施：

1. **按 AGPL-3.0 要求提供完整对应源代码**（推荐）；
2. **与我们联系购买商业授权**（如无法开源）；
3. **停止使用本项目**。

若您已采取上述任一行动，请回复告知，我们会及时确认。

如果您认为我们的观察有误，欢迎说明具体情况，我们乐意核实。

## 说明

依据 AGPL-3.0 第 8 条，若这是您首次收到我们的违规通知，且在 30 日内
改正，您的许可将永久恢复。

我们更希望看到合规使用，而不是终止授权。

此致

<姓名>
<项目名> 维护者
<联系方式>
<日期>
```

---

## English version

```
Subject: [Compliance Notice] AGPL-3.0 compliance of <product> regarding <project>

Hello,

We are the maintainers of <project> (<repo URL>). We have noticed that
<product> (<URL>) uses code from our project without fulfilling the
obligations of the GNU Affero General Public License v3.0.

## Observations

1. <fact, with evidence>
   e.g. The Docker image <image:tag> contains our file `<path>`,
   identical to upstream version <version>.

2. <fact>
   e.g. The product interface provides no means to obtain the
   Corresponding Source.

## Relevant provisions

- AGPL-3.0 Section 13: if a modified version supports remote interaction
  over a network, you must offer users the opportunity to receive the
  Corresponding Source prominently.
- AGPL-3.0 Section 6: when conveying object code, you must convey the
  machine-readable Corresponding Source.

## Requested action

We would prefer to resolve this cooperatively. Please take one of the
following actions within 30 days:

1. Provide the complete Corresponding Source as required by AGPL-3.0
   (preferred);
2. Contact us to purchase a commercial license (if open-sourcing is not
   feasible);
3. Cease use of our project.

Please reply to confirm once you have taken action. We will verify promptly.

If you believe our observations are incorrect, please let us know the
details — we are happy to review.

## Note

Under AGPL-3.0 Section 8, if this is your first notice of violation from
us and you cure the violation within 30 days, your license is permanently
reinstated.

We would much rather see compliant use than termination.

Regards,

<name>
Maintainer of <project>
<contact>
<date>
```

---

## 发送前检查

- [ ] 事实准确（有证据，不是推测）
- [ ] 引用了正确条款
- [ ] 给出了明确的整改期限
- [ ] 保留了发送记录与时间戳
- [ ] 没有威胁性语言
- [ ] 提供了沟通渠道

## 发送后

| 时间 | 动作 |
|---|---|
| 7 天 | 若无回复，发一次提醒 |
| 30 天 | 若未整改，升级（平台投诉 / 律师函） |
| 任何时候 | 若对方回复，进入协商 |

**保留所有沟通记录** —— 将来诉讼时是重要证据。
