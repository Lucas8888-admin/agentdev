# 变更记录

本文件记录项目在**授权与合规层面**的变更。代码变更请见 git 历史与 Release Notes。

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)。

## 授权变更历史

| 日期 | 许可证 | 说明 |
|---|---|---|
| 2026-12-09 | **AGPL-3.0** | 当前生效。新增第 13 条网络使用条款 |
| 2026-12-09 | GPL-3.0 | 短暂使用，未新增网络条款 |
| 2026-12-09 | MIT | 初始许可证 |

> **重要**：许可证变更只对**变更之后的提交**生效。变更之前的提交，仍按该提交当时的许可证授权。任何人在 git 历史中 checkout 到旧提交，仍可按当时的许可证（MIT 或 GPL-3.0）使用那部分代码。这是开源授权的不可撤销性，无法通过后续变更撤回。

---

## [1.1.0] - 2026-12-09

### 新增

- **可搜索文档站**（VitePress）：110 个页面，中文分词搜索，侧边栏按用途分组
  - 中文搜索用「单字 + 二元组」分词，解决 CJK 无空格导致的召回问题（索引 27,299 个词元）
  - 侧边栏由脚本从各文件 H1 自动生成，`docs:check` 保证无页面遗漏
  - 构建启用严格死链检查（`ignoreDeadLinks: false`）
- `docs/agpl-text.md`：构建时引入仓库根的 `LICENSE`，让权威英文全文可被搜索
- `docs/templates/index.md` 与 `docs/en/templates/index.md`：模板索引页
- 英文模板补齐 `commercial-license-agreement.en.md`、`dmca-response.en.md`
- `.github/workflows/docs.yml`：构建并部署到 GitHub Pages

### 修复

- 40 处死链：指向原始 `LICENSE` 文件的链接改为站内全文页；目录链接改为索引页
- `third-party-notices.md` 及其英文版：外层围栏改为四个反引号，避免内层代码块提前闭合（GitHub 上同样显示错误）
- `docs/training-outline.md` 指向 `../templates/` 的目录链接少了一层

## [Unreleased]

### 计划中

- 补充英文版文档
- 补充 SBOM 生成脚本
- 补充源码获取入口的参考实现

---

## [1.0.0] - 2026-12-09

### 授权

- **改为 AGPL-3.0**：从 GPL-3.0 迁移，新增网络使用条款（第 13 条），堵住 SaaS 场景的闭源漏洞
- 采用**双许可模式**：开源走 AGPL-3.0，闭源商用走商业授权

### 新增文档

- `COMMERCIAL.md` —— 商业授权判断流程、授权类型、申请方式
- `CLA.md` —— 贡献者许可协议（13 条，含企业贡献者流程）
- `CONTRIBUTING.md` —— 贡献流程、提交规范、依赖政策、评审标准
- `TRADEMARK.md` —— 商标与名称使用政策、fork 命名指引、违规处理流程
- `SECURITY.md` —— 漏洞披露流程与响应时限
- `CODE_OF_CONDUCT.md` —— 行为准则
- `CHANGELOG.md` —— 本文件

### 新增文档（docs/）

- `docs/agpl-guide.md` —— AGPL-3.0 第 0–17 条逐条解读
- `docs/compliance-playbook.md` —— 企业合规操作手册（角色分工、判定流程、交付物模板、审计留痕）
- `docs/licensing-matrix.md` —— 20+ 种许可证兼容性矩阵与组合规则
- `docs/enforcement.md` —— 违约后果、中国司法判例、维权路径
- `docs/faq.md` —— 70 条常见问题
- `docs/glossary.md` —— 术语表

### 新增工程化配置

- `.github/PULL_REQUEST_TEMPLATE.md` —— PR 模板（含 CLA 声明位）
- `.github/ISSUE_TEMPLATE/` —— Issue 模板（bug / 功能建议 / 授权咨询）
- `.github/workflows/license-check.yml` —— 许可证文件一致性检查

### 修复

- 修正 README 标题：重命名仓库后标题仍为旧名称

### 变更

- README 重写为授权与合规总览，含快速判断决策树、合规自查清单、完整文档索引

---

## [0.2.0] - 2026-12-09

### 变更

- 许可证从 MIT 改为 GPL-3.0
- README 新增 License 段落

---

## [0.1.0] - 2026-12-09

### 新增

- 项目初始化
- 采用 MIT 许可证
