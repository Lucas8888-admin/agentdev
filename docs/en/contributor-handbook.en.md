# Contributor Handbook (English)

> [CONTRIBUTING.md](../../CONTRIBUTING.md) addresses process; the present document addresses
> **how the work is performed well**.
> Chinese original: [../contributor-handbook.md](../contributor-handbook.md).

## First contribution

| Type | Difficulty | Best for |
|---|---|---|
| Fix a typo | Very low | First time |
| Add an example | Low | First time |
| Fix a labeled bug | Low–medium | Second time |
| Add a small feature | Medium | Once familiar |
| Refactor | High | Discuss first |

**A contribution should not begin with a large refactor.** An issue is opened first in
order to discuss the direction; otherwise the work is likely to be wasted.

Before work begins: [CONTRIBUTING.md](../../CONTRIBUTING.md) is read, [CLA.md](../../CLA.md)
is signed (**without exception**), existing issues and pull requests are searched, and an
issue is opened for any substantial change.

## Preparing a pull request

### One PR, one thing

❌ `fix: fix license detection + refactor parser + update docs + bump deps`

✅ `fix: license detection crashes on empty repositories`

**A reviewer should be able to describe the pull request in one sentence.** Where this is
not possible, the change is split.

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

**Test**: the message is adequate if, after six months, it still identifies what changed.

## Preparing an issue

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

**Bug reports that lack reproduction steps are given the lowest priority.**

### Feature request

```markdown
## What problem are you solving
(Lead with the problem, not the solution.)

## What you do today
(How do you work around it? Why isn't that good enough?)

## Proposed solution

## Alternatives considered
```

**A request of the form "Add feature X" is a wish rather than a proposal.** The problem
must be stated.

## Code style

1. **Match the existing code**; a second approach is not introduced.
2. **No unrelated changes**; no reformatting is performed while a bug is fixed.
3. **Accurate names**: `licenseRecords` rather than `data`.
4. **Fewer comments, better names.**

The following are not acceptable: reformatting whole files; mixing `var`→`const` changes
with logic changes; leaving accumulated `// TODO` comments; introducing a new style tool
unilaterally; using cryptic abbreviations.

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

The following are not acceptable: changing tests in order to make them pass;
fixed-duration `sleep` calls; dependence on execution order; committing commented-out
tests.

## Documentation

Documentation is updated when a feature is added (README and usage), when behavior is
changed (documentation and CHANGELOG), when a configuration option is added, and when a
breaking change is made (CHANGELOG and migration notes).

Style: the **why** is explained, not only the how; examples are runnable; limits are
stated; the words "simple" and "obviously" are never used.

## Responding in review

| Situation | Response |
|---|---|
| Agreement | The change is made, followed by the reply "done in abc123" |
| Disagreement | The reasoning is explained and evidence is cited |
| Uncertainty | "My understanding is X; is that correct?" |
| Out of scope | "That is a separate issue; a separate issue should be opened" |

The following are not acceptable: remaining silent; stating that a comment is "fixed"
without stating what was changed; arguing about tone rather than substance; replying to
every comment while changing only some of them.

Review comments fall into two categories: **must fix** (blocks the merge) and
**suggestion** (does not block). **Where a comment is unclear, clarification is
requested.**

## When rejected

| Reason | Meaning |
|---|---|
| "Does not fit the project's direction" | Fine feature, wrong project |
| "Scope too large" | Split and resubmit |
| "Duplicates existing work" | Already covered |
| "Maintenance burden too high" | Not worth the long-term cost |
| "No CLA" | Process fix |

Specifics are requested, a decision is taken on whether to change, and the point is then
either changed or accepted. **The same point is not re-argued repeatedly.**

The work is not wasted: the code can be forked, published as a separate package, or used
elsewhere. **AGPL guarantees that freedom.**

## Long-term participation

Path: file issues → small PRs → sustained contributions → join reviews → write
access → co-maintenance.

What maintainers value: **reliability** (commitments are met, or their absence is stated);
**restraint** (no unrelated changes, no scope creep); **honesty** (uncertainty is stated,
nothing is fabricated); **responsiveness** (feedback is acknowledged, if only with
"looking").

Technical skill is the entry bar, not the whole of the assessment.

The following are not acceptable: repeated requests for review (except where 2 weeks have
passed without a response); opening 5 pull requests and waiting; repeating the same request
across issues; withdrawing after a single rejection.
