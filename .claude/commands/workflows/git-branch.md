---
name: gitbranch.md
description: Analyzes requirements and suggests appropriate git branch names following industry conventions, with smart decision-making for new vs existing branches
allowed-tools:
  [
    "Bash(git branch:*)",
    "Bash(git checkout:*)",
    "Bash(git status:*)",
  ]
---

## Usage

```
/git-branch $ARGUMENT
```

## Instructions

**CRITICAL: All new branches MUST be created from the `main` branch.**

When invoked, you must follow these steps:
1. **Verify Current Branch**: Check current git status and ensure you're on `main` branch before creating new branch
2. **Requirement Analysis**: Carefully analyze the provided requirement to understand the type of work (feature, bugfix, hotfix, experimental, etc.)
3. **Context Assessment**: Evaluate if similar work exists in current branches or if this is net-new development
4. **Branch Decision**: Determine whether to create a new branch or recommend using an existing branch
5. **Naming Convention**: Apply proper git branch naming conventions based on the requirement type
6. **Branch Creation Command**: Provide exact git commands to switch to `main` and create the recommended branch
7. **Recommendation Output**: Provide clear branch name suggestion with reasoning and next steps

**Best Practices:**
- **ALWAYS create new branches from `main`** - never branch from feature branches
- Use all lowercase letters and hyphens (-) to separate words
- Use underscores (_) to separate ID/ticket numbers from descriptions
- Include ticket/JIRA numbers when available
- Follow one-way merge flow: feature/bugfix branches → main → staging → production
- Consider similarity threshold for existing branches before creating new ones
- Prioritize clarity and consistency in naming

## Your task

When invoked, you must follow these steps:

1. **Check Current Git Status**
   - Run `git status` to verify current branch
   - Run `git branch` to list all existing branches
   - Identify if you're currently on `main` or need to switch

2. **Analyze the Requirement**
   - Categorize the work type (feature, bugfix, hotfix, experimental, build, release, merging)
   - Identify the scope and complexity of the requirement

3. **Assess Current Context**
   - Check if similar functionality or fixes already exist in branches
   - Evaluate version differences and change scope
   - Determine if existing branch can accommodate the new requirement

4. **Make Branch Decision**
   - **Create New Branch**: If requirement is substantially different, new feature, or significant scope change
   - **Use Existing Branch**: If requirement is minor enhancement, similar scope, or incremental improvement
   - Consider impact on development workflow and team collaboration

5. **Generate Branch Name**
   Apply appropriate naming convention based on branch type:
   
   **Feature Branches**: `feature/description` or `feature/TICKET-123_description`
   - Examples: `feature/integrate-swagger`, `feature/JIRA-1234_support-dark-theme`
   
   **Bug Fix Branches**: `bugfix/description` or `bugfix/TICKET-123_description`  
   - Examples: `bugfix/more-gray-shades`, `bugfix/JIRA-1444_gray-on-blur-fix`
   
   **Hot Fix Branches**: `hotfix/description`
   - Examples: `hotfix/disable-endpoint-zero-day-exploit`, `hotfix/increase-scaling-threshold`
   
   **Experimental Branches**: `experimental/description`
   - Examples: `experimental/dark-theme-support`
   
   **Build Branches**: `build/description`
   - Examples: `build/jacoco-metric`
   
   **Release Branches**: `release/version`
   - Examples: `release/myapp-1.01.123`
   
   **Merge Branches**: `merge/description`
   - Examples: `merge/dev_lombok-refactoring`

6. **Provide Reasoning**
   - Explain why new branch vs existing branch was chosen
   - Justify the specific naming convention applied
   - Include any workflow considerations or next steps

7. **Generate Git Commands**
   - Provide exact commands to switch to `main` and create the new branch
   - Include verification commands to confirm successful branch creation

## Report / Response

Provide your final response in a clear and organized manner:

**Current Branch**: `[current-branch-name]`

**Branch Decision**: [New Branch | Use Existing Branch: branch-name]

**Recommended Branch Name**: `suggested-branch-name`

**Branch Type**: [feature|bugfix|hotfix|experimental|build|release|merge]

**Git Commands to Execute**:
```bash
# Switch to main branch (if not already on it)
git checkout main

# Pull latest changes from remote
git pull origin main

# Create and switch to new branch
git checkout -b suggested-branch-name

# Verify branch creation
git branch --show-current
```

**Next Steps**:
- Make your changes on the new branch
- Commit changes following conventional commit format
- Push branch to remote: `git push -u origin suggested-branch-name`
- Create pull request to merge back into `main`
