# 源码义务与保密的边界

这一页解决一个具体到令人痛苦的问题：用户或客户援引 AGPL §13 要求你提供源代码时，你打开归档往里放什么。放少了是违约，放多了是事故——而事故往往比违约来得更快、更贵。

这是整个专题里最容易出事的一篇。原因不在法条难懂，而在**履行义务的动作和泄露事故的动作是同一个动作**：把一堆文件打包交出去。团队通常在「合规压力」下仓促执行，跳过剥离环节，然后在几周后发现某个测试环境的后台账号还留在里面。

读者是负责实际执行的人：SaaS 运维、发布工程师、被拉来确认「这样给行不行」的法务。

## §13 的准确要求

条文原文的关键句（AGPL-3.0 §13 第一段）：

> Notwithstanding any other provision of this License, if you modify the Program, your modified version must prominently offer all users interacting with it remotely through a computer network (if your version supports such interaction) an opportunity to receive the Corresponding Source of your version by providing access to the Corresponding Source from a network server at no charge, through some standard or customary means of facilitating copying of software.

拆开看，四个要件缺一不可：

| 要件 | 原文关键词 | 实务含义 |
|---|---|---|
| 触发条件一 | `if you modify the Program` | 未修改的版本不因 §13 产生新义务；一旦改过就触发 |
| 触发条件二 | `supports such interaction` | 你的版本支持网络远程交互（SaaS 几乎必然满足） |
| 义务对象 | `all users interacting with it remotely` | 是「用户」，不是「全世界」，也不是「付费客户」 |
| 义务内容 | `opportunity to receive the Corresponding Source` | 提供一个「获得的机会」，不必主动推送 |
| 方式限制 | `prominently`、`at no charge`、`standard or customary means` | 显著、免费、用常规复制手段 |

三点容易读漏的地方：

- **义务对象是「所有远程交互的用户」。** 不是「所有客户」，也不是「提出申请并通过审核的人」。任何能与你的实例交互的人，都属于这个集合。
- **「提供机会」不等于「公开发布」。** 法条没有要求你把源码挂到公网首页。但用户拿到源码后，依 §10 自动获得再分发权，所以你无法通过合同阻止它继续流出。所谓「只给用户、不外传」在实践中不成立。
- **修改声明是另一条义务。** §5a 要求修改过的作品带显著声明并注明日期。这条与 §13 并列，不因你只做 SaaS 而免除。

另需注意 §13 第二段：若你把 GPLv3 覆盖的作品链接或合并进来，对应源码须包含那部分。混合 GPLv3 组件的项目常漏这一层。

## 必须提供与不得提供

这是本文的核心对照表。左边是不能省的东西，右边是绝对不能放进去的东西——注意右侧不是「可以不提」，而是「不得提供」。

| 内容 | 结论 | 说明 |
|---|---|---|
| 修改后的完整源码（含你自研部分） | 必须 | 义务对象是「your version」，不是上游版本 |
| 构建脚本、编译与安装说明 | 必须 | 定义明确包含 "scripts to control those activities" |
| 接口定义文件（IDL、`.proto`、类型声明） | 必须 | 定义中直接点名 "interface definition files" |
| 被特意设计为必需的共享库/动态链接子程序源码 | 必须 | 紧密数据通信或控制流即属此类 |
| 许可证全文、版权声明、修改说明 | 必须 | §5a、§5b、§4 |
| 用户数据（业务表、上传文件、消息内容） | 不得提供 | 与源码无关，且受个保法约束 |
| 密钥、token、证书私钥、签名密钥 | 不得提供 | 一旦交出即为安全事故 |
| 生产配置（真实数据库地址、内部域名、云账号） | 不得提供 | 用占位符与环境变量说明替代 |
| 受第三方 NDA 约束的代码或文档 | 不得提供 | 先取得授权或从交付物中移除 |
| 个人数据（日志样本、真实测试数据集） | 不得提供 | 用合成数据或脱敏样本替代 |

执行上的关键判断：**「必须」与「不得」的冲突点在构建脚本。** 构建脚本必须给，但脚本里常常写死了内部仓库地址和部署凭据。正确做法不是删掉脚本，而是把它参数化——保留结构，抽出值。

```bash
# 错误：脚本里写死内部地址与凭据
docker login registry.internal.corp -u deploy -p 'ghp_xxxxxxxx'

# 正确：结构保留，值外置，随源码附带 .env.example
docker login "$REGISTRY_HOST" -u "$REGISTRY_USER" -p "$REGISTRY_TOKEN"
```

## 「对应源代码」的边界

AGPL §1 对 Corresponding Source 的定义，本身就在划边界：

> The "Corresponding Source" for a work in object code form means all the source code needed to generate, install, and (for an executable work) run the object code and to modify the work, including scripts to control those activities. However, it does not include the work's System Libraries, or general-purpose tools or generally available free programs which are used unmodified in performing those activities but which are not part of the work.

| 属于对应源码 | 不属于对应源码 |
|---|---|
| 生成该作品所需的全部源码 | 系统库（System Libraries） |
| 安装所需的脚本与信息 | 未修改使用的通用工具（编译器、打包器） |
| 运行所需的配置结构（不含值） | 通用可得的自由程序 |
| 修改所需的源码与接口定义 | 可从对应源码自动再生成的东西 |
| 被特意设计为必需的库的源码 | 与之无紧密耦合的独立程序 |

几个高频边界判断：

- **前端 bundle 要不要给？** bundle 本身不是源码，不必作为「源码」提交；但生成它的源码和构建脚本必须给，因为可从它们自动再生成。
- **依赖的 npm 包要不要打包进去？** 通常不必——它们是「通用可得」的独立程序，可从公开源获取。但你必须提供锁定文件（`package-lock.json`、`go.sum`）与获取方式，否则对方无法复现构建。
- **数据库 schema 与迁移脚本？** 属于「安装」所需，给。种子数据属于数据，不给。
- **内部管理后台算不算？** 如果它与主服务构成单一作品（共享会话、直接读写同一批表、通过内部 RPC 紧密耦合），算；如果是独立部署、只通过公开 API 通信的另一个系统，通常不算。这条线要靠架构证据支撑，不能靠口头声明。
- **模型权重？** 权重不是「修改该作品的首选形式」，通常不属于对应源码；但加载、推理、微调的代码属于。

## 商业秘密还剩什么

先把最容易误解的一点说清：**AGPL 项目本身没有商业秘密可言。** 一旦对外提供服务，源码义务加上 §10 的再分发权，使「靠藏代码维持竞争优势」这条路直接失效。任何试图用 NDA、加密包、审批流把源码锁住的方案，都是在和法律结构对抗。

但这不意味着你的公司没有商业秘密。仍然受保护的至少包括：

| 仍然受保护 | 为什么 |
|---|---|
| 未纳入交付物的内部系统 | 不在「作品」边界内，无义务 |
| 客户数据与合同条款 | 与源码无关，受合同与个保法保护 |
| 风控规则、定价策略、反欺诈阈值 | 属于数据与业务决策，不是「生成/运行/修改代码所需」 |
| 运维知识（值班手册、容量模型、故障复盘） | 不构成对应源码 |
| 商标与品牌 | 由商标法管，AGPL §7(e) 明确不授权商标 |

划线的唯一可靠方法：**用「交付物边界」而不是「公司边界」来判定。** 维护一张边界清单，逐项标注在界内还是界外，由架构师签字，每次发布更新一次。口头共识在第一次事故后就不存在了。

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

最后一个陷阱：**把本应开源的模块拆成「内部微服务」来规避义务。** 如果两者构成单一作品——共享会话状态、直接读写同一批表、通过内部 RPC 做紧密控制流——拆分不改变结论。这是实践中最常见的自欺。

## 压缩、混淆、只给产物为什么不行

三个独立的理由，任一条都足以否定这种方案。

**理由一：定义层面。** §13 要求交付的是 Corresponding Source，而 §1 对 Source Code 的定义是「用于进行修改的首选形式」。混淆后的代码、压缩后的单行文件、编译产物，都不是修改的首选形式。

**理由二：格式层面。** §6 末段要求对应源码以「公开文档化的格式」提供，「不需要特殊口令或密钥即可解包、阅读、复制」（`must require no special password or key for unpacking, reading or copying`）。加密归档、需要专用工具解包的自定义格式，直接违反这一要求。

**理由三：附加限制层面。** §10 规定不得对许可授予的权利施加进一步限制。把源码放在「签 NDA 才能取」的位置，等于给「获得源码」附加了合同条件。主流解读认为这构成 further restriction；这一点在学界与实务界仍有讨论空间，但稳妥做法很清楚：**不附加任何合同条件**，最多要求一个可用的联系方式用于通知。

至于「只给构建产物」：产物不是源码，这是定义层面的直接违反，无需进一步论证。

## 四个高频场景

### SaaS 多租户架构下，源码给谁

给「通过网络与之交互的用户」——终端用户和租户管理员都算。只给付费客户、把试用用户排除，不满足 `all users`。实现上最省事的做法是在应用内放一个所有登录用户可见的 Source 链接，指向同一份归档；不要做成「提交申请、法务审批、七个工作日回复」。审批流本身就是对「at no charge」和「standard or customary means」的偏离。

### 给了源码会不会暴露客户名单

不会——前提是你的交付物里本来就没有客户名单。真正的风险来自把生产配置、种子数据、多租户 fixture、日志样本一起打包。发布前跑一次数据类扫描（表名、邮箱格式、内部域名、真实人名），成本远低于事后解释。这一环节的完整做法见 [源码发布前的加固](/docs/source-release-hardening)。

### 能不能只给改动的 diff

不能。§13 要的是「your version」的完整对应源码。给 diff 只在一种情况下勉强成立：你同时提供了基线版本号、完整 patch 序列，且基线可从公开源精确获取。即便如此，构建脚本、依赖锁定、接口定义的改动仍然容易漏。稳妥做法是给完整归档，另在 `CHANGELOG` 中写清修改内容——这同时满足 §5a 的显著声明要求。

### 下游再分发时的义务传递

§10 规定：每次 convey，接收方自动从原始许可人处获得许可。你的客户如果把服务再卖出去（转售、白标、私有化交付），他成为新的提供者，§13 义务落在他身上，但源头仍是你——他向下游提供源码时，必须能拿到你那一份。合同里应明确约定：下游必须维持源码提供入口，且不得附加进一步限制。这一条在 OEM 与渠道协议里最常被漏掉，相关条款设计见 [供应商管理](/docs/vendor-management)。

## 检查清单

分两组：第一组不做就是违约，第二组不做会显著提高出事概率。

**必须（合规底线）**

- [ ] 归档包含修改后的完整源码，可在干净机器上从零构建
- [ ] 归档包含构建脚本、依赖锁定文件、安装说明
- [ ] 归档包含许可证全文、版权声明、修改说明与日期（§5a、§5b）
- [ ] 源码提供入口对「所有远程交互用户」可达，无需额外审批、无需付费
- [ ] 归档格式公开文档化，无加密、无专用解包工具、无口令
- [ ] 若混合 GPLv3 组件，其对应源码一并提供
- [ ] 归档不含密钥、token、证书私钥、生产配置值
- [ ] 归档不含用户数据、个人数据、真实测试样本
- [ ] 未对源码获取附加 NDA 或其他合同条件

**建议（降低事故概率）**

- [ ] 维护 `delivery-boundary.yaml`，每次发布更新并由架构师签字
- [ ] 发布流水线内自动执行凭据扫描与数据模式扫描，命中即阻断
- [ ] 归档生成用 `git archive` 而非手工打包，避免带入未跟踪文件
- [ ] 在 `CHANGELOG` 中固定记录「本版本修改了什么」，同时服务 §5a 与客户沟通
- [ ] 指定一名源码请求的响应责任人，写进值班表
- [ ] 每年复核一次交付物边界，特别是拆分微服务之后

一个可以直接用的归档与扫描流程：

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

最后一条命令的意义不只是「构建成功」，而是证明构建**不需要任何生产密钥**。如果它失败了，说明你的构建脚本还依赖内部凭据——那么无论归档里放了什么，对方都拿不到真正的对应源码。

配套的隐私与审计侧问题见 [许可证审计权与数据保护的冲突](/docs/audit-vs-privacy)；泄露已经发生时的处置见 [密钥泄露响应](/docs/secret-leak-response)。
