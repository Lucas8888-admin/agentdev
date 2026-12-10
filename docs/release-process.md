# 发布流程中的合规步骤

> 把开源合规嵌进发布流水线，而不是事后补救。
> 本文给出可直接落地的流程、脚本与门禁设计。

## 目录

- [为什么要在发布时做](#为什么要在发布时做)
- [发布流程全景](#发布流程全景)
- [阶段 1：提交前](#阶段-1提交前)
- [阶段 2：CI 门禁](#阶段-2ci-门禁)
- [阶段 3：产物生成](#阶段-3产物生成)
- [阶段 4：源码包](#阶段-4源码包)
- [阶段 5：发布](#阶段-5发布)
- [阶段 6：发布后](#阶段-6发布后)
- [门禁设计](#门禁设计)
- [自动化脚本](#自动化脚本)
- [回滚与热修](#回滚与热修)

---

## 为什么要在发布时做

合规义务的触发点几乎都是「分发」和「对外提供服务」—— 也就是**发布**这个动作。

```
开发阶段：无义务（内部修改）
    ↓
发布阶段：义务触发 ← 唯一需要严格检查的时点
    ↓
运行阶段：持续义务（第 13 条要求源码长期可得）
```

在发布时漏检，等于在义务触发点上失守。

---

## 发布流程全景

```
┌─────────────┐
│ 提交前       │ 开发者自查：新依赖的许可证
└──────┬──────┘
       ↓
┌─────────────┐
│ CI 门禁      │ 自动：许可证扫描、SBOM 生成、密钥扫描
└──────┬──────┘
       ↓
┌─────────────┐
│ 产物生成     │ 构建二进制、镜像、安装包
└──────┬──────┘
       ↓
┌─────────────┐
│ 源码包       │ 打包对应源码、构建脚本、修改说明
└──────┬──────┘
       ↓
┌─────────────┐
│ 发布         │ 同步发布产物 + 源码 + 声明
└──────┬──────┘
       ↓
┌─────────────┐
│ 发布后       │ 链接监控、SBOM 归档、留痕
└─────────────┘
```

---

## 阶段 1：提交前

### 开发者自查

新增或升级依赖时，回答三个问题：

1. **许可证是什么？** 在 PR 中写明 SPDX 标识符。
2. **与 AGPL-3.0 兼容吗？** 查 [licensing-matrix.md](licensing-matrix.md)。
3. **为什么要引入？** 能否用现有依赖或标准库解决。

### PR 模板中固定这几项

```markdown
## 依赖变更

- [ ] 本次 PR 未新增/升级依赖
- [ ] 或：新增依赖如下

| 包名 | 版本 | 许可证 | 用途 | 为什么不能用替代方案 |
|---|---|---|---|---|
| | | | | |
```

**没有这张表的 PR 不予评审**，比事后扫描便宜得多。

---

## 阶段 2：CI 门禁

### 必做的四项检查

| 检查 | 工具 | 失败时 |
|---|---|---|
| **许可证扫描** | `syft` + 白名单比对 | 阻塞合并 |
| **SBOM 生成** | `syft` / `cdxgen` | 阻塞发布 |
| **密钥扫描** | `gitleaks` / `trufflehog` | 阻塞合并 |
| **LICENSE 一致性** | 自定义脚本 | 阻塞合并 |

### 白名单设计

```yaml
# .license-policy.yml
allow:
  - MIT
  - Apache-2.0
  - BSD-2-Clause
  - BSD-3-Clause
  - ISC
  - MPL-2.0
  - LGPL-3.0
  - AGPL-3.0          # 本项目自身

review:               # 需人工确认
  - LGPL-2.1
  - EPL-2.0
  - GPL-2.0-or-later

deny:
  - GPL-2.0-only
  - CDDL-1.0
  - SSPL-1.0
  - Elastic-2.0
  - BUSL-1.1
  - CC-BY-NC-4.0
  - NOASSERTION
  - ''
```

**`NOASSERTION` 和空值必须进 deny** —— 「没有许可证」等于「保留全部权利」。

### 门禁脚本示例

```bash
#!/usr/bin/env bash
set -euo pipefail

echo "==> 生成 SBOM"
syft dir:. -o cyclonedx-json=sbom.json -q

echo "==> 检查禁止许可证"
deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC|NOASSERTION'
if jq -r '.components[]?.licenses[]?.license.id // empty' sbom.json \
     | grep -E "$deny"; then
  echo "::error::发现禁止使用的许可证"
  exit 1
fi

echo "==> 检查 LICENSE 文件"
test -f LICENSE || { echo "::error::缺少 LICENSE"; exit 1; }
head -5 LICENSE | grep -qi "GNU AFFERO GENERAL PUBLIC LICENSE" \
  || { echo "::error::LICENSE 不是 AGPL-3.0"; exit 1; }

echo "==> 检查未声明许可证的组件"
unlicensed=$(jq -r '[.components[]? | select((.licenses // []) | length == 0)] | length' sbom.json)
if [ "$unlicensed" -gt 0 ]; then
  echo "::error::$unlicensed 个组件未声明许可证"
  exit 1
fi

echo "全部通过"
```

---

## 阶段 3：产物生成

### 构建必须可复现

对应源码的定义是「能生成该二进制」。如果构建不可复现，你就无法证明源码与产物对应。

**最低要求**：

- [ ] 固定基础镜像的 digest（不用 `:latest`）
- [ ] 锁定依赖版本（lockfile 入库）
- [ ] 记录构建环境（编译器版本、系统库版本）
- [ ] 产物可重复构建出相同哈希（或至少功能等价）

```dockerfile
# ✅ 用 digest 固定
FROM node:22.11.0-bookworm-slim@sha256:xxxxx

# ❌ 不要这样
FROM node:latest
```

### 产物清单

每次发布生成一份清单：

```json
{
  "version": "1.2.3",
  "commit": "abc1234",
  "built_at": "2026-12-09T17:00:00+08:00",
  "builder": "github-actions/ubuntu-22.04",
  "artifacts": [
    {"name": "app-linux-amd64.tar.gz", "sha256": "..."},
    {"name": "app-darwin-arm64.tar.gz", "sha256": "..."}
  ],
  "sbom": "sbom-1.2.3.json",
  "corresponding_source": "source-1.2.3.tar.gz"
}
```

---

## 阶段 4：源码包

### 必须包含

```
source-1.2.3/
├── src/                     全部源码
├── build/                   构建脚本（Makefile / CMakeLists / package.json）
├── scripts/                 代码生成器与辅助脚本
├── config/                  构建配置
├── third_party/             第三方依赖及其许可证
├── LICENSE                  完整许可证
├── CHANGES.md               本次发布的修改说明
├── BUILD.md                 构建步骤（如何从源码产出该二进制）
└── DEPENDENCIES.md          依赖清单与许可证
```

### 打包脚本

```bash
#!/usr/bin/env bash
set -euo pipefail
VERSION="$1"

git archive --format=tar.gz \
    --prefix="source-${VERSION}/" \
    -o "source-${VERSION}.tar.gz" HEAD

# 补入构建元数据
mkdir -p /tmp/srcmeta
cat > /tmp/srcmeta/BUILD.md <<EOF
# 构建说明

版本: ${VERSION}
提交: $(git rev-parse HEAD)
构建时间: $(date -Iseconds)

## 步骤
1. 安装依赖: npm ci
2. 构建: npm run build
3. 产物位于 dist/
EOF
tar -rf "source-${VERSION}.tar" -C /tmp/srcmeta BUILD.md
gzip -f "source-${VERSION}.tar"

sha256sum "source-${VERSION}.tar.gz" > "source-${VERSION}.tar.gz.sha256"
```

### 校验

发布前实测一次：解压源码包，按 `BUILD.md` 走一遍，确认能产出相同产物。**没验证过的源码包等于没有源码包。**

---

## 阶段 5：发布

### 同步发布三件东西

| 产物 | 位置 | 要求 |
|---|---|---|
| 二进制 / 镜像 | release 页 / registry | — |
| 源码包 | **同一 release 页** | 无需登录、免费 |
| SBOM | 同一 release 页 | 机器可读格式 |

### Release Notes 模板

```markdown
## v1.2.3

### 变更
- ...

### 合规信息

- 本版本包含依 AGPL-3.0 授权的软件
- 完整对应源代码：`source-1.2.3.tar.gz`（本页附件）
- 构建说明：见源码包内 `BUILD.md`
- 组件清单（SBOM）：`sbom-1.2.3.json`（本页附件）
- 许可证全文：[LICENSE](链接)
- 本程序不附带任何担保
```

### Web 服务发布

如果发布的是 SaaS，额外检查：

- [ ] 登录页/关于页有源码获取入口
- [ ] 入口指向**本版本**的源码
- [ ] 链接已实测可访问
- [ ] 界面上有版权与无担保声明

---

## 阶段 6：发布后

### 持续义务

第 13 条的义务是**持续**的 —— 只要服务在跑，源码就必须可得。

| 动作 | 频率 |
|---|---|
| 源码链接可用性监控 | 实时，5 分钟一次 |
| SBOM 归档 | 每次发布 |
| 源码包归档 | 每次发布，保留 3 年以上 |
| 合规记录复核 | 每 6 个月 |

### 监控配置

```yaml
# 伪代码
- name: source-availability
  url: https://example.com/source/latest.tar.gz
  interval: 5m
  expect:
    status: 200
    content_type: application/gzip
  alert: pagerduty
```

**最常见的翻车方式**：上线时做了源码页，半年后重构网站，链接挂了。**必须监控。**

---

## 门禁设计

### 三级门禁

| 级别 | 触发 | 检查内容 | 失败后果 |
|---|---|---|---|
| **L1 提交** | 每次 push | 密钥扫描、LICENSE 存在 | 阻塞合并 |
| **L2 构建** | PR / merge | 许可证扫描、SBOM 生成 | 阻塞合并 |
| **L3 发布** | tag / release | 源码包完整性、可复现构建、链接可用 | **阻塞发布** |

### L3 是最后一道防线

L1/L2 可以宽松，**L3 必须严格** —— 一旦发布，义务就已经产生。

---

## 自动化脚本

### 一键合规检查

```bash
#!/usr/bin/env bash
# check-compliance.sh
set -euo pipefail

fail() { echo "::error::$1"; exit 1; }

echo "[1/6] LICENSE 检查"
test -f LICENSE || fail "缺少 LICENSE 文件"
head -5 LICENSE | grep -qi "GNU AFFERO GENERAL PUBLIC LICENSE" || fail "LICENSE 不是 AGPL-3.0"

echo "[2/6] 必需文档检查"
for f in README.md CLA.md CONTRIBUTING.md COMMERCIAL.md TRADEMARK.md; do
  test -f "$f" || fail "缺少 $f"
done

echo "[3/6] SBOM 生成"
syft dir:. -o cyclonedx-json=sbom.json -q

echo "[4/6] 禁止许可证检查"
if jq -r '.components[]?.licenses[]?.license.id // empty' sbom.json \
   | grep -E 'GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC'; then
  fail "发现禁止使用的许可证"
fi

echo "[5/6] 密钥扫描"
gitleaks detect --no-git --source . -v || fail "发现疑似密钥"

echo "[6/6] 内部链接检查"
while IFS= read -r md; do
  dir=$(dirname "$md")
  while IFS= read -r link; do
    [ -z "$link" ] && continue
    case "$link" in http*|mailto*) continue ;; esac
    [ -f "$dir/$link" ] || fail "$md 中的链接失效: $link"
  done < <(grep -oE '\]\([A-Za-z0-9_./-]+\.md(#[^)]*)?\)' "$md" 2>/dev/null \
             | sed -E 's/^\]\(//; s/\)$//; s/#.*$//' | sort -u)
done < <(find . -name '*.md' -not -path './.git/*')

echo "✅ 全部通过"
```

---

## 回滚与热修

### 发现合规问题时

1. **立即停止进一步分发**；
2. 评估影响范围（哪些版本、哪些客户）；
3. 若能在 **30 天内**改正，依第 8 条可获永久恢复；
4. 若无法开源，联系商业授权；
5. 记录处理过程（留痕）。

### 热修发布

热修也必须走完整 L3 门禁 —— **紧急不是跳过合规的理由**。反而紧急发布更容易漏掉源码包。

---

## 相关文件

- [compliance-playbook.md](compliance-playbook.md) —— 完整合规操作
- [audit-checklist.md](audit-checklist.md) —— 审计清单
- [sbom-guide.md](sbom-guide.md) —— SBOM 实操
- [`.github/workflows/license-check.yml`](https://github.com/Lucas8888-admin/agentdev/blob/main/.github/workflows/license-check.yml) —— 本项目的 CI 示例
