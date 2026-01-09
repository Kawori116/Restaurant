---
description: "Creates well-formatted commits with conventional commit messages"
allowed-tools:
  [
    "Bash(git add:*)",
    "Bash(git status:*)",
    "Bash(git commit:*)",
    "Bash(git diff:*)",
    "Bash(git log:*)",
  ]
---

# Claude Command: Commit

Creates well-formatted commits with conventional commit messages.

## Usage

```
/git-commit
/git-commit --no-verify
```

## Process

1. Check staged files, commit only staged files if any exist
2. Analyze diff for multiple logical changes
3. Suggest splitting if needed

## Commit Format

`<type>: <description>`

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `perf`: Performance
- `test`: Tests
- `chore`: Build/tools

**Rules:**

- Imperative mood ("add" not "added")
- First line <72 chars
- Atomic commits (single purpose)
- Split unrelated changes

## Split Criteria

Different concerns | Mixed types | File patterns | Large changes

## Options

`--no-verify`: Skip pre-commit hooks

## Notes

- Only commit staged files if any exist
- Analyze diff for splitting suggestions
- **NEVER add Claude signature to commits**

## Output

```
✓ Committed: [abc1234]
  feat: add hero section component
  3 files changed, 145 insertions(+), 2 deletions(-)
```

## Next Steps

```
→ Push to remote:
  git push

→ Create PR (if on feature branch):
  gh pr create --title "Add hero section" --body "..."

→ Continue development:
  /implement-section [next-screenshot] --feature [name]
```