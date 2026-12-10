# Template: Third-Party Notices

> Distributed with the artifact. Suggested filename: `THIRD_PARTY_NOTICES.md`
> or `NOTICE`.

````markdown
# Third-Party Notices

This product includes the following third-party open source components. Copyright in
each component remains with its respective authors, and each is used under its own
license terms.

---

## 1. agentdev

- **Version**:
- **License**: GNU Affero General Public License v3.0
- **Project**:
- **Copyright**: Copyright (C) 2026 Lucas8888-admin
- **Full license text**: see the `LICENSE` file shipped with this product

Modifications to the original code are documented in `CHANGES.md`. Under AGPL-3.0
Section 13, the complete Corresponding Source is available at: <URL>

---

## 2. <Component name>

- **Version**:
- **License**: MIT
- **Project**:
- **Copyright**: Copyright (c) <year> <author>

```
<full MIT license text>
```

---

## 3. <Component name>

- **Version**:
- **License**: Apache License 2.0
- **Project**:
- **Copyright**: Copyright <year> <author>
- **NOTICE**: <attach the upstream NOTICE if present>

```
<full Apache-2.0 license text>
```

---

## Summary

| Component | Version | License | Modified |
|---|---|---|---|
| agentdev | | AGPL-3.0 | |
| | | MIT | |
| | | Apache-2.0 | |

---

## Notes

- This file does not modify any component's license terms.
- Full license texts appear above.
- The complete component inventory (SBOM) is in `sbom.json`.
- This product is distributed WITHOUT ANY WARRANTY; see each component's license.
````

## Generation

```bash
syft dir:. -o cyclonedx-json=sbom.json
jq -r '.components[] | "\(.name)\t\(.version)\t\(.licenses[0].license.id // "UNKNOWN")"' \
  sbom.json | sort -u
```

For key components (AGPL/GPL/LGPL), the following should be added manually: the
copyright line, the project URL, whether the component was modified, and the **full
license text**.

**Attachment of the full text is required**; the license identifier alone is
insufficient.

## Requirements by license

| License | Requirement |
|---|---|
| MIT / BSD / ISC | Copyright notice + full license text |
| Apache-2.0 | Copyright + license + **NOTICE file** (if present) |
| MPL-2.0 | Notices + MPL notice on modified files |
| LGPL | Notices + a means of replacing the library |
| GPL / AGPL | Notices + Corresponding Source |

## Checklist

- [ ] All components listed
- [ ] Every component has an SPDX identifier
- [ ] Key components have full license texts
- [ ] Apache-2.0 NOTICEs preserved
- [ ] AGPL source access documented
- [ ] Consistent with the SBOM
- [ ] Shipped with the artifact
