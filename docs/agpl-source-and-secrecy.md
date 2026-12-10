# 源码义务与保密的边界

本文处理一项具体且颇为棘手的问题：用户或客户援引 AGPL §13 要求提供源代码时，归档中应放入哪些内容。放入过少构成违约，放入过多构成事故，而事故往往比违约发生得更快、代价更高。

本文为整个专题中风险最高的一篇。原因不在法条难以理解，而在**履行义务的动作与引发泄露事故的动作系同一动作**：将一批文件打包交付。团队通常在合规压力下仓促执行，跳过剥离环节，数周后方发现某个测试环境的后台账号仍留在归档之中。

读者为负责实际执行的人员：SaaS 运维、发布工程师，以及被要求确认交付方式是否可行的法务人员。

## §13 的准确要求

条文原文的关键句（AGPL-3.0 §13 第一段）：

> Notwithstanding any other provision of this License, if you modify the Program, your modified version must prominently offer all users interacting with it remotely through a computer network (if your version supports such interaction) an opportunity to receive the Corresponding Source of your version by providing access to the Corresponding Source from a network server at no charge, through some standard or customary means of facilitating copying of software.

分解而言，四个要件缺一不可：

| 要件 | 原文关键词 | 实务含义 |
|---|---|---|
| 触发条件一 | `if you modify the Program` | 未修改的版本不因 §13 产生新义务；一旦改过即触发 |
| 触发条件二 | `supports such interaction` | 版本支持网络远程交互（SaaS 几乎必然满足） |
| 义务对象 | `all users interacting with it remotely` | 为「用户」，非「全世界」，亦非「付费客户」 |
| 义务内容 | `opportunity to receive the Corresponding Source` | 提供「获得的机会」，不必主动推送 |
| 方式限制 | `prominently`、`at no charge`、`standard or customary means` | 显著、免费、使用常规复制手段 |

三项易被读漏之处：

- **义务对象为「所有远程交互的用户」。** 非「所有客户」，亦非「提出申请并通过审核者」。任何能够与相应实例交互的人，均属该集合。
- **「提供机会」不等于「公开发布」。** 法条未要求将源码置于公网首页。但用户取得源码后，依 §10 自动获得再分发权，故无法通过合同阻止其继续流出。所谓「仅向用户提供、不向外传播」在实践中不成立。
- **修改声明为另一项义务。** §5a 要求修改过的作品带有显著声明并注明日期。该项与 §13 并列，不因仅提供 SaaS 而免除。

另须注意 §13 第二段：若将受 GPLv3 覆盖的作品链接或合并进来，对应源码须包含该部分。混合 GPLv3 组件的项目常遗漏此项。

## 必须提供与不得提供

下表为本文的核心对照表。左侧为不可省略的内容，右侧为绝对不得纳入的内容；须注意右侧并非「可以不提」，而是「不得提供」。

| 内容 | 结论 | 说明 |
|---|---|---|
| 修改后的完整源码（含自研部分） | 必须 | 义务对象为「your version」，非上游版本 |
| 构建脚本、编译与安装说明 | 必须 | 定义明确包含 "scripts to control those activities" |
| 接口定义文件（IDL、`.proto`、类型声明） | 必须 | 定义中直接点名 "interface definition files" |
| 被特意设计为必需的共享库/动态链接子程序源码 | 必须 | 紧密数据通信或控制流即属此类 |
| 许可证全文、版权声明、修改说明 | 必须 | §5a、§5b、§4 |
| 用户数据（业务表、上传文件、消息内容） | 不得提供 | 与源码无关，且受个保法约束 |
| 密钥、token、证书私钥、签名密钥 | 不得提供 | 一旦交出即为安全事故 |
| 生产配置（真实数据库地址、内部域名、云账号） | 不得提供 | 以占位符与环境变量说明替代 |
| 受第三方 NDA 约束的代码或文档 | 不得提供 | 先取得授权或从交付物中移除 |
| 个人数据（日志样本、真实测试数据集） | 不得提供 | 以合成数据或脱敏样本替代 |

执行层面的关键判断在于：**「必须」与「不得」的冲突点落在构建脚本。** 构建脚本必须提供，但其中常硬编码内部仓库地址与部署凭据。正确做法并非删除脚本，而是将其参数化：保留结构，抽出取值。

```bash
# 错误：脚本里写死内部地址与凭据
docker login registry.internal.corp -u deploy -p 'ghp_xxxxxxxx'

# 正确：结构保留，值外置，随源码附带 .env.example
docker login "$REGISTRY_HOST" -u "$REGISTRY_USER" -p "$REGISTRY_TOKEN"
```

## 「对应源代码」的边界

AGPL §1 对 Corresponding Source 的定义本身即划定边界：

> The "Corresponding Source" for a work in object code form means all the source code needed to generate, install, and (for an executable work) run the object code and to modify the work, including scripts to control those activities. However, it does not include the work's System Libraries, or general-purpose tools or generally available free programs which are used unmodified in performing those activities but which are not part of the work.

| 属于对应源码 | 不属于对应源码 |
|---|---|
| 生成该作品所需的全部源码 | 系统库（System Libraries） |
| 安装所需的脚本与信息 | 未修改使用的通用工具（编译器、打包器） |
| 运行所需的配置结构（不含值） | 通用可得的自由程序 |
| 修改所需的源码与接口定义 | 可从对应源码自动再生成的内容 |
| 被特意设计为必需的库的源码 | 与之无紧密耦合的独立程序 |

若干高频边界判断：

- **前端 bundle 是否须提供：** bundle 本身非源码，不必作为「源码」提交；但生成该 bundle 的源码与构建脚本必须提供，因其可从上述内容自动再生成。
- **依赖的 npm 包是否须打包纳入：** 通常不必，因其属「通用可得」的独立程序，可从公开源获取。但须提供锁定文件（`package-lock.json`、`go.sum`）与获取方式，否则对方无法复现构建。
- **数据库 schema 与迁移脚本：** 属「安装」所需，应予提供。种子数据属数据，不予提供。
- **内部管理后台是否计入：** 与主服务构成单一作品的（共享会话、直接读写同一批表、通过内部 RPC 紧密耦合），计入；独立部署、仅通过公开 API 通信的另一系统，通常不计入。该界限须以架构证据支撑，不得仅凭口头声明。
- **模型权重：** 权重非「修改该作品的首选形式」，通常不属于对应源码；但加载、推理与微调的代码属于。

## 商业秘密的剩余范围

须先行澄清最易被误解的一点：**AGPL 项目本身不存在商业秘密。** 一旦对外提供服务，源码义务连同 §10 的再分发权，使「以隐藏代码维持竞争优势」的路径直接失效。任何试图以 NDA、加密包或审批流锁定源码的方案，均与法律结构相抵触。

但这不意味着企业不存在商业秘密。仍受保护者至少包括：

| 仍然受保护 | 为什么 |
|---|---|
| 未纳入交付物的内部系统 | 不在「作品」边界内，无义务 |
| 客户数据与合同条款 | 与源码无关，受合同与个保法保护 |
| 风控规则、定价策略、反欺诈阈值 | 属数据与业务决策，非「生成、运行或修改代码所需」 |
| 运维知识（值班手册、容量模型、故障复盘） | 不构成对应源码 |
| 商标与品牌 | 受商标法规制，AGPL §7(e) 明确不授予商标许可 |

划定边界的唯一可靠方法为：**以「交付物边界」而非「公司边界」作为判定依据。** 应维护一份边界清单，逐项标注在界内或界外，由架构师签署，并在每次发布时更新。口头共识在首次事故之后即不复存在。

```yaml
# delivery-boundary.yaml —— 每次发布随版本更新
release: 1.2.3
in_scope:                      # 属于交付物，必须进对应源码归档
  - apps/web
  - apps/api
  - packages/shared
  - migrations/
  - build/
out_of_scope:                  # 不属于交付物，不得进归档
  - internal/admin-legacy      # 独立部署，仅经公开 API 通信
  - infra/terraform/prod       # 生产配置，含真实地址
  - data/seed                  # 含真实客户样本
  - notebooks/risk-rules       # 业务规则，非代码必需
judgement_owner: architecture  # 边界争议的裁决人
```

最后一项陷阱为：**将本应开源的模块拆分为「内部微服务」以规避义务。** 若两者构成单一作品（共享会话状态、直接读写同一批表、通过内部 RPC 形成紧密控制流），拆分不改变结论。此为实践中最常见的自我误判。

## 压缩、混淆与仅提供产物不可行的理由

以下三项理由相互独立，任一项均足以否定该方案。

**理由一：定义层面。** §13 要求交付 Corresponding Source，而 §1 对 Source Code 的定义为「用于进行修改的首选形式」。混淆后的代码、压缩后的单行文件与编译产物，均非修改的首选形式。

**理由二：格式层面。** §6 末段要求对应源码以「公开文档化的格式」提供，「不需要特殊口令或密钥即可解包、阅读、复制」（`must require no special password or key for unpacking, reading or copying`）。加密归档、需要专用工具解包的自定义格式，直接违反该要求。

**理由三：附加限制层面。** §10 规定不得对许可授予的权利施加进一步限制。将源码置于「签署 NDA 方可取得」的位置，等同于为「获得源码」附加合同条件。主流解读认为此构成 further restriction；该问题在学界与实务界仍有讨论空间，但稳妥做法明确：**不附加任何合同条件**，至多要求一项可用的联系方式用于通知。

至于「仅提供构建产物」：产物并非源码，此属定义层面的直接违反，无需进一步论证。

## 四个高频场景

### SaaS 多租户架构下的源码提供对象

提供对象为「通过网络与之交互的用户」，终端用户与租户管理员均属之。仅向付费客户提供而排除试用用户，不满足 `all users`。实现上成本最低的做法是在应用内设置一个所有登录用户可见的 Source 链接，指向同一份归档；不宜设计为「提交申请、法务审批、七个工作日回复」。审批流本身即构成对「at no charge」与「standard or customary means」的偏离。

### 源码提供与客户名单暴露风险

不会，前提是交付物中本就不含客户名单。真正的风险来自将生产配置、种子数据、多租户 fixture 与日志样本一并打包。发布前执行一次数据类扫描（表名、邮箱格式、内部域名、真实人名），成本远低于事后解释。该环节的完整做法见 [源码发布前的加固](/docs/source-release-hardening)。

### 仅提供改动 diff 的可行性

不能。§13 要求的是「your version」的完整对应源码。提供 diff 仅在一种情形下勉强成立：同时提供基线版本号与完整 patch 序列，且基线可从公开源精确获取。即便如此，构建脚本、依赖锁定与接口定义的改动仍易遗漏。稳妥做法是提供完整归档，另在 `CHANGELOG` 中写明修改内容；此举同时满足 §5a 的显著声明要求。

### 下游再分发时的义务传递

§10 规定：每次 convey，接收方自动自原始许可人处获得许可。客户若将服务再行出售（转售、白标、私有化交付），其成为新的提供者，§13 义务由其承担，但源头仍为原提供方：其向下游提供源码时，须能够取得原提供方的那一份。合同中应明确约定：下游须维持源码提供入口，且不得附加进一步限制。该条在 OEM 与渠道协议中最常被遗漏，相关条款设计见 [供应商管理](/docs/vendor-management)。

## 检查清单

分为两组：第一组未执行即构成违约，第二组未执行将显著提高事故概率。

**必须（合规底线）**

- [ ] 归档包含修改后的完整源码，可在干净环境中从零构建
- [ ] 归档包含构建脚本、依赖锁定文件、安装说明
- [ ] 归档包含许可证全文、版权声明、修改说明与日期（§5a、§5b）
- [ ] 源码提供入口对「所有远程交互用户」可达，无需额外审批、无需付费
- [ ] 归档格式公开文档化，无加密、无专用解包工具、无口令
- [ ] 若混合 GPLv3 组件，其对应源码一并提供
- [ ] 归档不含密钥、token、证书私钥、生产配置值
- [ ] 归档不含用户数据、个人数据、真实测试样本
- [ ] 未对源码获取附加 NDA 或其他合同条件

**建议（降低事故概率）**

- [ ] 维护 `delivery-boundary.yaml`，每次发布更新并由架构师签署
- [ ] 发布流水线内自动执行凭据扫描与数据模式扫描，命中即阻断
- [ ] 归档生成使用 `git archive` 而非手工打包，避免带入未跟踪文件
- [ ] 在 `CHANGELOG` 中固定记录「本版本修改内容」，同时服务于 §5a 与客户沟通
- [ ] 指定一名源码请求的响应责任人，并写入值班表
- [ ] 每年复核一次交付物边界，特别是拆分微服务之后

以下为可直接使用的归档与扫描流程：

```bash
# 只导出被跟踪文件，避免把本地 .env、日志、缓存带进归档
git archive --format=tar.gz --prefix=myapp-1.2.3/ \
  -o dist/myapp-1.2.3-src.tar.gz HEAD

# 解包后二次扫描：凭据 + 数据痕迹
mkdir -p /tmp/rel && tar -xzf dist/myapp-1.2.3-src.tar.gz -C /tmp/rel
gitleaks detect --source /tmp/rel --no-banner
trufflehog filesystem /tmp/rel --only-verified

# 验证可复现：干净环境里能否构建成功
docker run --rm -v /tmp/rel/myapp-1.2.3:/src -w /src \
  -e REGISTRY_HOST=example.invalid golang:1.22 make build
```

最后一条命令的意义不仅在于「构建成功」，更在于证明构建**不需要任何生产密钥**。若该命令失败，则表明构建脚本仍依赖内部凭据；此种情形下，无论归档中包含何种内容，对方均无法取得真正的对应源码。

配套的隐私与审计侧问题见 [许可证审计权与数据保护的冲突](/docs/audit-vs-privacy)；泄露已经发生时的处置见 [密钥泄露响应](/docs/secret-leak-response)。
