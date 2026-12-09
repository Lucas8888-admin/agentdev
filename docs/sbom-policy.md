# SBOM 政策

> 一份可直接采用的内部政策，规定 SBOM 的生成、内容、归档与使用。

## 一、目的

确保公司能随时回答以下问题：

1. 我们的产品用了哪些第三方组件？
2. 每个组件是什么许可证？
3. 有没有禁止使用的许可证？
4. 某个 CVE 爆发时，我们哪些产品受影响？

## 二、适用范围

- 自主开发并对外分发的软件
- 对外提供的网络服务
- 交付给客户的定制开发
- 嵌入硬件的固件
- 内部使用但含 copyleft 组件的系统

## 三、格式要求

| 项目 | 要求 |
|---|---|
| 格式 | CycloneDX JSON（默认）或 SPDX JSON |
| 版本 | CycloneDX ≥ 1.5；SPDX ≥ 2.3 |
| 编码 | UTF-8 |
| 文件命名 | `sbom-<产品>-<版本>-<日期>.json` |

## 四、内容要求

### 必备字段

| 字段 | 说明 | 缺失后果 |
|---|---|---|
| `components[].name` | 组件名 | 无法识别 |
| `components[].version` | **精确版本**，不用范围 | 无法确定实际版本 |
| `components[].licenses[].license.id` | SPDX 标识符 | 无法判断合规 |
| `components[].purl` | 包唯一标识 | 无法关联漏洞库 |
| `dependencies` | 依赖关系 | 无法评估影响范围 |

### 禁止出现的值

- `licenses` 为空
- `license.id` 为 `NOASSERTION`
- `version` 为范围表达式（如 `^1.2.0`）

**出现任一项，SBOM 视为不合格。**

### 覆盖范围

- 必须从**最终产物**生成（容器镜像、二进制、固件），不是从源码目录
- 必须包含传递依赖
- 必须包含系统库（容器扫描自动包含；裸机需手工记录）

## 五、生成要求

### 时机

| 时点 | 要求 |
|---|---|
| 每次发布 | 必须 |
| 新增/升级依赖 | 必须 |
| 更换基础镜像 | 必须 |
| 修改构建流程 | 必须 |
| 日常开发 | 建议每周 |

### 工具

| 场景 | 工具 |
|---|---|
| 通用 | syft |
| 容器镜像 | syft / trivy |
| Node.js | @cyclonedx/cyclonedx-npm |
| Python | cyclonedx-py |
| Java | cyclonedx-maven-plugin |
| Go | syft（依赖信息编译进二进制） |
| Rust | cargo-cyclonedx |

**统一使用 syft 作为兜底**，保证格式一致。

## 六、校验要求

SBOM 生成后必须通过以下校验：

```bash
# 1. 无禁止类许可证
deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC'
jq -r '.components[]?.licenses[]?.license.id // empty' sbom.json | grep -E "$deny" && exit 1

# 2. 无未声明许可证
n=$(jq '[.components[]? | select((.licenses // []) | length == 0)] | length' sbom.json)
[ "$n" -eq 0 ] || exit 1

# 3. 版本不是范围
jq -r '.components[]?.version // empty' sbom.json | grep -E '[\^~><=*]' && exit 1

# 4. 有 purl
jq -r '.components[]? | select(.purl == null) | .name' sbom.json
```

**四项全过才算合格。**

## 七、归档要求

### 存储结构

```
artifacts/
└── <产品>/
    └── <版本>/
        ├── sbom.json
        ├── sbom.json.sha256
        ├── source-<版本>.tar.gz
        ├── source-<版本>.tar.gz.sha256
        ├── build-manifest.json
        ├── vulnerability-report.json
        └── compliance-record.md
```

### 保存期限

| 材料 | 期限 |
|---|---|
| SBOM | 产品生命周期 + 3 年 |
| 源码包 | 同上 |
| 构建环境快照 | 同上 |
| 漏洞扫描报告 | 同上 |
| 判定记录 | 同上 |
| 商业授权协议 | 永久 |

### 存储位置

- **不得**只存在 CI 的临时 artifact 中（通常 90 天过期）
- 应存在公司长期存储（对象存储、文档管理系统）
- 应有备份

## 八、使用要求

### 合规用途

1. 每次发布前比对 SBOM 差异，识别新增 copyleft 组件；
2. 新增 copyleft 组件须有架构判定记录；
3. 每季度抽查 SBOM 与实际产物是否一致。

### 安全用途

1. 新 CVE 公布后，24 小时内用 SBOM 定位受影响产品；
2. 漏洞修复后重新生成 SBOM；
3. 依赖升级前检查许可证是否变化。

### 对外提供

| 对象 | 提供内容 |
|---|---|
| 客户（要求时） | 完整 SBOM |
| 客户（未要求） | 精简版（只列有披露义务的组件） |
| 审计方 | 完整 SBOM + 判定记录 |
| 监管机构 | 按监管要求 |

**注意**：AGPL 只要求提供**对应源码**，不要求提供 SBOM。对外提供 SBOM 是商业选择，不是法律义务。

## 九、职责

| 角色 | 职责 |
|---|---|
| 研发 | 生成 SBOM、保证构建可复现 |
| 安全 | 关联漏洞库、响应 CVE |
| 法务 | 审查许可证、判定合规 |
| 运维 | 归档、备份、可用性 |
| 合规专员 | 校验、抽查、维护台账 |

## 十、违规处理

| 情况 | 处理 |
|---|---|
| 发布无 SBOM | 补生成后重新发布 |
| SBOM 含禁止类许可证 | 立即替换组件或启动豁免流程 |
| SBOM 与实际不符 | 重新生成并审计原因 |
| SBOM 过期 > 90 天 | 限期更新 |

## 十一、附则

本政策每年评审一次，由合规专员负责维护。

---

## 附：一键生成与校验脚本

```bash
#!/usr/bin/env bash
# sbom-pipeline.sh <产物路径> <产品名> <版本>
set -euo pipefail

ARTIFACT="${1:?usage: sbom-pipeline.sh <artifact> <product> <version>}"
PRODUCT="${2:?}"
VERSION="${3:?}"
DATE=$(date +%F)
OUT="sbom-${PRODUCT}-${VERSION}-${DATE}.json"

echo "[1/5] 生成 SBOM"
syft "$ARTIFACT" -o "cyclonedx-json=${OUT}" -q

echo "[2/5] 校验禁止类许可证"
deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC|NOASSERTION'
if jq -r '.components[]?.licenses[]?.license.id // empty' "$OUT" | grep -E "$deny"; then
  echo "::error::发现禁止类许可证"; exit 1
fi

echo "[3/5] 校验未声明许可证"
n=$(jq '[.components[]? | select((.licenses // []) | length == 0)] | length' "$OUT")
[ "$n" -eq 0 ] || { echo "::error::$n 个组件未声明许可证"; exit 1; }

echo "[4/5] 校验版本号"
if jq -r '.components[]?.version // empty' "$OUT" | grep -qE '[\^~><=*]'; then
  echo "::error::版本号含范围表达式"; exit 1
fi

echo "[5/5] 生成校验和"
sha256sum "$OUT" > "${OUT}.sha256"

echo "✅ 完成: $OUT"
jq -r '"组件总数: \(.components | length)"' "$OUT"
```

---

## 相关文件

- [sbom-guide.md](sbom-guide.md) —— SBOM 实操指南
- [dependency-policy.md](dependency-policy.md) —— 依赖政策
- [release-process.md](release-process.md) —— 发布流程
- [security-compliance.md](security-compliance.md) —— 安全与合规交叉
