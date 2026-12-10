# 模板：许可证策略配置

> 用途：给 CI 一份机器可读的依赖许可证策略——哪些直接放行、哪些要人工评审、哪些拒绝。
> 文件名建议：`.license-policy.yml`，放仓库根目录。

---

## 0. 填表须知

- 这份文件解决的是「**依赖**」的许可证，不是本项目的许可证。本项目是 AGPL-3.0，见 [../agpl-guide.md](../agpl-guide.md)。
- 策略只有配上 SBOM 才有用。没有 SBOM 的策略文件只是一份愿望清单，见 [../sbom-operations.md](../sbom-operations.md)。
- `allow` 里放的是「闭着眼睛也能进产物」的许可证。任何需要思考的，放 `review`。
- `deny` 里的 `NOASSERTION` 和空值不要删。没有许可证的代码默认保留全部权利，这是最常见的踩坑点。
- 改这份文件要走代码评审。放宽一条策略等于放宽一整类依赖。

---

## 1. 策略文件

```yaml
version: 1

# 直接通过，无需人工评审
allow:
  - MIT
  - BSD-2-Clause
  - BSD-3-Clause
  - ISC
  - Apache-2.0
  - MPL-2.0
  - CC0-1.0
  - Unlicense
  - 0BSD
  - AGPL-3.0-only
  - AGPL-3.0-or-later
  - GPL-3.0-only
  - GPL-3.0-or-later
  - LGPL-3.0-only
  - LGPL-3.0-or-later

# 需人工确认后才能引入
review:
  - LGPL-2.1-only
  - LGPL-2.1-or-later
  - EPL-2.0
  - GPL-2.0-or-later
  - CC-BY-4.0          # 仅限文档/素材
  - CC-BY-SA-4.0       # 仅限文档/素材

# 直接拒绝
deny:
  - GPL-2.0-only       # 与 GPL-3.0/AGPL-3.0 不兼容
  - CDDL-1.0
  - CDDL-1.1
  - SSPL-1.0
  - Elastic-2.0
  - BUSL-1.1
  - Commons-Clause
  - CC-BY-NC-4.0
  - CC-BY-NC-SA-4.0
  - NOASSERTION        # 无许可证 = 保留全部权利
  - ""                 # 空值同上

# 按范围区分（可选）
scopes:
  production:
    # 进产物的依赖，按上面的规则
    inherit: true

  development:
    # 仅开发时使用，可放宽
    allow_extra:
      - GPL-2.0-only    # 仅本地工具，不进产物
    deny: []

  test:
    inherit: development

# 豁免（需维护者批准，有期限）
exemptions:
  # - package: some-lib
  #   version: "1.2.3"
  #   license: GPL-2.0-only
  #   reason: 仅在测试中使用，不进产物
  #   approved_by: maintainer
  #   approved_at: 2026-12-09
  #   expires: 2027-12-09

# 通知
notify:
  on_deny: fail          # fail | warn
  on_review: comment     # comment | warn | fail
  on_exemption_expired: fail
```

---

## 2. 配套的检查脚本

```bash
# 用 cdxgen / syft 生成 SBOM 后比对
syft dir:. -o cyclonedx-json=sbom.json
```

```python
import json, yaml, sys

policy = yaml.safe_load(open('.license-policy.yml'))
sbom = json.load(open('sbom.json'))
allow = set(policy['allow'])
deny = set(policy['deny'])
review = set(policy['review'])

bad = []
for c in sbom.get('components', []):
    for l in c.get('licenses', []):
        lid = l.get('license', {}).get('id')
        if lid in deny or lid is None:
            bad.append((c['name'], c.get('version'), lid))

if bad:
    for b in bad:
        print(f"::error::{b[0]}@{b[1]} 许可证 {b[2]}")
    sys.exit(1)
print("OK")
```

注意脚本只查了 `deny` 和「无许可证」，`review` 命中的要另外输出成评论。真要落地，建议直接用现成工具（`pnpm licenses list`、`license-checker`、`ort`），不要长期维护这段示例。

---

## 3. 调整建议

| 项目类型 | 调整 |
|---|---|
| 闭源商业产品 | 把 AGPL-3.0 移入 `review` 或 `deny` |
| 开源项目 | 保持默认 |
| 库（被广泛依赖） | 把 GPL 系列移入 `review` |
| 内部工具 | 可大幅放宽 |

---

## 相关

- [../sbom-operations.md](../sbom-operations.md) —— SBOM 怎么生成、怎么用
- [../supply-chain-security.md](../supply-chain-security.md) —— 供应链风险的完整视角
- [../dependency-policy.md](../dependency-policy.md) —— 引入依赖的决策流程
- [../licensing-matrix.md](../licensing-matrix.md) —— 许可证兼容性矩阵
