# 模板：许可证策略配置

> 用途：为 CI 提供机器可读的依赖许可证策略，界定直接放行、人工评审与拒绝三类处置。
> 文件名建议：`.license-policy.yml`，置于仓库根目录。

---

## 0. 填表须知

- 本文件针对「**依赖**」的许可证，而非本项目的许可证。本项目以 AGPL-3.0 授权，见 [../agpl-guide.md](../agpl-guide.md)。
- 策略须与 SBOM 配合方能生效。无 SBOM 支撑的策略文件不具执行意义，见 [../sbom-operations.md](../sbom-operations.md)。
- `allow` 项载明可直接进入产物的许可证；凡需人工判断者，列入 `review`。
- `deny` 中的 `NOASSERTION` 与空值不得删除。无许可证的代码默认保留全部权利，此为最常见的风险点。
- 本文件的变更须经代码评审。放宽一条策略即等同于放宽一整类依赖。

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

# 需人工确认后方可引入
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
    # 进入产物的依赖，适用上述规则
    inherit: true

  development:
    # 仅开发期使用，可放宽
    allow_extra:
      - GPL-2.0-only    # 仅本地工具，不进入产物
    deny: []

  test:
    inherit: development

# 豁免（需维护者批准，载明期限）
exemptions:
  # - package: some-lib
  #   version: "1.2.3"
  #   license: GPL-2.0-only
  #   reason: 仅在测试中使用，不进入产物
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
# 以 cdxgen / syft 生成 SBOM 后比对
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

上述脚本仅检查 `deny` 与「无许可证」两项，`review` 命中的组件须另行输出为评审评论。实际部署时，宜直接采用成熟工具（`pnpm licenses list`、`license-checker`、`ort`），不宜长期维护此示例代码。

---

## 3. 调整建议

| 项目类型 | 调整 |
|---|---|
| 闭源商业产品 | 将 AGPL-3.0 移入 `review` 或 `deny` |
| 开源项目 | 保持默认配置 |
| 库（被广泛依赖） | 将 GPL 系列移入 `review` |
| 内部工具 | 可大幅放宽 |

---

## 相关

- [../sbom-operations.md](../sbom-operations.md) —— SBOM 的生成与使用
- [../supply-chain-security.md](../supply-chain-security.md) —— 供应链风险的完整视角
- [../dependency-policy.md](../dependency-policy.md) —— 引入依赖的决策流程
- [../licensing-matrix.md](../licensing-matrix.md) —— 许可证兼容性矩阵
