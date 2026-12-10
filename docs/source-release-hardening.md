# 源码发布前的安全加固

AGPL-3.0 第 13 条要求向通过网络与之交互的用户提供对应源码。多数团队的处理方式是「把内部仓库改成 public」，而这个动作没有撤销键：从按下那一刻起，代码进入全球可读、可镜像、可索引的状态，并且与你的后续意愿无关。

这一页写给三类人：准备把内部仓库转为公开的 maintainer、负责发布流水线的工程师、以及要在发布前签字的法务。它只处理一件事——**在公开之前**把不该出去的东西拿掉。如果泄漏已经发生，转去看 [凭据泄漏应急手册](/docs/secret-leak-response)，那是一条按分钟计的时间线。

判断「什么不该出去」的标准不是「看起来敏感」，而是「一旦永久可读，谁会在什么时间受损」：内网拓扑被人画出来、凭据被人拿去横向移动、客户名单被竞争对手整理成销售线索、员工被社工。

## 威胁模型：公开是不可撤回的

公开仓库的生命周期假设应当是「永久可读」，而不是「先发一版看看反响」。一旦推送，至少三处会留下你无法删除的副本。

**fork 与镜像。** GitHub 的 fork 网络、公开事件归档、源码存档项目、以及企业内部对依赖做的 vendor 镜像，都会在你 force-push 之后继续持有旧对象。你删掉的是自己仓库里的 ref，不是别人磁盘上的 commit；只要有人记得那个 SHA，就仍可能在对方 clone 里用 `git cat-file` 取出来。

**缓存与索引。** 搜索引擎快照、代码搜索服务、网页归档、CDN 边缘缓存、以及各种「GitHub 热门仓库」聚合站。这些系统的删除有延迟，且不保证覆盖全部副本，你也无法验证它们删干净了。

**爬虫与自动扫描。** 公开仓库在推送后很短时间内就会被各类 secret scanning bot 抓取，其中一部分由攻击者运营。因此「先公开、发现问题再撤回」在实践中等价于「已经泄漏」。

结论：**发布前是唯一可控的窗口**。发布之后的任何清理都只能减少继续扩散，不能收回已经扩散的部分。把这一条写进发布决策记录，比写在 wiki 里更有用。

## 泄漏类型分类

下面八类是实际清理中最常见的。右侧「处置方式」是发布前必须完成的动作，不是建议。

| 类型 | 典型样例 | 处置方式 |
|---|---|---|
| 硬编码凭据 | `postgres://app:S3cret@10.0.3.14:5432/prod`、`AKIA...`、`sk_live_...`、JWT 签名密钥 | 先吊销轮换，再从代码与历史中移除；改为从环境变量或 secret manager 读取，并在 CI 里加阻断式扫描 |
| 内网主机名与 IP | `db-prod-01.corp.internal`、`10.0.3.0/24`、`*.svc.cluster.local`、跳板机地址 | 替换为占位符（`db.example.internal`）；确实需要示例的，统一用 RFC 5737 文档地址段与 `example.com` |
| 员工邮箱与工号 | `zhang.wei@corp.internal`、`EMP-10231`、`@corp.internal` 域 | 改成 `dev@example.com`；提交者身份保留（历史作者信息属于必要元数据），但注释、测试数据、文档里的个人标识要清 |
| 客户标识 | `tenant_id: acme-cn-prod`、客户名出现在迁移脚本或测试夹具里、客户 logo 与合同编号 | 换成 `tenant-a` / `example-customer`；客户名称本身可能构成商业秘密或合同违约，按合同条款判断是否需要书面确认 |
| 调试开关 | `DEBUG=true`、`ALLOW_INSECURE_TLS=1`、`AUTH_BYPASS=1`、`--skip-verify` | 默认关闭，改为显式 opt-in 且启动时打警告；发布构建里用编译期常量剔除，而不是靠环境变量 |
| 注释里的 TODO 与吐槽 | `// TODO: 先绕过鉴权，下周补`、`// 这段是老板要的，别动`、`// 已知 SSRF，先上线` | 全部清理。公开仓库里的这类注释是漏洞路线图，也是诉讼与舆情材料 |
| CI 配置里的 secret 引用 | `secrets.PROD_DEPLOY_KEY`、内部 registry 地址、self-hosted runner 标签 `gpu-prod-03` | 引用名本身暴露部署结构，能改则改；真正的风险是 `echo`、`set -x`、日志打印把值吐出来，以及 PR 触发的 workflow 能读到 secret |
| 测试数据里的真实个人信息 | `fixtures/users.json` 里的真实手机号、身份证号、真实地址、生产库导出的样本 | 用生成器造合成数据；已经提交过的真实个人信息按个人信息保护要求单独评估，必要时按数据泄漏流程处理 |

## 密钥扫描：先扫再改

两个工具的定位不同：`gitleaks` 规则覆盖面广、速度快，适合作为阻断门禁；`trufflehog` 会尝试**验证**凭据是否仍然有效，适合判定优先级——一个已被吊销的 AWS key 和一个仍然有效的生产库密码，处置紧迫度差一个数量级。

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

通用规则抓不到企业内部模式。内网域名、工号前缀、自研 token 格式、客户代号，都要自己写规则，否则扫出来的「干净」没有意义。下面是 `.gitleaks.toml` 的自定义规则写法：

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

门禁要卡在两个位置：本地 `pre-commit`（成本最低，能阻止进入历史），CI 的 PR 检查（覆盖绕过钩子的提交）。只在发布前跑一次是下策——那时问题已经进了历史，要动 `git filter-repo`。

## git 历史清洗：代价与做法

当敏感内容已经提交，只删当前文件不够：`git log -p` 仍能取出来。`git filter-repo` 是当前推荐的工具（`git filter-branch` 已不推荐使用）。动手前先做镜像备份，并冻结所有推送。

```bash
git clone --mirror git@example.com:org/repo.git repo-backup.git   # 前置：镜像备份
git filter-repo --path config/prod.env --invert-paths             # 从全部历史移除该路径
git filter-repo --replace-text replacements.txt                   # 按字面量或正则替换
```

`replacements.txt` 每行一条，默认按正则解释，`literal:` 前缀表示按字面量匹配：

```text
literal:sk_live_51H8xQ2EXAMPLE==>***REMOVED***
literal:db-prod-01.corp.internal==>db.example.internal
regex:(?i)10\.\d{1,3}\.\d{1,3}\.\d{1,3}==>10.0.0.0
```

代价必须提前说清楚，否则会在发布当天引发连锁问题：

- 所有受影响的 commit hash 全部改变，其后的每个 commit 都要重算；签名的 commit 与 tag 失效，需要重新签名
- 下游 fork 与本仓库历史分叉，原有 PR 无法再合并；依赖固定 SHA 的 CI 配置、子模块指针、changelog 里的短 SHA 全部失效
- 发布过的 tarball、包管理器上的版本、内部 vendor 分支不会自动更新，需要逐个处理
- **必须通知**：fork 持有者、内部下游团队、镜像维护者。GitHub 侧的 fork 网络不会因为你的改写而消失，服务商侧的清理要单独走流程
- 改写不会让已经泄漏的凭据变安全，它只减少继续扩散

正确的顺序是：**轮换凭据 → 清洗历史 → 通知相关方 → 再公开**。反过来做，等于在清洗完成前先公开一份含密钥的历史。

## 构建可复现与最小化

发布脚本的形态本身就是安全属性。半自动脚本（「先在自己机器上跑 `./release.sh`，然后手动 push」）几乎必然依赖某个人的 `~/.aws/credentials`、某个没提交的 `.env`、某个「记得改这里」的注释——这些依赖最终会以某种形式被提交进去。

把发布做成 CI 里一条命令，输入只有 tag 和受控的 secret，输出可复现。同时守住两条底线：**不要在 CI 里 echo secret**，**不要给发布 job 超出需要的权限**。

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

产物侧的最小化常被忽略：sourcemap 里可能带绝对路径与内部仓库地址，构建产物可能带内部 API 域名，`.env.example` 可能被顺手填上真实值，Docker 镜像层里可能留着构建期的凭据。发布前用一组命令做一次机械检查，比靠人眼看可靠：

```bash
git status --ignored --short          # 未跟踪但可能被误加的文件
git ls-files | grep -Ei '\.(pem|key|p12|pfx|jks)$|(^|/)\.env'   # 典型密钥文件
grep -rIl --exclude-dir=node_modules \
  -E '(corp\.internal|\.svc\.cluster\.local)' dist/ 2>/dev/null   # 产物残留内部域名
```

## 发布前检查清单

按组执行，每组有一名签字人。任一项未通过就不要点 public。

### 代码

- [ ] 全仓库搜索 `password`、`secret`、`token`、`apikey`、`BEGIN PRIVATE KEY`，逐条确认命中项
- [ ] 硬编码凭据已轮换（不是只删除），并从代码改为从环境变量或 secret manager 读取
- [ ] 内网主机名、IP、私有域名已替换为 `example.com` / 文档地址段
- [ ] 调试开关默认关闭，且发布构建里不存在绕过鉴权、跳过 TLS 校验的分支
- [ ] 注释中的 TODO、已知漏洞说明、内部吐槽已清理

### 历史

- [ ] `gitleaks detect` 全历史扫描通过，或所有命中项已判定为误报并记录原因
- [ ] `trufflehog` 验证模式无有效凭据残留
- [ ] 已删除的历史文件（`.env`、`*.pem`、生产配置、客户数据导出）确认不在任何 commit 中可达

### 配置

- [ ] CI 配置里没有 echo secret、没有 `set -x`、没有把 secret 传给 PR 触发的 workflow
- [ ] 发布 job 的 `permissions` 为最小集，凭据优先用 OIDC 短时令牌而非长期 key
- [ ] `.gitignore` 覆盖 `.env*`、`*.pem`、`*.key`、本地数据目录

### 文档与元数据

- [ ] README、部署文档、架构图里不含真实拓扑、内网地址、客户名
- [ ] 仓库元数据（description、topics、wiki、issue 模板、示例配置）已复核
- [ ] 有 `SECURITY` 与漏洞披露入口，见 [漏洞披露流程](/docs/vulnerability-disclosure)
- [ ] 发布决策已记录：谁批准、扫描报告存哪里、残余风险由谁承担

## 发现泄漏后的 30 分钟决策表

清单跑完仍可能漏。真发现时，先按这张表判断，不要先动手删。

| 已推送 | 被 fork / 被索引 | 凭据仍有效 | 30 分钟内动作 |
|---|---|---|---|
| 否 | 否 | 是 | 从工作树与暂存区移除，轮换凭据，重跑扫描；无需改写历史 |
| 否 | 否 | 否 | 移除即可，记录一条内部备忘，确认是何时失效的 |
| 是（私有仓库） | 否 | 是 | 立即轮换；评估协作者与 CI 日志的可见范围；视情况改写历史 |
| 是（私有仓库） | 是（内部 fork） | 是 | 立即轮换，并通知 fork 持有者同步清理；改写历史 |
| 是（公开） | 否 | 是 | 立即轮换（分钟级），同时按 [应急手册](/docs/secret-leak-response) 启动；改写历史与通知并行 |
| 是（公开） | 是 | 是 | 按已泄漏处理：轮换优先，联系托管平台申请清理，评估滥用痕迹，准备对外说明 |
| 是（公开） | 是 | 否 | 无需紧急轮换；清理历史、记录事件，评估凭据曾经能触达的数据范围 |

判断的先后顺序是「是否有效 → 是否公开 → 是否被复制」。反过来评估会浪费最宝贵的十几分钟。凭据一旦确认有效且已公开，处置动作与「已经被拿走」没有区别；剩下的工作是缩小影响面和留下可审计的记录。
