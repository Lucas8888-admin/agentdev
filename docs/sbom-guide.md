# SBOM 实操指南

> SBOM（Software Bill of Materials，软件物料清单）是开源合规的基础设施。
> 没有 SBOM，你无法回答「我们用了什么」，也就无法回答「我们是否合规」。

## 目录

- [为什么需要 SBOM](#为什么需要-sbom)
- [标准格式](#标准格式)
- [生成工具](#生成工具)
- [按语言生成](#按语言生成)
- [SBOM 应包含什么](#sbom-应包含什么)
- [集成到 CI](#集成到-ci)
- [维护与归档](#维护与归档)
- [常见问题](#常见问题)

---

## 为什么需要 SBOM

### 三个必须回答的问题

| 问题 | 没有 SBOM 时的答案 |
|---|---|
| 我们用了哪些开源组件？ | 「大概有几百个吧」 |
| 这些组件是什么许可证？ | 「主要是 MIT 吧」 |
| 有没有禁止使用的许可证？ | 「应该没有」 |

**这三个答案在尽调、审计、诉讼中都是零分。**

### SBOM 的实际用途

1. **合规审计** —— 快速筛出 AGPL/GPL 组件
2. **漏洞响应** —— Log4Shell 这类事件爆发时，5 分钟内定位影响范围
3. **并购尽调** —— 买方必查项
4. **客户问询** —— 金融、医疗、政企客户常要求提供
5. **投标文件** —— 越来越多标书要求附 SBOM
6. **供应链安全** —— 监管要求（如美国 EO 14028，中国等保）

---

## 标准格式

| 格式 | 标准 | 特点 | 推荐场景 |
|---|---|---|---|
| **CycloneDX** | OWASP | 轻量、JSON/XML、生态好 | **推荐**，最通用 |
| **SPDX** | Linux Foundation | ISO/IEC 5962 国际标准 | 需要 ISO 认证时 |
| **SWID** | ISO/IEC 19770-2 | 标签式 | 商业软件分发 |

**建议**：默认用 **CycloneDX JSON**，需要 ISO 标准时用 **SPDX**。

### CycloneDX 最小示例

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "metadata": {
    "timestamp": "2026-12-09T17:00:00Z",
    "component": {
      "type": "application",
      "name": "my-project",
      "version": "1.2.3"
    }
  },
  "components": [
    {
      "type": "library",
      "name": "lodash",
      "version": "4.17.21",
      "purl": "pkg:npm/lodash@4.17.21",
      "licenses": [{"license": {"id": "MIT"}}]
    },
    {
      "type": "library",
      "name": "some-gpl-lib",
      "version": "2.0.0",
      "purl": "pkg:npm/some-gpl-lib@2.0.0",
      "licenses": [{"license": {"id": "GPL-2.0-only"}}]
    }
  ]
}
```

**关键字段**：

- `licenses[].license.id` —— 必须是 SPDX 标识符
- `purl` —— 包的唯一标识（Package URL）
- `version` —— 精确版本，不能用范围

---

## 生成工具

### 通用工具

| 工具 | 支持范围 | 特点 |
|---|---|---|
| **syft** | 多语言 + 容器镜像 + 文件系统 | **首选**，单二进制，无需运行时 |
| **cdxgen** | 多语言 + 容器 | CycloneDX 官方工具 |
| **trivy** | 镜像 + 文件系统 + SBOM | 兼做漏洞扫描 |
| **fossa** | 多语言 | 商业，合规能力强 |

### 安装 syft

```bash
curl -sSfL https://raw.githubusercontent.com/anchore/syft/main/install.sh \
  | sh -s -- -b ~/.local/bin
```

### 基本用法

```bash
# 扫描目录
syft dir:. -o cyclonedx-json=sbom.json

# 扫描容器镜像
syft registry:ghcr.io/org/app:1.2.3 -o cyclonedx-json=sbom.json

# 扫描本地镜像
syft docker:app:latest -o spdx-json=sbom.spdx.json

# 人类可读的表格
syft dir:. -o table
```

---

## 按语言生成

### Node.js / npm

```bash
npx @cyclonedx/cyclonedx-npm --output-file sbom.json
# 或
syft dir:. -o cyclonedx-json=sbom.json
```

**注意**：`package-lock.json` 必须入库，否则无法解析传递依赖。

### Python

```bash
# 基于虚拟环境
pip install cyclonedx-bom
cyclonedx-py environment -o sbom.json

# 基于 requirements.txt
cyclonedx-py requirements requirements.txt -o sbom.json
```

**注意**：`requirements.txt` 应锁定版本（`==`），否则无法确定实际版本。

### Go

```bash
go version -m ./binary      # 从二进制读取
syft dir:. -o cyclonedx-json=sbom.json
```

Go 的优势是依赖信息**编译进二进制**，可直接从产物提取。

### Java / Maven / Gradle

```bash
# Maven
mvn org.cyclonedx:cyclonedx-maven-plugin:makeAggregateBom

# Gradle
plugins { id("org.cyclonedx.bom") version "1.8.2" }
./gradlew cyclonedxBom
```

### Rust / Cargo

```bash
cargo install cargo-cyclonedx
cargo cyclonedx --format json
```

### C / C++

```bash
# 系统包
dpkg-query -W -f='${Package} ${Version}\n' > deps.txt
# 或
syft dir:. -o cyclonedx-json=sbom.json
```

C/C++ 是最难的 —— 没有标准依赖管理，需要额外记录静态链接的库。

### 容器镜像

```bash
syft registry:ghcr.io/org/app:1.2.3 -o cyclonedx-json=sbom.json
```

**推荐做法**：从**最终镜像**生成 SBOM，而不是从源码目录 —— 镜像里才是实际分发的内容。

---

## SBOM 应包含什么

### 最低要求

- [ ] 组件名称
- [ ] 精确版本
- [ ] 许可证（SPDX 标识符）
- [ ] 包标识（purl 或 CPE）
- [ ] 依赖关系（谁依赖谁）

### 进阶要求

- [ ] 哈希（校验完整性）
- [ ] 来源（从哪个仓库获取）
- [ ] 是否直接依赖
- [ ] 已知漏洞（可与漏洞库关联）

### 常见缺失

| 缺失 | 后果 |
|---|---|
| 无许可证字段 | 无法判断合规性 |
| 版本写成范围（`^1.2.0`） | 无法确定实际版本 |
| 只含直接依赖 | 漏掉 90% 的传递依赖 |
| 从源码目录生成而非镜像 | 与实际分发内容不符 |
| 未记录系统库 | 遗漏 C/C++ 依赖 |

---

## 集成到 CI

### GitHub Actions 示例

```yaml
name: sbom

on:
  release:
    types: [published]
  push:
    branches: [main]

jobs:
  sbom:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: 安装 syft
        uses: anchore/sbom-action/download-syft@v0

      - name: 生成 SBOM
        run: syft dir:. -o cyclonedx-json=sbom.json

      - name: 检查禁止许可证
        run: |
          set -e
          deny='GPL-2.0-only|CDDL|SSPL|Elastic-2.0|BUSL|CC-BY-NC'
          if jq -r '.components[]?.licenses[]?.license.id // empty' sbom.json \
               | grep -E "$deny"; then
            echo "::error::发现禁止使用的许可证"
            exit 1
          fi

      - name: 检查未声明许可证
        run: |
          set -e
          n=$(jq '[.components[]? | select((.licenses // []) | length == 0)] | length' sbom.json)
          [ "$n" -eq 0 ] || { echo "::error::$n 个组件未声明许可证"; exit 1; }

      - name: 上传 SBOM
        uses: actions/upload-artifact@v4
        with:
          name: sbom
          path: sbom.json

      - name: 附加到 Release
        if: github.event_name == 'release'
        uses: softprops/action-gh-release@v2
        with:
          files: sbom.json
```

### 门禁设计

| 检查 | 失败处理 |
|---|---|
| 生成失败 | 阻塞发布 |
| 禁止许可证 | 阻塞合并 |
| 未声明许可证 | 阻塞合并（或要求逐项豁免） |
| SBOM 过期（> 90 天） | 提醒 |

---

## 维护与归档

### 归档要求

| 项目 | 期限 | 理由 |
|---|---|---|
| 每个发布版本的 SBOM | 产品生命周期 + 3 年 | 应对审计与诉讼 |
| 源码包 | 同上 | AGPL 第 6 条要求 |
| 构建环境快照 | 同上 | 证明可复现 |
| 判定记录 | 同上 | 证明当时做了合理判断 |

### 存储位置

```
artifacts/
└── v1.2.3/
    ├── sbom.json
    ├── source-1.2.3.tar.gz
    ├── source-1.2.3.tar.gz.sha256
    ├── build-manifest.json
    └── compliance-record.md
```

**不要只存在 CI 的临时存储里** —— CI 的 artifact 通常 90 天过期。

---

## 常见问题

**Q：SBOM 要多细？**
A：能回答「这个组件是什么版本、什么许可证」即可。不需要列出每个源文件。

**Q：要不要包含开发依赖？**
A：**分发产物用生产依赖，源码包用全部依赖**。两者分开生成。

**Q：系统库怎么处理？**
A：容器镜像扫描会自动包含。裸机部署需手工记录 `dpkg -l` 或 `rpm -qa`。

**Q：SBOM 会不会泄露商业机密？**
A：SBOM 只列组件名与版本，不含你的代码。但可能暴露技术栈，敏感项目可只对客户提供。

**Q：许可证字段写 `NOASSERTION` 怎么办？**
A：必须逐个查明。查不到就视为「保留全部权利」，不可使用。

**Q：一个组件有多个许可证怎么写？**
A：全部列出。多个许可证通常表示「任选其一」（OR）或「必须同时满足」（AND），需在 `expression` 字段中表达。

**Q：要不要把 SBOM 提交到 git？**
A：不必要，且会让仓库膨胀。放 CI artifact 或 release 附件即可。

**Q：多久更新一次？**
A：每次发布更新。日常开发可每周生成一次做趋势监控。

---

## 相关文件

- [release-process.md](release-process.md) —— 发布流程中的合规步骤
- [audit-checklist.md](audit-checklist.md) —— 审计清单
- [dependency-policy.md](dependency-policy.md) —— 依赖引入政策
- [licensing-matrix.md](licensing-matrix.md) —— 许可证兼容性
