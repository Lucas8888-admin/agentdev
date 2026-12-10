# Template: Trademark License

> Separate from the code license, and priced separately.

```markdown
# Trademark License Agreement

Licensor: <name/company>
Licensee: <company>

## 1. Licensed mark

1.1 The mark licensed is: <project name> as a word mark in the specified form.

1.2 Permitted uses are limited to:
    (a) in the Licensee's product name in the form: <e.g. "XXX for agentdev">;
    (b) factual descriptions in marketing materials;
    (c) <other agreed uses>.

## 2. Restrictions

2.1 The Licensee shall not:
    (a) register the mark as a trademark, trade name, or domain name;
    (b) use it in a confusingly similar manner (including case and punctuation variants);
    (c) imply technical certification, quality endorsement, or official status unless
        separately agreed in writing;
    (d) sublicense the mark to third parties.

2.2 The Licensee shall attribute at each use:
    "agentdev is a trademark of <Licensor>, used under license."

## 3. Quality

3.1 The Licensee warrants its product meets <quality/compatibility requirements>.

3.2 The Licensor may inspect quality <N> times per year; failures must be remedied.

3.3 Continued failure after the remedy period entitles the Licensor to terminate.

## 4. Term and fees

4.1 Term: <N> years from <date>.

4.2 Fee: <amount>, payable <terms>.

4.3 Renewal requires written confirmation <N> days before expiry.

## 5. Termination

5.1 The Licensor may terminate immediately on: breach of Section 2; unresolved quality
failure; or the Licensee entering insolvency proceedings.

5.2 On termination the Licensee shall stop using the mark within <30> days and update
all materials.

## 6. Other

6.1 This agreement grants **no** rights to the code. Code use is governed by LICENSE.

6.2 This agreement does not transfer ownership of the mark.

6.3 Governing law and dispute resolution: <as agreed>.

Licensor: ______________  Licensee: ______________
Date: ________________    Date: ________________
```

## When the license is required

| Scenario | Required? |
|---|---|
| Factual reference ("based on agentdev") | ❌ |
| Fork, renamed and published | ❌ (and the original name must not be used) |
| Verbatim redistribution | ❌ |
| Project name embedded in a product name | ✅ |
| Claim of "official partner" status | ✅ |
| Use of the logo | ✅ |

## Relationship to the code license

```
Code license (AGPL-3.0)  → covers code
Trademark license        → covers names and marks
```

The two are independent. **Acquisition of a commercial code license does not grant
trademark rights**, and a trademark license does not change the licensing status of
the code.
