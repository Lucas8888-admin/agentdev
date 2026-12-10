# 供应链安全的工程实践

本页从**安全**角度考察依赖树：攻击者的入口、拦截手段，以及事故发生时如何判断自身是否受影响。许可证视角（可用许可证范围、AGPL 义务的传播方式）见 [SBOM 实操指南](/docs/sbom-guide)、[SBOM 政策](/docs/sbom-policy) 与 [依赖引入政策](/docs/dependency-policy)，本页不重复；判定某一依赖是否合规，应参阅上述三页。

核心论点为：**AGPL 的义务沿依赖树向上传播，而依赖树同时构成攻击面**。嵌入一个 AGPL 组件时，源码提供义务随之进入；该组件的维护者账号被盗或构建流水线被投毒时，恶意代码同样随之进入。两条线索的取证对象相同，即产物中包含哪些组件、版本为何、来源何处、由谁构建。因此 SBOM 不仅是合规报表，也是事故中的定位工具，而事故响应反过来要求 SBOM 具备足够的粒度与时效性。

读者：自托管 AGPL 项目的运维人员、将 AGPL 组件嵌入产品的研发人员、负责发版与客户问卷的安全工程师。法务人员可重点参阅「来源验证与可信分发」与「自动化策略」两节。

## 四类攻击手法

| 手法 | 典型征兆 | 防护动作 |
|---|---|---|
| **typosquatting**（名称相近包） | 包名与常用包仅差一个字符：`-` 与 `_` 互换、缺少一个字母、同形字替换；repository 字段为空或指向无关仓库；README 自原包抄录；发布时间极短、下载量极低 | 依赖名应自官方文档复制，不宜手工键入；引入前核对 repository 字段与首次发布时间；以 lockfile 固定版本；对常用包维护白名单 |
| **依赖混淆**（dependency confusion） | 内网包名在公网存在同名包；CI 日志中出现「从公网 registry 下载内网包」；某内网包的版本号突然高于内网最新版 | scope 绑定私有 registry；registry 配置单值，不并列多个源；删除 `--extra-index-url`；在 CI 中断言实际解析到的 registry |
| **维护者账号接管** | 长期停更的包突然发版；维护者列表变更；新版本新增 `postinstall` / `preinstall` 脚本或与功能无关的依赖；tarball 与仓库 tag 不一致 | `npm ci --ignore-scripts` 并对确需构建脚本的包单独放行；新版本经观察期后再升级；升级 PR 须审阅 diff 与依赖树变化；关键依赖建立内部镜像或 vendoring |
| **构建投毒** | 产物哈希与本地可复现构建不一致；CI 中出现未预期的发布步骤；发布 token 权限过大、长期有效；构建日志中的 commit 与产物标注版本不一致 | 产物须由流水线生成并附 provenance；以 OIDC 短期凭据替代长期 token；构建与发布权限分离；对产物与 SBOM 签名 |

四类中仅第一类可凭人工识别。其余三类的共同点在于：**恶意行为发生于「发布」环节，源码中无法察觉**。对抗手段是使产物来源成为可验证的事实，见「来源验证与可信分发」。

## 锁定与校验

### `npm ci` 与 `npm install` 的差异

| 行为 | `npm install` | `npm ci` |
|---|---|---|
| 是否要求 lockfile 存在 | 不要求，缺失时即时解析 | 必须有，否则直接失败 |
| lockfile 与 `package.json` 不一致时 | 自动改写 lockfile | 报错退出 |
| 是否会改写 lockfile | 会 | 不会 |
| 是否会装到未锁定的版本 | 会（lockfile 缺失或过期时） | 不会 |
| 适用场景 | 本地开发、有意升级依赖 | CI、发布构建、任何可复现的场合 |

结论：**发布构建一律使用 `npm ci`**。CI 中出现 `npm install`，意味着每次构建的依赖取决于当日的 registry 状态，构建不可复现，SBOM 亦不可信。

### lockfile 里的 `integrity`

```json
{
  "packages": {
    "node_modules/lodash": {
      "version": "4.17.21",
      "integrity": "sha512-v2kDEe57lecTulaDIuNTPy3Ry4gLGJ6Z1O3vE1..."
    }
  }
}
```

`integrity` 是 tarball 的哈希（通常为 sha512），安装时校验，内容不符即失败，可阻止 registry 或镜像返回被篡改的 tarball。但其仅证明实际安装的内容与 lockfile 记录一致，并不证明 lockfile 记录的内容安全，因此 lockfile 必须纳入代码评审，不得在 CI 中被改写；由作者本人发布的恶意版本，其哈希完全一致。

### `npm audit signatures`

该命令校验的是 **registry 签名**：npm 对每个已发布的包签名，命令检查本地已安装包的签名是否有效、是否与 registry 记录一致。可发现 registry 侧被投毒或镜像返回被篡改的包；无法发现维护者账号接管，因该情形下签名完全合法。

CI 片段：

```yaml
name: build
on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read          # 构建阶段不需要写权限
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci --ignore-scripts
      - run: npm audit signatures
      - name: lockfile 不得被改写
        run: git diff --exit-code -- package-lock.json
      - run: npm test
```

两点注意事项：

- `--ignore-scripts` 会阻止需要编译的原生模块。做法是为确需构建脚本的包建立白名单，而非全局放开；全局放开等同于将四类攻击中最易实施的一条路径留给攻击者。
- `git diff --exit-code` 这一步的重要性高于其表面：它是「构建可复现」的最低成本断言。lockfile 在 CI 中发生变化，说明本次构建的输入与上次不同。

## 来源验证与可信分发

### 机制概述

npm provenance 与 Sigstore 的思路一致：使「谁构建了该产物」成为可验证的公开记录，而非一句声明。

- CI 用 OIDC 身份向签名服务申请**短期证书**，证书里绑定仓库、工作流、commit。
- 构建器对产物签名，签名连同构建元数据写入**透明日志**（append-only，任何人可查）。
- registry 保存这份 attestation；发布方用 `npm publish --provenance`（需 `id-token: write` 权限）。

关键边界：provenance 证明「该 tarball 由某一工作流的某一 commit 构建」，**并不证明代码无恶意**。其价值在于将信任范围由包作者的可信度收窄至该 commit 与相应工作流的权限：实施构建投毒须先修改 commit 或修改工作流，两者均会留痕。

### 下游方的验证方式

分发 AGPL 项目的产物时，客户面临同样的问题。可落地的做法如下：

1. 每个 release 附 SBOM，并对 SBOM 和产物签名（做法见 [SBOM 的生产与消费](/docs/sbom-operations)）。
2. 发布说明中给出验证命令，而非仅写明「已签名」。
3. 产物由 CI 生成并附 provenance，客户可使用 `gh attestation verify` 或 `cosign verify-attestation` 自行核对。

此点与 AGPL 直接相关：AGPL-3.0 §6 要求向接收者提供对应源码。交付自行构建的二进制或镜像时，「对应」须有可验证的载体；签名与 provenance 使客户能够确认所持产物来自公开发布的那份源码，而非某台开发机上的临时构建。

```bash
# 发布侧：签名 SBOM 与产物
cosign sign-blob --yes sbom.json --bundle sbom.json.bundle
cosign sign-blob --yes app-1.2.3.tar.gz --bundle app-1.2.3.tar.gz.bundle

# 消费侧：用发布者的身份约束验证，而不是只验「签名有效」
cosign verify-blob sbom.json \
  --bundle sbom.json.bundle \
  --certificate-identity-regexp 'https://github.com/<org>/<repo>/.github/workflows/.*' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

`--certificate-identity-regexp` 这一步不可省略：仅验证「签名有效」，等同于接受任何人的任何签名。

## SLSA 等级与投入

SLSA 描述构建环节的保证强度。下表按 Build Track 归纳：

| 等级 | 要求 | 能防什么 | 落地成本 | 什么项目值得做 |
|---|---|---|---|---|
| **L1** | 构建脚本化、有构建元数据（provenance 未签名） | 手工构建、来源无法说明 | 低：将构建写入 CI | 所有对外发版的项目 |
| **L2** | 托管构建平台 + 签名 provenance | 构建完成后的产物替换 | 中：托管 CI + OIDC 身份 | 存在下游依赖其产物的项目 |
| **L3** | 加固的构建平台，构建过程不能被项目自身篡改 | 构建过程中被篡改 | 较高：权限隔离、环境受控、审批链路 | 被广泛分发的库、基础镜像、受监管行业的交付物 |
| **L4** | 双人评审 + 密闭构建（构建时无网络）+ 可复现 | 内部人员单点作恶 | 高：依赖 vendoring、可复现构建的长期调试 | 少数高价值项目 |

一项须予明确的事实：**SLSA 1.0 的 Build Track 仅定义至 L3**，L4（双人评审、密闭、可复现）来自更早的规范草案。具体定义以 [slsa.dev](https://slsa.dev) 为准，不宜将两套等级混用。

投入建议：

- 对外分发二进制或镜像的自托管项目：**L2 是性价比拐点**，签名 provenance 一次配置长期有效。
- 仅提供 SaaS、不对外分发产物：L1 加内部制品签名即可，重点应置于部署侧的凭据管理。
- 被大量下游依赖的库：L3 值得投入，因下游会将其保证作为自身的保证继续向上传递。

## 私有 registry 与依赖混淆防护

机制：解析依赖时，若同名包在多个 registry 均存在，通常取版本号较高者。内网包名一旦在公网被抢注且版本号更高，公网版本即被选中，攻击者无须任何凭据。

防护由三件事组成：**scope 绑定、registry 单值、CI 断言**。

```ini
# .npmrc —— 提交进仓库
registry=https://registry.npmjs.org/
@corp:registry=https://npm.corp.internal/
strict-ssl=true
//npm.corp.internal/:_authToken=${NPM_TOKEN}
```

- `@corp` 绑定到内网 registry 后，公网上的同名 scope 包不会被解析到。**前提是所有内网包均带 scope**；无 scope 的历史遗留包必须迁移，否则该防护对其无效。
- `registry` 仅写一个值。不得在配置 `@corp:registry` 的同时允许内网包经公网兜底。
- `_authToken` 经环境变量注入，不得写入仓库。

Python 侧的同类风险更大，因 `--extra-index-url` 会使两个源同时参与解析：

```ini
# pip.conf
[global]
index-url = https://pypi.corp.internal/simple
```

如需镜像公网包，应由内部源承担代理或缓存职能，而非在客户端并列两个源。

CI 中的断言（用于防止配置漂移）：

```bash
npm config get @corp:registry
# 期望输出内网地址；不等于就退出
```

## 依赖最小化

每增加一个依赖，即同时承担一份许可证义务、一份漏洞跟踪清单与一份维护风险。三者均为长期负担，而收益通常是一次性的。

| 成本项 | 具体是什么 | 什么时候显著 |
|---|---|---|
| 许可证审查 | 新依赖本身及其全部传递依赖的许可证 | 出现 copyleft 或 `NOASSERTION` 时 |
| 漏洞暴露面 | 每个组件都是一份需要长期跟踪的漏洞清单 | 传递依赖数量达到数十个以上时 |
| 维护风险 | 上游停更、账号被接管、破坏性变更 | 单维护者、无固定发布节奏 |
| 构建与供应链 | lockfile 体积、构建时长、需要审计的安装脚本 | 含 `postinstall` 的包 |

决策表：

| 情况 | 结论 |
|---|---|
| 标准库可满足 | 不引入依赖 |
| 现有依赖已经能做 | 不新增 |
| 五十行以内可正确实现，且可编写测试 | 自研 |
| 单一职责、无传递依赖、维护活跃 | 可引入 |
| 引入数十个传递依赖 | 须经架构评审，说明不采用轻量替代方案的理由 |
| 功能可用纯 JS 实现，但包附带原生构建脚本 | 替换 |
| 包已归档或无维护者 | 仅在具备自行维护能力时引入 |

## 自动化策略

自动更新可缩短「漏洞公布至修复上线」的时间，其风险在于将行为变更混入构建。策略按更新类型分级：

| 更新类型 | 自动化程度 | 前置条件 |
|---|---|---|
| patch（安全修复） | 自动合并 | 测试覆盖该依赖路径、非 major、lockfile 无冲突 |
| patch（普通） | 自动合并或每周批量 | 同上，且发布已过观察期 |
| minor | 人工评审 | 查阅 changelog 是否含行为变更、是否新增依赖 |
| major | 排期 | 单独 PR、独立回归、有回滚方案 |
| 新增传递依赖的更新 | 人工 | 审阅依赖树变化，必要时经依赖引入评审 |
| 仅改 lockfile 的批量更新 | 人工 | 拆小批量，便于定位回归 |

Renovate 最小配置，重点为观察期与分级：

```json
{
  "extends": ["config:recommended"],
  "minimumReleaseAge": "3 days",
  "packageRules": [
    { "matchUpdateTypes": ["patch"], "automerge": true },
    { "matchUpdateTypes": ["minor", "major"], "automerge": false }
  ]
}
```

`minimumReleaseAge` 是成本最低的账号接管缓解手段：被接管的账号发布恶意版本后通常很快被发现并撤下，延迟数日再升级可避开大部分暴露窗口。该措施不替代签名校验，两者互补。

### 反模式

- **为消除告警而升级**。`npm audit fix --force` 会将 major 版本升级，回归风险常大于告警本身。正确顺序为先判断漏洞路径是否可达（见 [SBOM 的生产与消费](/docs/sbom-operations) 的 VEX 一节），可达则升级，不可达则记录判定。
- **一次性合并所有 bot PR**。多个行为变更混入同一构建，出现问题后无法二分定位。
- **长期保留数十个未合并的更新 PR**。真正的安全更新将被噪音淹没。
- **仅在出现 CVE 告警时检查依赖树**。投毒类事件通常没有 CVE 编号。

## 检查清单

- [ ] 发布构建使用 `npm ci`（或等价的锁定安装），CI 中不出现 `npm install`
- [ ] lockfile 已入库，且 CI 断言构建后 lockfile 未被改写
- [ ] 不需要构建脚本时启用 `--ignore-scripts`，需要时用白名单逐个放行
- [ ] `npm audit signatures`（或等价校验）在构建流程中执行
- [ ] 内网包全部带 scope，scope 绑定私有 registry，`.npmrc` 入库且不含明文 token
- [ ] Python 侧只用单一 `index-url`，不存在 `--extra-index-url`；CI 断言实际解析到的 registry
- [ ] 发布产物由流水线生成，附 provenance，并对产物与 SBOM 签名
- [ ] 发布说明给出下游可执行的验证命令，含身份约束，而非仅验证「签名有效」
- [ ] 依赖更新按 patch / minor / major 分级，patch 自动合并前有测试门禁
- [ ] 设置了新版本观察期，关键依赖有内部镜像或 vendoring，上游消失时仍可构建
- [ ] 每次新增依赖都同时更新 SBOM 与许可证判定记录

相关阅读：[SBOM 的生产与消费](/docs/sbom-operations)、[依赖引入政策](/docs/dependency-policy)、[漏洞响应手册](/docs/cve-response-playbook)、[供应商管理](/docs/vendor-management)、[安全与隐私检查清单](/docs/security-privacy-checklist)。
