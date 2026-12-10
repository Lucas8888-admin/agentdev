# SBOM 的生产与消费

定位：SBOM 是**许可证合规与漏洞响应的共同基础**，但两类用途对字段的要求并不相同。许可证判定需要 `license` 字段（宜采用 SPDX 标识符），漏洞匹配需要 `purl` 与精确版本。同一份文件同时满足两者是可行的，前提是生成时即已明确下游用途。

本页说明如何产出一份可被消费的 SBOM，以及消费方对字段的实际要求。生成工具的基础用法、字段最低要求与归档期限见 [SBOM 实操指南](/docs/sbom-guide) 与 [SBOM 政策](/docs/sbom-policy)，本页不重复；供应链攻击面（投毒、混淆、账号接管）见 [供应链安全的工程实践](/docs/supply-chain-security)。三页的分工为：前两页确定标准，本页解决标准落地之后的文件流转问题。

读者：负责发布流水线的工程师、依据 SBOM 回答客户问卷与监管报送的合规人员，以及被要求「提供 SBOM」而难以确定交付版本的相关人员。

## 两种格式的分工

| 维度 | SPDX | CycloneDX |
|---|---|---|
| 归属与定位 | Linux Foundation，ISO/IEC 5962 国际标准，偏**合规与法务** | OWASP 项目，偏**安全与供应链** |
| 序列化形式 | JSON、YAML、tag-value、RDF | JSON、XML、protobuf |
| 许可证表达力 | 强。有 `licenseConcluded` 与 `licenseDeclared` 之分，支持 SPDX 许可证表达式（`AND`/`OR`/`WITH`），可为非标准许可证挂 `hasExtractedLicensingInfos` | 基本够用。`licenses` 支持 id 与 expression，语义较 SPDX 简 |
| 安全生态支持 | 可用，但漏洞平台与镜像扫描器的默认输出多为 CycloneDX | 强。主流扫描器、依赖跟踪平台与 VEX 表达均以其为首要格式 |
| 工具链成熟度 | 生成工具齐全，消费侧（尤其漏洞匹配）偏弱 | 生成与消费均齐全，容器与 CI 集成最为顺畅 |
| 选型建议 | 合同或监管明确要求 ISO 标准，或需要严格许可证结论时 | 默认选择；兼需合规与漏洞响应时亦选择 |

实务建议：**以 CycloneDX 为主，需要时另行产出 SPDX**。两者均从同一份依赖事实生成，转换成本较低；真正的成本在于依赖事实本身不完整，更换格式无法弥补。

常见问题：SPDX 中 `licenseConcluded`（判定结论）与 `licenseDeclared`（组件声明的许可证）可能不同。审计时以前者为准，尽调时两者均须查看，差异本身即为风险信号。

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

选型经验：**产物为容器镜像时优先选用 syft**（直接扫描镜像层，所获取的内容即实际分发的对象）；**需要按语言解析依赖树细节时选用 cdxgen**（其对包管理器的解析更为细致）。两者均执行一次并比对差异，是发现「SBOM 与实际不符」的有效手段。

### 只包含运行时依赖

SBOM 的用途决定其内容范围：

| 产物类型 | 应包含 | 不应包含 |
|---|---|---|
| 对外分发的二进制或镜像 | 运行时依赖 + 系统库 | 测试框架、构建工具、lint |
| 源码包（AGPL 分发义务） | 构建该产物所需的全部依赖 | 可省略，但需说明 |
| SaaS 部署实例 | 实际部署的镜像依赖 | 开发机上的额外工具 |

实现上不宜依赖「生成后过滤」：过滤规则会漂移，且无法证明被过滤的组件不在产物中。正确做法是在安装阶段即只安装运行时依赖，再从产物生成：

```bash
npm ci --omit=dev
syft dir:. -o cyclonedx-json=sbom-runtime.cdx.json
```

Java 应将 `cyclonedx-maven-plugin` 的 `includeScope` 设为 `runtime`；Go 的依赖信息编译进二进制，直接从产物扫描即可；Python 应扫描虚拟环境而非源码目录。开发依赖另行保存一份供内部审计，**不得**混入对外交付的那份。

## 签名与分发

### 签名的必要性

SBOM 的价值在于其作为可信事实来源的地位。未签名的 JSON 置于 release 附件中，下游无法区分三种情形：由本方生成、由他人伪造后上传、三个月前生成后未更新。三种情形在尽调与事故响应中的后果完全不同。

签名将文件内容与发布者身份绑定，使下游能够确认该清单出自本仓库的这条流水线。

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

三个细节决定签名是否具备实际意义：

- **绑定 digest，不绑定 tag**。`app:1.2.3` 这一 tag 可被重新推送并指向另一镜像，digest 则不会。
- **验证时必须携带身份约束**。仅验证「签名有效」，等同于接受任何人的任何签名。
- **签名与 SBOM 一并归档**。仅保存 SBOM 而不保存 bundle，三年后将无法证明其来源。

分发方式按接收方区分：客户与监管方通过 release 附件交付（`gh release upload v1.2.3 sbom.cdx.json sbom.cdx.json.bundle`）；部署侧通过镜像 attestation；内部平台通过制品库的元数据字段。

## 消费场景决定字段子集

同一份 SBOM 由五个场景使用，各场景仅关注其中一部分字段。生成时字段缺失，消费端将静默降级，通常降级为按包名模糊匹配，并产生大量假阳性。

| 场景 | 需要的字段子集 | 缺了会怎样 |
|---|---|---|
| 漏洞匹配 | `purl` + 精确 `version` + 依赖关系 | 只能按名称匹配，同名不同生态的包相互污染，误报率显著上升 |
| 许可证扫描 | `license`（SPDX id 或 expression）+ 直接/传递关系 | 无法判断义务传播路径，只能整体禁用 |
| 并购尽调 | 全量组件 + 许可证 + 来源 + 时间戳 + 签名 | 无法证明清单与标的资产对应，尽调结论不可用 |
| 客户问卷 | 组件清单 + 版本 + 许可证 + 已知漏洞的处置说明 | 只能手工填写 Excel，与 SBOM 不一致，每次答复口径不同 |
| 监管报送 | 指定格式与版本 + 唯一标识 + 签名 | 格式不被受理，退回重做 |

两个实践要点：

- **客户问卷应由 SBOM 生成，不宜手工填写**。手工填写的问卷三个月后必然与实际不符，且无法证明当时填写内容的准确性。
- **监管报送前应先确认格式版本**。SPDX 与 CycloneDX 均存在版本差异，报送方通常指定具体版本号，生成时应以 `--spec-version` 或对应参数锁定，不得使用工具默认值。

## SBOM 的保质期

构建时生成的 SBOM 描述的是构建时刻的输入。三个月后其准确性开始下降，原因分为四类，且相互独立：

| 失真原因 | 具体表现 | 应对 |
|---|---|---|
| 新的漏洞被公布 | SBOM 没变，但它指向的组件现在有已知漏洞 | 保留 SBOM，**重跑匹配**，不重新生成 |
| 基础镜像 tag 漂移 | `node:22` 指向了新 digest，实际内容与构建时不同 | 镜像引用写 digest，不写 tag |
| 无 lockfile 导致的版本漂移 | 同一份源码今天构建出不同依赖 | 锁定安装 + 断言 lockfile 未变 |
| 上游撤回或重发版本 | 同一版本号的 tarball 内容变了 | 记录 `integrity` 哈希，校验不通过即告警 |

关键区分：**SBOM 是历史事实，漏洞匹配结果是当下的判断**。前者不应修改，后者必须定期刷新。将两者混淆的常见后果是每次 CVE 爆发均重新生成 SBOM，既耗时，又丢失了当时实际安装内容的证据。

落地实践为「两个一份」：

- **每个 release 一份**：与产物一并归档，不可变，附签名，用于事后追溯与尽调。
- **每个镜像一份**：按 digest 生成并附加为 attestation，用于运行时与部署侧的持续匹配。

另需保留每次匹配的输入（所用漏洞库与时间点），否则三个月后无法说明当时判定不受影响的依据。

## VEX：「存在」与「可达」的区分

VEX（Vulnerability Exploitability eXchange）回答的问题不是组件是否存在漏洞，而是**该漏洞在本产品中是否可被利用**。

须先澄清三类常见误解：

- **VEX 并非声明不存在漏洞**。它不修改 CVE 记录，也不改变组件版本，仅声明本产品对该漏洞的判定。
- **VEX 并非永久豁免**。版本或配置发生变化时，判定须重做。
- **VEX 的可信度不来自自我声明**。外部审计要求提供判定依据，缺乏依据的 `not_affected` 等同于未作声明。

判定「不可达」的三种依据，按可信度排序如下：

| 依据 | 说明 | 需要什么证据 |
|---|---|---|
| 组件不在产物中 | 只在测试或构建期引入；被 tree-shaking 或链接器剔除；运行时未加载 | 产物扫描结果 + 构建配置 |
| 脆弱代码路径不可达 | 该函数未被任何调用路径触及；依赖的功能开关未启用 | 调用图分析、动态验证、代码审查记录 |
| 攻击者无法控制输入 | 输入来自可信内部源；运行环境无网络；编译时未启用该特性 | 部署配置、网络策略、编译参数 |

对应 VEX 的状态字段，`not_affected` 必须附带理由（组件不存在、脆弱代码不存在、代码不在执行路径上、攻击者无法控制、已有缓解措施）；`under_investigation` 表示如实但临时的状态；`fixed` 表示已升级或已打补丁。

实践建议：**仅对实际被询问的漏洞编写 VEX**。为数百个 CVE 批量生成 `not_affected` 既不能减少工作量，也不具备可信度，反而会在审计中被逐条追问。VEX 的正确用法是记录评估过程，而非将告警数量清零。

## CI 集成

将生成、签名与附加到 release 三个环节串联，最小可用版本如下：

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

三个设计选择说明如下：

- **门禁设置于字段层面，而非组件数量层面**。「组件数 > 0」仅能发现彻底失败，「有 purl 且版本精确」才能保证下游可用。
- **签名置于同一 job 内**，紧接生成之后。跨 job 传递文件会引入「所签文件是否为生成的那份」这一新问题。
- **失败即阻断发布**。SBOM 生成失败仍允许发布，等同于承认该清单并非必需。

## 失败模式与检查清单

| 失败模式 | 表现 | 根因 | 修法 |
|---|---|---|---|
| 只生成不消费 | 每年产出大量 JSON，无人查阅 | 生成被视为合规动作而非工程输入 | 将漏洞匹配接入流程，使 SBOM 具备下游 |
| 粒度太粗 | 仅含顶层依赖，或整个依赖树被折叠为一个组件 | 从源码目录扫描、工具配置错误 | 从产物生成，校验组件数量与依赖关系 |
| 版本漂移 | 版本写成 `^1.2.0`，或镜像用 tag 引用 | 未锁定安装、未绑 digest | `npm ci`、镜像写 digest、CI 断言 lockfile |
| 没有 purl | 仅有名称与版本 | 工具版本过旧或字段被裁剪 | 生成后校验，缺 purl 即失败 |
| 没有签名 | 未签名 JSON 直接置于 release | 误认为内网场景无需签名 | 无钥签名成本极低，无理由省略 |
| 与实际产物不符 | SBOM 含测试依赖，产物中不存在 | 生成时点错误 | 仅从产物生成；开发依赖另存 |
| 过期未更新 | 清单停留在半年前 | 仅在发版时执行，发版频率低 | 每次构建生成，按 digest 归档 |

检查清单：

- [ ] SBOM 从**产物**生成（镜像 digest、二进制、固件），而非源码目录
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
