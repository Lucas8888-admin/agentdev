# Contributor Handbook (English)

> [CONTRIBUTING.md](../../CONTRIBUTING.md) covers process; this covers **how to do it well**.
> Chinese original: [../contributor-handbook.md](../contributor-handbook.md).

## First contribution

| Type | Difficulty | Best for |
|---|---|---|
| Fix a typo | Very low | First time |
| Add an example | Low | First time |
| Fix a labeled bug | Low–medium | Second time |
| Add a small feature | Medium | After you're familiar |
| Refactor | High | Discuss first |

**Don't open with a large refactor.** Open an issue to discuss direction first,
otherwise the work is likely wasted.

Before starting: read [CONTRIBUTING.md](../../CONTRIBUTING.md), sign
[CLA.md](../../CLA.md) (**no exceptions**), search for existing issues/PRs, and open
an issue for anything large.

## Writing a good PR

### One PR, one thing

❌ `fix: fix license detection + refactor parser + update docs + bump deps`

✅ `fix: license detection crashes on empty repositories`

**A reviewer should be able to describe the PR in one sentence.** If they can't, split it.

### PR description structure

```markdown
## What this PR does
One sentence.

## Why
Motivation, problem, related issue.

Closes #123

## What changed
- `src/license.js`: fix null pointer on empty repositories
- `test/license.test.js`: add cases

## Impact
- Only affects the empty-repository path; normal path unchanged
- No breaking changes

## Testing
- `npm test` passes
- Manual: create an empty repo and run — no longer crashes
```

### Commit messages

Conventional Commits, imperative mood:

| ✅ Good | ❌ Bad |
|---|---|
| `fix: crash when license detection hits an empty repo` | `fix bug` |
| `feat: support batch validation by directory` | `update` |
| `docs: add commercial licensing decision flow` | `docs changes` |

**Test**: in six months, will this message tell you what changed?

## Writing a good issue

### Bug report

```markdown
## Problem
One sentence.

## Steps to reproduce
1. ...

## Expected

## Actual
(full error output, not just the last line)

## Environment
- Version / commit:
- OS:
- Runtime version:

## Additional
Screenshots, logs, minimal reproduction repository
```

**Bug reports without reproduction steps get the lowest priority.**

### Feature request

```markdown
## What problem are you solving
(Lead with the problem, not the solution.)

## What you do today
(How do you work around it? Why isn't that good enough?)

## Proposed solution

## Alternatives considered
```

**"Add feature X" is a wish, not a proposal.** State the problem.

## Code style

1. **Match the existing code** — don't introduce a second approach.
2. **No unrelated changes** — don't reformat while fixing a bug.
3. **Accurate names** — `licenseRecords`, not `data`.
4. **Fewer comments, better names.**

Don't: reformat whole files; mix `var`→`const` with logic changes; leave a pile of
`// TODO`; introduce a new style tool unilaterally; use cryptic abbreviations.

## Tests

- New logic needs tests
- Bug fixes need regression tests
- Tests must run standalone without external services

```js
// ✅ states the scenario and expectation
test('returns an empty list instead of crashing for an empty repository', () => {});

// ❌ says nothing
test('test1', () => {});
```

Don't: change tests to make them pass; `sleep` fixed durations; depend on execution
order; commit commented-out tests.

## Documentation

Update docs when: adding a feature (README/usage); changing behavior (docs +
CHANGELOG); adding a config option; making a breaking change (CHANGELOG + migration
notes).

Style: explain **why**, not just how; give runnable examples; state limits; never
write "simple" or "obviously".

## Responding in review

| Situation | Response |
|---|---|
| You agree | Change it, then reply "done in abc123" |
| You disagree | Explain your reasoning and cite evidence |
| You're unsure | "I'm not certain — my understanding is X, is that right?" |
| Out of scope | "That's a separate issue; suggest opening one" |

Don't: stay silent; say "fixed" without saying what; argue about tone instead of
substance; reply to everything while only changing some of it.

Reviews have two kinds of comments: **must fix** (blocks merge) and **suggestion**
(doesn't block). **If unclear, ask.**

## When rejected

| Reason | Meaning |
|---|---|
| "Doesn't fit the project's direction" | Fine feature, wrong project |
| "Scope too large" | Split and resubmit |
| "Duplicates existing work" | Already covered |
| "Maintenance burden too high" | Not worth the long-term cost |
| "No CLA" | Process fix |

Ask for specifics, decide whether to change, then either change or accept. **Don't
re-argue the same point repeatedly.**

Your code isn't wasted: you can fork, publish it as a separate package, or use it
elsewhere. **AGPL guarantees that freedom.**

## Long-term participation

Path: file issues → small PRs → sustained contributions → join reviews → write
access → co-maintenance.

What maintainers value: **reliability** (you do what you say, or say you can't);
**restraint** (no unrelated changes, no scope creep); **honesty** (say you're unsure,
don't fabricate); **responsiveness** (acknowledge feedback, even just "looking").

Technical skill is the entry bar, not the whole thing.

Don't: nag for review (unless over 2 weeks with no response); open 5 PRs and wait;
repeat the same request across issues; disappear after one rejection.
