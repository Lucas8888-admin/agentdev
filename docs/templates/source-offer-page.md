# 模板：SaaS 界面上的源码获取入口

> 用途：满足 AGPL-3.0 第 13 条的要求。置于「关于」「法律信息」页或页脚，且须显著可见。
> 将 `<>` 中的内容替换为实际信息。

---

## 中文版

```markdown
## 开源许可

本服务基于 agentdev 构建，该项目以
[GNU Affero General Public License v3.0](<许可证链接>)
授权。

依据 AGPL-3.0 第 13 条，本服务的完整对应源代码可在此获取：

- **源码下载**：<源码包下载链接>
- **构建说明**：<BUILD.md 链接>
- **许可证全文**：<LICENSE 链接>
- **组件清单（SBOM）**：<sbom.json 链接>

本服务对原始代码的修改记录见源码包中的 `CHANGES.md`。

本程序不附带任何担保，详见许可证全文。

如需闭源使用，请联系 <联系方式> 取得商业授权。
```

---

## English version

```markdown
## Open Source License

This service is built on agentdev, licensed under the
[GNU Affero General Public License v3.0](<license link>).

In accordance with AGPL-3.0 Section 13, the complete Corresponding Source
of this service is available here:

- **Source download**: <source package link>
- **Build instructions**: <BUILD.md link>
- **Full license text**: <LICENSE link>
- **SBOM**: <sbom.json link>

Modifications to the original code are documented in `CHANGES.md`
inside the source package.

This program is distributed WITHOUT ANY WARRANTY; see the license for details.

For commercial licensing (closed-source use), contact <contact>.
```

---

## 放置位置建议

| 位置 | 显著性 | 推荐度 |
|---|---|---|
| 登录页页脚 | 高（所有用户可见） | ★★★ |
| 「关于」页 | 高 | ★★★ |
| 「法律信息」/「条款」页 | 中高 | ★★ |
| 设置页深层页面 | 低 | ✗ |
| 仅在文档中提及 | 极低 | ✗ |
| 仅在 API 文档中 | 中（对 API 用户足够） | ★★ |

**「显著」的要求为：不得置于需经多层点击方可到达的位置。**

---

## 检查清单

- [ ] 链接指向**我方发布的版本**的源码，而非上游原版
- [ ] 链接无需登录即可访问
- [ ] 链接长期有效（有监控）
- [ ] 源码包包含完整对应源码（含构建脚本）
- [ ] 源码版本与线上运行版本一致
- [ ] 载有版权声明与无担保声明
- [ ] API 服务在 API 文档中亦有入口
