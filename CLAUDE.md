# CLAUDE.md - AI Assistant Instructions

## Project Overview

React + Vite + TypeScript template with security-first patterns aligned with OWASP Top 10 (2021).

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI**: Tailwind CSS, shadcn/ui, Radix UI
- **Auth**: JWT-based (configurable)
- **Validation**: Zod + React Hook Form
- **API**: Axios with security interceptors

## Critical Security Patterns

### 1. URL Whitelist (CWE-918, OWASP A10)

**ALWAYS** validate API paths before requests:

```typescript
import { isPathAllowed, USERS_WHITELIST } from "@/core/security/urlWhitelist";

const path = `/users/${id}`;
if (!isPathAllowed(path, USERS_WHITELIST)) {
  throw new Error(`Path not in whitelist: ${path}`);
}
await apiClient.get(path);
```

### 2. Timing-Safe Comparison (CWE-208, OWASP A07)

**ALWAYS** use for password confirmation:

```typescript
import { constantTimeCompare } from "@/core/security/constantTimeCompare";

if (!constantTimeCompare(password, confirmPassword)) {
  setError("Passwords do not match");
}
```

### 3. Error Handling (OWASP A05)

**NEVER** expose raw errors to users:

```typescript
import { formatApiError } from "@/core/api/errors";

catch (error) {
  toast.error(formatApiError(error, "save user"));
}
```

### 4. Protected Routes (OWASP A01)

```typescript
<ProtectedRoute requiredPermission="admin:access">
  <AdminPanel />
</ProtectedRoute>
```

## Architecture

Feature-based architecture in `src/features/[domain]/`:

```
src/features/users/
├── components/       # UI components
├── hooks/            # Data fetching hooks
├── services/         # API service (with WHITELIST!)
├── types/            # TypeScript interfaces
└── index.ts          # Barrel export
```

## File Patterns

### Creating a New Feature

1. Create `src/features/[name]/` with subdirectories
2. Add whitelist to `src/core/security/urlWhitelist.ts`
3. Create service with whitelist validation
4. Create hooks using `classifyError` for error handling
5. Create barrel export in `index.ts`

### Adding API Endpoints

1. Add path prefix to appropriate whitelist
2. Create service method with whitelist check
3. Use `apiClient` from `@/core/api/client`

## Quick Reference

| Pattern | File | Usage |
|---------|------|-------|
| URL Whitelist | `src/core/security/urlWhitelist.ts` | Every API call |
| Timing-Safe Compare | `src/core/security/constantTimeCompare.ts` | Password confirmation |
| Error Classification | `src/core/errors/errorClassifier.ts` | All catch blocks |
| API Client | `src/core/api/client.ts` | All HTTP requests |
| Protected Routes | `src/core/auth/ProtectedRoute.tsx` | Route guards |

## Standards

Standards are organized in `.claude/standards/`:

| Category | Files | Purpose |
|----------|-------|---------|
| **Frontend** | `ACCESSIBILITY.md`, `COMPONENTS.md`, `CSS.md`, `RESPONSIVE.md` | UI development best practices |
| **Global** | `CODING_STYLE.md`, `CONVENTIONS.md`, `ERROR_HANDLING.md`, `VALIDATIONS.md` | Code quality and project conventions |
| **Testing** | `TEST_WRITING.md` | Test coverage strategy |

Key standards for component development:
- `.claude/standards/frontend/COMPONENTS.md` - Single responsibility, reusability
- `.claude/standards/frontend/ACCESSIBILITY.md` - Semantic HTML, keyboard nav
- `.claude/standards/frontend/RESPONSIVE.md` - Mobile-first, breakpoints
- `.claude/standards/frontend/CSS.md` - Design tokens, utility classes

## OWASP Quick Reference

See `.claude/OWASP_RULES.md` for all 10 categories with one-liner rules.

## Claude Agent SDK Integration

This project includes Claude Agent SDK for AI-powered development assistance.

### Running the Agent

```bash
# General AI assistance
npm run agent "your prompt here"

# Project setup from SETUP.md
npm run agent:setup

# Code review
npm run agent:review ./src
npm run agent:review ./src --format json   # Structured output
npm run agent:review ./src --format full   # Full analysis with subagents

# SDK verification
npm run agent:quickstart

# With feature tracking
npm run agent -- --feature "feature-name" "your prompt"

# Resume a session
npm run agent -- --resume <session-id> "continue working on..."
```

### Security Hooks

The agent is configured with security hooks that:

1. **Block dangerous Bash commands**: `rm -rf`, `sudo`, `chmod 777`, curl piping
2. **Protect security files**: Modifications to `src/core/security/*` require approval
3. **Validate API paths**: Enforces URL whitelist patterns
4. **Block env access**: Prevents reading sensitive environment variables

### Protected Files

These files require human approval before AI modification:
- `src/core/security/*` - Security utilities
- `src/core/auth/*` - Authentication system
- `.env*` - Environment files
- `package.json` - Dependencies

These files are completely blocked:
- `.env.production` - Production secrets
- `src/core/security/constantTimeCompare.ts` - Critical security utility

### Session Management

Sessions are persisted to `.agent/sessions/data/` (gitignored).

```typescript
import { getSessionManager } from './.agent';

const manager = getSessionManager();
const sessions = manager.listRecent(10);
const session = manager.load('session-id');
```

### Agent Configuration

See `.agent/` folder:
- `index.ts` - Main entry point (`npm run agent`)
- `setup-runner.ts` - Project setup (`npm run agent:setup`)
- `review-agent.ts` - Code review (`npm run agent:review`)
- `quickstart.ts` - SDK verification (`npm run agent:quickstart`)
- `hooks/` - All hook configurations (security, design, lint prevention)
- `schemas/` - Shared output schemas
- `subagents/` - Subagent definitions

## Design to Code

Convert design screenshots into production React components.

### Skills vs Commands

| Type | Location | Usage |
|------|----------|-------|
| **Commands** | `.claude/commands/*.md` | `/command-name` directly |
| **Skills** | `.claude/skills/[name]/SKILL.md` | Reference context (natural language) |

### Commands (directly invokable)

| Command | Purpose |
|---------|---------|
| `/analyze-design [path]` | Analyze screenshots, output token mappings |
| `/implement-section [file] --feature [name]` | Build one section from screenshot |
| `/design-style` | View current design style preferences |
| `/design-style --edit` | Update preferences interactively |

### Skills (reference context)

| Skill | Purpose |
|-------|---------|
| `screenshot-to-code` | Comprehensive guide for design-to-code conversion |

### Screenshot Location

```
docs/designs/screenshots/[page-name]/
├── _manifest.json           # Optional metadata
├── hero-section.png         # Desktop (1024px+)
├── hero-section-mobile.png  # Mobile (375px)
└── pricing-cards.png
```

### Naming Convention

```
[section-type]-[variant][-viewport].png

Examples:
- hero-section.png
- pricing-cards-featured.png
- nav-header-mobile.png
```

### Usage

```bash
# Use commands directly
/analyze-design docs/designs/screenshots/pricing/
/implement-section docs/designs/screenshots/pricing/hero.png --feature pricing

# Or natural language (skill provides context)
"Build the pricing page from screenshots in docs/designs/screenshots/pricing/"

# Commit changes
/commit
```

### Auto-Generated Features

When running `/implement-section`, Claude automatically:

1. **Updates App.tsx routing** - Adds imports and routes without asking
2. **Creates stub pages** - For navigation links detected in component (e.g., `<Link to="/dashboard">`)
3. **Applies style preferences** - From SETUP.md Section 12 / STYLE-GUIDE.md

### Design Token Reference

Generated code uses tokens from `src/styles/tokens/`:

| Category | Examples |
|----------|----------|
| Typography | `text-display-lg`, `text-h1`, `text-body` |
| Spacing | `gap-4`, `p-6`, `py-section-md` |
| Colors | `bg-background`, `text-foreground`, `bg-primary` |

See `DESIGN-SYSTEM.md` for full token documentation.
