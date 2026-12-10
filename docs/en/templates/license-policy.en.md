# Template: License Policy

> Chinese original: [../../templates/license-policy.md](../../templates/license-policy.md).

A machine-readable policy for the licenses of your **dependencies**: what may be pulled in without
discussion, what needs review, and what is refused outright. Suggested filename: `.license-policy.yml`
at the repository root.

This file governs dependencies, not your own project. Your own license is AGPL-3.0 — see
[../agpl-guide.en.md](../agpl-guide.en.md).

---

## 0. Before you fill it in

- A policy without an SBOM is a wish list. Generate the SBOM first — see
  [../sbom-operations.en.md](../sbom-operations.en.md).
- Anything in `allow` should be something you would not read twice. If it needs thought, it goes in `review`.
- Keep `NOASSERTION` and the empty string in `deny`. Code with no license is all rights reserved, and
  that is the most common way teams get burned.
- Changes to this file go through code review. Loosening one entry loosens a whole class of dependencies.

---

## 1. The policy file

```yaml
version: 1

# Passes automatically, no human review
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

# Needs human sign-off
review:
  - LGPL-2.1-only
  - LGPL-2.1-or-later
  - EPL-2.0
  - GPL-2.0-or-later
  - CC-BY-4.0          # docs and assets only
  - CC-BY-SA-4.0       # docs and assets only

# Refused
deny:
  - GPL-2.0-only       # incompatible with GPL-3.0/AGPL-3.0
  - CDDL-1.0
  - CDDL-1.1
  - SSPL-1.0
  - Elastic-2.0
  - BUSL-1.1
  - Commons-Clause
  - CC-BY-NC-4.0
  - CC-BY-NC-SA-4.0
  - NOASSERTION        # no license = all rights reserved
  - ""                 # same as above

# Split by scope (optional)
scopes:
  production:
    inherit: true

  development:
    allow_extra:
      - GPL-2.0-only    # local tooling only, never shipped
    deny: []

  test:
    inherit: development

# Exemptions require maintainer approval and an expiry date
exemptions:
  # - package: some-lib
  #   version: "1.2.3"
  #   license: GPL-2.0-only
  #   reason: test-only, not in the artifact
  #   approved_by: maintainer
  #   approved_at: 2026-12-09
  #   expires: 2027-12-09

notify:
  on_deny: fail          # fail | warn
  on_review: comment     # comment | warn | fail
  on_exemption_expired: fail
```

---

## 2. The matching check

```bash
# Generate an SBOM first, then compare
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
        print(f"::error::{b[0]}@{b[1]} license {b[2]}")
    sys.exit(1)
print("OK")
```

The script only fails on `deny` and on missing licenses; `review` hits need to be surfaced as comments
instead. For production use, reach for a maintained tool — `pnpm licenses list`, `license-checker`,
or `ort` — rather than carrying this snippet forever.

---

## 3. Tuning

| Project type | Adjustment |
|---|---|
| Closed-source commercial product | Move AGPL-3.0 into `review` or `deny` |
| Open source project | Keep the defaults |
| Library (widely depended upon) | Move the GPL family into `review` |
| Internal tooling | Relax substantially |

---

## Related

- [../sbom-operations.en.md](../sbom-operations.en.md) — generating and using an SBOM
- [../supply-chain-security.en.md](../supply-chain-security.en.md) — the wider supply chain picture
- [../dependency-policy.en.md](../dependency-policy.en.md) — the decision process for new dependencies
- [../licensing-matrix.en.md](../licensing-matrix.en.md) — license compatibility matrix
