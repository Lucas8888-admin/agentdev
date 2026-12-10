# SBOM 的生产与消费

一句话定位：SBOM 是**许可证合规与漏洞响应的共同底座**，但两份用途对字段的要求并不相同——许可证判定要 `license` 字段（最好是 SPDX 标识符），漏洞匹配要 `purl` 加精确版本。同一份文件同时满足两者是可行的，前提是生成时就知道下游要拿它做什么。

本页讲「怎么产出一份能被消费的 SBOM，以及消费方到底需要什么」。生成工具的基础用法、字段最低要求、归档期限在 [SBOM 实操指南](/docs/sbom-guide) 与 [SBOM 政策](/docs/sbom-policy) 里已经写过，本页不重复；供应链攻击面（投毒、混淆、账号接管）在 [供应链安全的工程实践](/docs/supply-chain-security)。三页的分工是：那两页定标准，这一页解决「标准落地之后，文件怎么流动」。

读者：负责发布流水线的工程师、要拿 SBOM 回答客户问卷和监管报送的合规人员、以及被要求「提供 SBOM」时不知道该给哪个版本的人。

## 两种格式的分工

| 维度 | SPDX | CycloneDX |
|---|---|---|
| 归属与定位 | Linux Foundation，ISO/IEC 5962 国际标准，偏**合规与法务** | OWASP 项目，偏**安全与供应链** |
| 序列化形式 | JSON、YAML、tag-value、RDF | JSON、XML、protobuf |
| 许可证表达力 | 强。有 `licenseConcluded` 与 `licenseDeclared` 之分，支持 SPDX 许可证表达式（`AND`/`OR`/`WITH`），可为非标准许可证挂 `hasExtractedLicensingInfos` | 够用。`licenses` 支持 id 与 expression，但语义比 SPDX 简 |
| 安全生态支持 | 可用，但漏洞平台、镜像扫描器默认输出更多是 CycloneDX | 强。主流扫描器、依赖跟踪平台、VEX 表达都以它为一等公民 |
| 工具链成熟度 | 生成工具齐全，消费侧（尤其漏洞匹配）偏弱 | 生成与消费都齐全，容器与 CI 集成最顺 |
| 选型建议 | 合同或监管明确要求 ISO 标准、需要严格的许可证结论时 | 默认选它；既要合规又要漏洞响应时也选它 |

实务建议：**以 CycloneDX 为主，需要时再产出 SPDX**。两者都从同一份依赖事实生成，转换成本低；真正的成本在「依赖事实本身不全」，换格式救不了。

一个容易踩的坑：SPDX 里 `licenseConcluded`（你判定的结论）和 `licenseDeclared`（组件声明的许可证）可能不同。审计时看前者，尽调时两个都要看——差异本身就是风险信号。

## 生成：工具、参数与运行时边界

### 两条命令

```bash
# syft：单二进制，覆盖多语言、容器镜像与文件系统
syft dir:. -o cyclonedx-json=sbom.cdx.json
syft registry:ghcr.io/org/app:1.2.3 -o spdx-json=sbom.spdx.json
syft dir:. -o table            # 人眼核对用

# cdxgen：CycloneDX 官方方向，按语言深度解析
cdxgen -o sbom.cdx.json --spec-version 1.6
cdxgen -t python -o sbom-py.cdx.json
```

选型经验：**产物是容器镜像时优先 syft**（直接扫镜像层，拿到的是真正分发的东西）；**需要按语言解析依赖树细节时用 cdxgen**（它对包管理器的解析更细）。两者都跑一遍再比对差异，是发现「SBOM 与实际不符」的有效手段。

### 只包含运行时依赖

SBOM 的用途决定了它该包含什么：

| 产物类型 | 应包含 | 不应包含 |
|---|---|---|
| 对外分发的二进制或镜像 | 运行时依赖 + 系统库 | 测试框架、构建工具、lint |
| 源码包（AGPL 分发义务） | 构建该产物所需的全部依赖 | 可省略，但需说明 |
| SaaS 部署实例 | 实际部署的镜像依赖 | 开发机上的额外工具 |

做法上不要靠「生成后过滤」——过滤规则会漂移，而且你无法证明被过滤掉的组件真的不在产物里。正确做法是让安装阶段就只装运行时依赖，再从产物生成：

```bash
npm ci --omit=dev
syft dir:. -o cyclonedx-json=sbom-runtime.cdx.json
```

Java 用 `cyclonedx-maven-plugin` 的 `includeScope` 设为 `runtime`；Go 的依赖信息编译进二进制，直接从产物扫即可；Python 扫虚拟环境而不是源码目录。开发依赖另存一份供内部审计，但**不要**混进对外交付的那份。

## 签名与分发

### 为什么必须签名

SBOM 的价值在于「它是可信的事实来源」。一份没签名的 JSON 放在 release 附件里，下游无法区分三种情况：这是你生成的、这是别人伪造后上传的、这是你三个月前生成后忘了更新的。三种情况在尽调和事故响应里的后果完全不同。

签名把「文件内容」和「发布者身份」绑在一起，使下游可以回答「这份清单确实出自这个仓库的这条流水线」。

```bash
# 独立文件：签 SBOM 与产物本身
cosign sign-blob --yes sbom.cdx.json --bundle sbom.cdx.json.bundle

# 容器镜像：把 SBOM 作为 attestation 附加到镜像 digest 上
cosign attest --yes --predicate sbom.cdx.json --type cyclonedx \
  ghcr.io/org/app@sha256:<digest>

# 下游验证：约束签名者身份，而不是只验签名有效
cosign verify-attestation --type cyclonedx \
  --certificate-identity-regexp 'https://github.com/<org>/<repo>/.github/workflows/.*' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  ghcr.io/org/app@sha256:<digest>
```

三个细节决定签名有没有意义：

- **绑 digest，不绑 tag**。`app:1.2.3` 这个 tag 可以被重新推送指向另一个镜像，digest 不会。
- **验证时必须带身份约束**。只验「签名有效」等于接受任何人签的任何东西。
- **签名与 SBOM 一起归档**。只存 SBOM 不存 bundle，三年后没人能证明它的来源。

分发方式按接收方分：客户和监管走 release 附件（`gh release upload v1.2.3 sbom.cdx.json sbom.cdx.json.bundle`）；部署侧走镜像 attestation；内部平台走制品库的元数据字段。

## 消费场景决定字段子集

同一份 SBOM 被五个地方用，各自只看其中一部分。生成时字段缺失，消费端就会静默降级——通常降级成「按包名模糊匹配」，然后给你一堆假阳性。

| 场景 | 需要的字段子集 | 缺了会怎样 |
|---|---|---|
| 漏洞匹配 | `purl` + 精确 `version` + 依赖关系 | 只能按名字匹配，同名不同生态的包互相污染，误报率飙升 |
| 许可证扫描 | `license`（SPDX id 或 expression）+ 直接/传递关系 | 无法判断义务传播路径，只能一刀切禁用 |
| 并购尽调 | 全量组件 + 许可证 + 来源 + 时间戳 + 签名 | 无法证明清单与标的资产对应，尽调结论不可用 |
| 客户问卷 | 组件清单 + 版本 + 许可证 + 已知漏洞的处置说明 | 只能手工填 Excel，与 SBOM 不一致，答一次编一次 |
| 监管报送 | 指定格式与版本 + 唯一标识 + 签名 | 格式不被受理，退回重做 |

两个实践要点：

- **客户问卷应从 SBOM 生成，而不是手工填**。手工填的问卷三个月后必然和实际不符，而且没人能证明当时填的是对的。
- **监管报送前先确认格式版本**。SPDX 与 CycloneDX 都有版本差异，报送方通常指定到具体版本号，生成时用 `--spec-version` 或对应参数锁定，不要用工具默认值。

## SBOM 的保质期

构建时生成的 SBOM 描述的是「构建那一刻的输入」。三个月后它开始失真，原因有四类，且互相独立：

| 失真原因 | 具体表现 | 应对 |
|---|---|---|
| 新的漏洞被公布 | SBOM 没变，但它指向的组件现在有已知漏洞 | 保留 SBOM，**重跑匹配**，不要重生成 |
| 基础镜像 tag 漂移 | `node:22` 指向了新 digest，实际内容与构建时不同 | 镜像引用写 digest，不写 tag |
| 无 lockfile 导致的版本漂移 | 同一份源码今天构建出不同依赖 | 锁定安装 + 断言 lockfile 未变 |
| 上游撤回或重发版本 | 同一版本号的 tarball 内容变了 | 记录 `integrity` 哈希，校验不通过就告警 |

关键区分：**SBOM 是历史事实，漏洞匹配结果是当下的判断**。前者不该改，后者必须定期刷新。很多团队把这两件事搞混，结果是每次 CVE 爆发都重新生成 SBOM——既慢又丢掉了「当时到底装了什么」的证据。

落地的实践是「两个一份」：

- **每个 release 一份**：与产物一起归档，不可变，附签名，用于事后追溯与尽调。
- **每个镜像一份**：按 digest 生成并附加为 attestation，用于运行时与部署侧的持续匹配。

再加一条：保留每次匹配的输入（用了哪个漏洞库、哪个时间点），否则三个月后你无法解释「当时为什么判定不受影响」。

## VEX：把「存在」与「可达」分开

VEX（Vulnerability Exploitability eXchange）回答的不是「这个组件有没有漏洞」，而是「**这个漏洞在本产品里能不能被利用**」。

常见误解必须先拆掉：

- **VEX 不是「说没漏洞」**。它不修改 CVE 记录，也不改变组件版本，只声明本产品对该漏洞的判定。
- **VEX 不是永久豁免**。版本一变、配置一变，判定就要重做。
- **VEX 不是自我声明可信**。外部审计会要求你给出判定依据，没有依据的 `not_affected` 等同于没写。

判定「不可达」的三种依据，按可信度排序：

| 依据 | 说明 | 需要什么证据 |
|---|---|---|
| 组件不在产物中 | 只在测试或构建期引入；被 tree-shaking 或链接器剔除；运行时未加载 | 产物扫描结果 + 构建配置 |
| 脆弱代码路径不可达 | 该函数未被任何调用路径触及；依赖的功能开关未启用 | 调用图分析、动态验证、代码审查记录 |
| 攻击者无法控制输入 | 输入来自可信内部源；运行环境无网络；编译时未启用该特性 | 部署配置、网络策略、编译参数 |

对应到 VEX 的状态字段，`not_affected` 必须配一个理由（组件不存在、脆弱代码不存在、代码不在执行路径上、攻击者无法控制、已有缓解措施），`under_investigation` 是诚实但临时的状态，`fixed` 表示已升级或已打补丁。

实践建议：**只对真正被问到的漏洞写 VEX**。为几百个 CVE 批量生成 `not_affected` 既不省事也不可信，反而会在审计时被逐条追问。VEX 的正确用法是把「我们评估过」这件事留下记录，而不是把告警数字清零。

## CI 集成

把生成、签名、附加到 release 串起来，最小可用版本：

```yaml
name: release-artifacts
# 镜像已推送后手动触发，输入 tag 与 digest
on:
  workflow_dispatch:
    inputs:
      tag:
        required: true
      digest:
        required: true

jobs:
  sbom:
    runs-on: ubuntu-latest
    permissions:
      contents: write      # 上传 release 附件
      id-token: write      # Sigstore 无钥签名
      attestations: write
      packages: write
    steps:
      - uses: actions/checkout@v4

      - name: 安装 syft
        uses: anchore/sbom-action/download-syft@v0

      - name: 生成 SBOM（从产物，不从源码目录）
        run: |
          syft registry:ghcr.io/${{ github.repository }}@${{ inputs.digest }} \
            -o cyclonedx-json=sbom.cdx.json -q
          jq -e '.components | length > 0' sbom.cdx.json

      - name: 校验最低字段
        run: |
          # 没有 purl、或版本是范围表达式的，直接失败
          if jq -r '.components[]? | select(.purl == null) | .name' sbom.cdx.json | grep -q .; then
            echo "组件缺少 purl"; exit 1
          fi
          if jq -r '.components[]?.version // empty' sbom.cdx.json | grep -qE '[\^~><*]'; then
            echo "版本含范围表达式"; exit 1
          fi

      - name: 签名
        run: cosign sign-blob --yes sbom.cdx.json --bundle sbom.cdx.json.bundle

      - name: 附加到 release
        run: gh release upload "${{ inputs.tag }}" \
               sbom.cdx.json sbom.cdx.json.bundle --clobber
```

三个设计选择值得说明：

- **门禁放在字段上，不放在组件数量上**。「组件数 > 0」只能发现彻底失败，「有 purl 且版本精确」才能保证下游可用。
- **签名放在同一个 job 里**，紧接生成之后。跨 job 传递文件会引入「签名的是不是生成的那份」这个新问题。
- **失败即阻断发布**。SBOM 生成失败时允许发布，等于承认这份清单可有可无。

## 失败模式与检查清单

| 失败模式 | 表现 | 根因 | 修法 |
|---|---|---|---|
| 只生成不消费 | 每年产出一堆 JSON，从没人打开过 | 生成被当成合规动作而非工程输入 | 把漏洞匹配接进流程，让 SBOM 有下游 |
| 粒度太粗 | 只有顶层依赖，或整个依赖树被折叠成一个组件 | 从源码目录扫、工具配置错 | 从产物生成，校验组件数量与依赖关系 |
| 版本漂移 | 版本写成 `^1.2.0`，或镜像用 tag 引用 | 未锁定安装、未绑 digest | `npm ci`、镜像写 digest、CI 断言 lockfile |
| 没有 purl | 只有名字和版本 | 工具版本旧或字段被裁掉 | 生成后校验，缺 purl 直接失败 |
| 没有签名 | 裸 JSON 挂在 release 上 | 认为「内网不需要」 | 无钥签名成本极低，没有理由不做 |
| 与实际产物不符 | SBOM 里有测试依赖，产物里没有 | 生成时点错误 | 只从产物生成；开发依赖另存 |
| 过期未更新 | 清单停留在半年前 | 只在发版时跑，发版不频繁 | 每次构建生成，按 digest 归档 |

检查清单：

- [ ] SBOM 从**产物**生成（镜像 digest、二进制、固件），不是从源码目录
- [ ] 每个组件都有 `purl` 与精确 `version`，无范围表达式
- [ ] 传递依赖完整，系统库不遗漏
- [ ] 许可证字段无 `NOASSERTION`，或已有逐项查明记录
- [ ] 每个 release 一份 SBOM，与产物一同归档，保存期覆盖产品生命周期
- [ ] 每个镜像按 digest 一份 SBOM，附加为 attestation
- [ ] SBOM 与产物均已签名，签名 bundle 一并归档
- [ ] 发布说明给出验证命令，含身份约束
- [ ] CI 中有字段门禁，缺 purl 或缺版本即失败
- [ ] 有定期重跑漏洞匹配的机制，并记录所用漏洞库与时间点
- [ ] 对已判定不可达的漏洞留有 VEX 或等价判定记录，且随版本重评

相关阅读：[SBOM 实操指南](/docs/sbom-guide)、[SBOM 政策](/docs/sbom-policy)、[供应链安全的工程实践](/docs/supply-chain-security)、[漏洞响应手册](/docs/cve-response-playbook)、[供应商管理](/docs/vendor-management)。
