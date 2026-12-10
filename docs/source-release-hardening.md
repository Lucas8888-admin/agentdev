# 源码发布前的安全加固

AGPL-3.0 第 13 条要求向通过网络与之交互的用户提供对应源码。多数团队的处理方式为「将内部仓库改为 public」，而该动作没有撤销键：自执行之时起，代码即进入全球可读、可镜像、可索引的状态，且不受后续意愿影响。

本页面向三类读者：拟将内部仓库转为公开的维护者、负责发布流水线的工程师，以及须在发布前签字的法务。本页仅处理一项事务：**在公开之前**移除不应对外的内容。若泄漏已经发生，参见 [凭据泄漏应急手册](/docs/secret-leak-response)，该流程以分钟为计时单位。

判定「何者不应对外」的标准并非「表面上是否敏感」，而是「一旦永久可读，何者将在何时受损」：内网拓扑被还原、凭据被用于横向移动、客户名单被竞争对手整理为销售线索、员工遭受社会工程攻击。

## 威胁模型：公开是不可撤回的

公开仓库的生命周期应以「永久可读」为假设，而非「先发布一版观察反响」。一旦推送，至少三处会留存无法删除的副本。

**fork 与镜像。** GitHub 的 fork 网络、公开事件归档、源码存档项目，以及企业内部对依赖所做的 vendor 镜像，均会在 force-push 之后继续持有旧对象。所删除者仅为自身仓库中的 ref，而非他人磁盘上的 commit；只要该 SHA 仍被记得，即可能在对方的 clone 中以 `git cat-file` 取出。

**缓存与索引。** 搜索引擎快照、代码搜索服务、网页归档、CDN 边缘缓存，以及各类「GitHub 热门仓库」聚合站。此类系统的删除存在延迟，且不保证覆盖全部副本，其清理结果亦无法验证。

**爬虫与自动扫描。** 公开仓库在推送后极短时间内即会被各类 secret scanning bot 抓取，其中部分由攻击者运营。因此「先公开、发现问题再撤回」在实践中等同于「已经泄漏」。

结论：**发布前是唯一可控的窗口**。发布之后的任何清理仅能减少继续扩散，无法收回已扩散的部分。将此项写入发布决策记录，较之记入 wiki 更具效力。

## 泄漏类型分类

下列八类为实际清理中最常见的情形。右侧「处置方式」为发布前必须完成的事项，不属建议。

| 类型 | 典型样例 | 处置方式 |
|---|---|---|
| 硬编码凭据 | `postgres://app:S3cret@10.0.3.14:5432/prod`、`AKIA...`、`sk_live_...`、JWT 签名密钥 | 先吊销并轮换，再从代码与历史中移除；改由环境变量或 secret manager 读取，并在 CI 中加入阻断式扫描 |
| 内网主机名与 IP | `db-prod-01.corp.internal`、`10.0.3.0/24`、`*.svc.cluster.local`、跳板机地址 | 替换为占位符（`db.example.internal`）；确需示例时，统一采用 RFC 5737 文档地址段与 `example.com` |
| 员工邮箱与工号 | `zhang.wei@corp.internal`、`EMP-10231`、`@corp.internal` 域 | 改为 `dev@example.com`；提交者身份予以保留（历史作者信息属必要元数据），但注释、测试数据与文档中的个人标识须清除 |
| 客户标识 | `tenant_id: acme-cn-prod`、客户名出现在迁移脚本或测试夹具里、客户 logo 与合同编号 | 替换为 `tenant-a` / `example-customer`；客户名称本身可能构成商业秘密或导致合同违约，须按合同条款判断是否需书面确认 |
| 调试开关 | `DEBUG=true`、`ALLOW_INSECURE_TLS=1`、`AUTH_BYPASS=1`、`--skip-verify` | 默认关闭，改为显式 opt-in 且启动时输出警告；发布构建以编译期常量剔除，而非依赖环境变量 |
| 注释中的 TODO 与抱怨 | `// TODO: 先绕过鉴权，下周补`、`// 这段是老板要的，别动`、`// 已知 SSRF，先上线` | 全部清理。公开仓库中的此类注释构成漏洞路线图，亦属诉讼与舆情材料 |
| CI 配置里的 secret 引用 | `secrets.PROD_DEPLOY_KEY`、内部 registry 地址、self-hosted runner 标签 `gpu-prod-03` | 引用名本身即暴露部署结构，宜予修改；主要风险在于 `echo`、`set -x` 与日志打印导致取值外泄，以及 PR 触发的 workflow 可读取 secret |
| 测试数据里的真实个人信息 | `fixtures/users.json` 里的真实手机号、身份证号、真实地址、生产库导出的样本 | 以生成器构造合成数据；已提交的真实个人信息须按个人信息保护要求单独评估，必要时按数据泄漏流程处理 |

## 密钥扫描：先行排查

两个工具的定位不同：`gitleaks` 规则覆盖面广、执行速度快，适合作阻断门禁；`trufflehog` 会尝试**验证**凭据是否仍然有效，适于判定处置优先级：已被吊销的 AWS key 与仍然有效的生产库密码，处置紧迫度相差一个数量级。

```bash
gitleaks detect --source . --no-git --redact -v   # 扫当前工作树，含未提交文件
gitleaks detect --source . --redact -v \          # 扫全部 git 历史并归档 JSON
  --report-format json --report-path gitleaks-history.json
gitleaks detect --source . --redact -v \
  --log-opts="origin/main..HEAD"                  # 只扫新增区间
```

```bash
trufflehog git file://. --only-verified                          # 全历史，只报验证通过的
trufflehog git file://. --since-commit <sha> --only-verified     # 增量：只扫该 commit 之后
```

通用规则无法覆盖企业内部模式。内网域名、工号前缀、自研 token 格式与客户代号，均须自行编写规则；否则扫描所得的「干净」结论不具意义。以下为 `.gitleaks.toml` 的自定义规则写法：

```toml
[extend]
useDefault = true

[[rules]]
id = "internal-hostname"
description = "内部主机名"
regex = '''[a-z0-9-]+\.corp\.internal'''
tags = ["internal"]

[[rules]]
id = "internal-token"
description = "自研服务 token 前缀"
regex = '''svc_tok_[0-9a-f]{32}'''
tags = ["internal"]
```

门禁须设于两处：本地 `pre-commit`（成本最低，可阻止内容进入历史）与 CI 的 PR 检查（覆盖绕过钩子的提交）。仅在发布前执行一次属下策：此时问题已进入历史，须动用 `git filter-repo`。

## git 历史清洗：代价与做法

敏感内容一经提交，仅删除当前文件并不充分：`git log -p` 仍可取出。当前推荐工具为 `git filter-repo`（`git filter-branch` 已不推荐使用）。操作前须先做镜像备份，并冻结全部推送。

```bash
git clone --mirror git@example.com:org/repo.git repo-backup.git   # 前置：镜像备份
git filter-repo --path config/prod.env --invert-paths             # 从全部历史移除该路径
git filter-repo --replace-text replacements.txt                   # 按字面量或正则替换
```

`replacements.txt` 每行一条，默认按正则表达式解释，`literal:` 前缀表示按字面量匹配：

```text
literal:sk_live_51H8xQ2EXAMPLE==>***REMOVED***
literal:db-prod-01.corp.internal==>db.example.internal
regex:(?i)10\.\d{1,3}\.\d{1,3}\.\d{1,3}==>10.0.0.0
```

代价须提前说明，否则将在发布当日引发连锁问题：

- 全部受影响的 commit hash 均改变，其后每个 commit 须重新计算；已签名的 commit 与 tag 失效，须重新签名
- 下游 fork 与本仓库历史分叉，原有 PR 无法再合并；依赖固定 SHA 的 CI 配置、子模块指针及 changelog 中的短 SHA 全部失效
- 已发布的 tarball、包管理器上的版本与内部 vendor 分支不会自动更新，须逐个处理
- **须通知**：fork 持有者、内部下游团队与镜像维护者。GitHub 侧的 fork 网络不因改写而消失，服务商侧的清理须另行办理
- 改写不会使已泄漏的凭据恢复安全，仅能减少继续扩散

正确顺序为：**轮换凭据 → 清洗历史 → 通知相关方 → 再公开**。若颠倒顺序，等同于在清洗完成前先行公开一份含密钥的历史。

## 构建可复现与最小化

发布脚本的形态本身即属安全属性。半自动脚本（「先在本地运行 `./release.sh`，再手动 push」）几乎必然依赖个人的 `~/.aws/credentials`、未提交的 `.env`，或某处「记得修改此处」的注释；此类依赖最终会以某种形式被提交。

应将发布实现为 CI 中的一条命令，输入仅为 tag 与受控 secret，输出可复现。同时须守住两条底线：**不得在 CI 中 echo secret**，**不得赋予发布 job 超出所需的权限**。

```yaml
name: release
on:
  push:
    tags: ['v*']
permissions:
  contents: read
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - run: npm ci
      - run: npm run build
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

产物侧的最小化常被忽略：sourcemap 可能携带绝对路径与内部仓库地址，构建产物可能携带内部 API 域名，`.env.example` 可能被填入真实值，Docker 镜像层可能残留构建期凭据。发布前以一组命令做机械检查，较之人工目视更为可靠：

```bash
git status --ignored --short          # 未跟踪但可能被误加的文件
git ls-files | grep -Ei '\.(pem|key|p12|pfx|jks)$|(^|/)\.env'   # 典型密钥文件
grep -rIl --exclude-dir=node_modules \
  -E '(corp\.internal|\.svc\.cluster\.local)' dist/ 2>/dev/null   # 产物残留内部域名
```

## 发布前检查清单

按组执行，每组设一名签字人。任一项未通过，不得执行公开操作。

### 代码

- [ ] 全仓库搜索 `password`、`secret`、`token`、`apikey`、`BEGIN PRIVATE KEY`，逐条确认命中项
- [ ] 硬编码凭据已完成轮换（而非仅删除），并改由环境变量或 secret manager 读取
- [ ] 内网主机名、IP、私有域名已替换为 `example.com` / 文档地址段
- [ ] 调试开关默认关闭，且发布构建中不存在绕过鉴权、跳过 TLS 校验的分支
- [ ] 注释中的 TODO、已知漏洞说明与内部抱怨性内容已清理

### 历史

- [ ] `gitleaks detect` 全历史扫描通过，或所有命中项已判定为误报并记录原因
- [ ] `trufflehog` 验证模式无有效凭据残留
- [ ] 已删除的历史文件（`.env`、`*.pem`、生产配置、客户数据导出）确认在任何 commit 中均不可达

### 配置

- [ ] CI 配置中无 echo secret、无 `set -x`、未将 secret 传递给 PR 触发的 workflow
- [ ] 发布 job 的 `permissions` 取最小集，凭据优先采用 OIDC 短时令牌而非长期 key
- [ ] `.gitignore` 覆盖 `.env*`、`*.pem`、`*.key`、本地数据目录

### 文档与元数据

- [ ] README、部署文档与架构图中不含真实拓扑、内网地址与客户名
- [ ] 仓库元数据（description、topics、wiki、issue 模板、示例配置）已复核
- [ ] 设有 `SECURITY` 与漏洞披露入口，见 [漏洞披露流程](/docs/vulnerability-disclosure)
- [ ] 发布决策已记录：批准人、扫描报告存放位置、残余风险承担人

## 发现泄漏后的 30 分钟决策表

清单执行完毕后仍可能遗漏。确认发现泄漏时，应先依本表判断，不得先行删除。

| 已推送 | 被 fork / 被索引 | 凭据仍有效 | 30 分钟内动作 |
|---|---|---|---|
| 否 | 否 | 是 | 从工作树与暂存区移除，轮换凭据，重跑扫描；无需改写历史 |
| 否 | 否 | 否 | 移除即可，记录一条内部备忘，确认是何时失效的 |
| 是（私有仓库） | 否 | 是 | 立即轮换；评估协作者与 CI 日志的可见范围；视情况改写历史 |
| 是（私有仓库） | 是（内部 fork） | 是 | 立即轮换，并通知 fork 持有者同步清理；改写历史 |
| 是（公开） | 否 | 是 | 立即轮换（分钟级），同时按 [应急手册](/docs/secret-leak-response) 启动；改写历史与通知并行 |
| 是（公开） | 是 | 是 | 按已泄漏处理：轮换优先，联系托管平台申请清理，评估滥用痕迹，准备对外说明 |
| 是（公开） | 是 | 否 | 无需紧急轮换；清理历史、记录事件，评估凭据曾经能触达的数据范围 |

判定顺序为「是否有效 → 是否公开 → 是否被复制」。颠倒评估将浪费最为紧迫的时间。凭据一旦确认有效且已公开，处置动作与「已被获取」无异；其余工作为缩小影响面并留下可审计记录。
