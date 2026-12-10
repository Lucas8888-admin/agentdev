# 模板：合规通知函

> 用途：发现他人违反 AGPL-3.0 时发出。
> 语气应专业，不得含威胁性表述。多数违规系因不知情，而非恶意。

---

## 中文版

```
主题：[合规通知] 关于 <产品名> 使用 <项目名> 的 AGPL-3.0 合规问题

敬启者：

我方为 <项目名>（<仓库地址>）的维护者。经核查，<产品名>
（<URL>）使用了本项目的代码，但未按 GNU Affero General Public
License v3.0 的要求履行相应义务。

## 具体观察

1. <事实描述，附证据>
   例如：产品的 Docker 镜像 <image:tag> 中包含本项目的文件
   `<路径>`，与上游版本 <版本> 一致。

2. <事实描述>
   例如：产品界面未提供获取对应源代码的入口。

## 相关条款

- AGPL-3.0 第 13 条：若修改版通过网络支持远程用户交互，须向该等用户
  显著提供获取对应源码的机会。
- AGPL-3.0 第 6 条：分发目标代码时须提供机器可读的对应源码。

## 请求采取的措施

我方愿以合作方式解决上述问题。接收方应于收到本通知后 30 日内采取
下列任一措施：

1. **按 AGPL-3.0 要求提供完整对应源代码**（推荐）；
2. **联系我方取得商业授权**（如无法开源）；
3. **停止使用本项目**。

采取上述任一措施后，应回复告知，我方将及时确认。

如认为上述观察有误，请说明具体情况，我方愿予核实。

## 说明

依据 AGPL-3.0 第 8 条，若系首次收到我方的违规通知，且在 30 日内
改正，许可将永久恢复。

我方更希望看到合规使用，而非终止授权。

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

To whom it may concern,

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
  over a network, the Corresponding Source must be offered to those users
  prominently.
- AGPL-3.0 Section 6: when conveying object code, the machine-readable
  Corresponding Source must be conveyed.

## Requested action

We would prefer to resolve this matter cooperatively. The recipient should
take one of the following actions within 30 days:

1. Provide the complete Corresponding Source as required by AGPL-3.0
   (preferred);
2. Contact us to purchase a commercial license (if open-sourcing is not
   feasible);
3. Cease use of our project.

A reply confirming the action taken would be appreciated; we will verify
promptly.

If the observations above are believed to be incorrect, please provide the
details; we are glad to review them.

## Note

Under AGPL-3.0 Section 8, if this is the first notice of violation from us
and the violation is cured within 30 days, the license is permanently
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

- [ ] 事实准确（有证据支持，非推测）
- [ ] 引用了正确条款
- [ ] 载有明确的整改期限
- [ ] 保留了发送记录与时间戳
- [ ] 不含威胁性语言
- [ ] 载有沟通渠道

## 发送后

| 时间 | 动作 |
|---|---|
| 7 天 | 若无回复，发送一次提醒 |
| 30 天 | 若未整改，升级处置（平台投诉 / 律师函） |
| 任何时候 | 若对方回复，进入协商 |

**须保留全部沟通记录**，其于将来诉讼中构成重要证据。
