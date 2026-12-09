# Template: Source Offer Page (SaaS UI)

> Satisfies AGPL-3.0 Section 13. Place in "About", "Legal", or the footer — **must be
> prominently visible**. Replace `<...>` with actual values.

```markdown
## Open Source License

This service is built on agentdev, licensed under the
[GNU Affero General Public License v3.0](<license link>).

In accordance with AGPL-3.0 Section 13, the complete Corresponding Source of this
service is available here:

- **Source download**: <source package link>
- **Build instructions**: <BUILD.md link>
- **Full license text**: <LICENSE link>
- **SBOM**: <sbom.json link>

Modifications to the original code are documented in `CHANGES.md` inside the source
package.

This program is distributed WITHOUT ANY WARRANTY; see the license for details.

For commercial licensing (closed-source use), contact <contact>.
```

## Placement

| Location | Prominence | Recommended |
|---|---|---|
| Login page footer | High (all users see it) | ★★★ |
| About page | High | ★★★ |
| Legal / Terms page | Medium-high | ★★ |
| Deep in settings | Low | ✗ |
| Only in documentation | Very low | ✗ |
| Only in API docs | Medium (for API users) | ★★ |

**"Prominent" means it cannot be buried several clicks deep.**

## Checklist

- [ ] Points to **your** version's source, not upstream
- [ ] Accessible without login
- [ ] Permanently live (monitored)
- [ ] The package contains the complete Corresponding Source including build scripts
- [ ] The source matches what is running
- [ ] Copyright and no-warranty notices present
- [ ] API services also link it in their documentation
