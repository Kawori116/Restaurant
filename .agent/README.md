# Claude Agent CLI - Quick Reference

## Setup

```bash
export ANTHROPIC_API_KEY=your_key
npm run agent:quickstart         # Verify SDK is working
```

---

## Commands

| Command | Purpose | When to Use |
|---------|---------|-------------|
| `npm run agent` | General AI assistance | Day-to-day development tasks |
| `npm run agent:setup` | Project scaffolding | Initial setup from SETUP.md |
| `npm run agent:review` | Code review | Before PRs, after changes |
| `npm run agent:quickstart` | SDK verification | Debugging, first-time setup |

---

## 1. General Agent (Development Tasks)

**Purpose:** Ongoing development assistance with session management.

```bash
npm run agent "your prompt"
npm run agent -- --feature auth "prompt"
npm run agent -- --resume <id> "continue"
npm run agent -- --list
```

| Flag | Description |
|------|-------------|
| `--feature <name>` | Tag session with feature name |
| `--resume <id>` | Continue existing session |
| `--fork` | Branch from resumed session |
| `--list` | Show recent sessions |
| `--track-cost` | Show token usage and cost |
| `--max-turns <n>` | Limit turns (default: 20) |
| `--model <name>` | claude-sonnet-4-5 or claude-opus-4-5 |

**Examples:**
```bash
npm run agent "Add logout button to navbar"
npm run agent -- --feature users "Create profile page"
npm run agent -- --resume abc123 "Continue implementation"
npm run agent -- --resume abc123 --fork "Try different approach"
```

---

## 2. Setup Runner (Template Configuration)

**Purpose:** One-time template setup based on `SETUP.md` configuration.

```bash
npm run agent:setup              # Run setup
npm run agent:setup --dry-run    # Validate only
npm run agent:setup --resume ID  # Resume failed
```

**What it does:**
- Parses `SETUP.md` configuration
- Deletes unused modules (auth, mock data, etc.)
- Generates design tokens and folder structure
- Creates `STYLE-GUIDE.md` from preferences

See `SETUP.md` for configuration options.

---

## 3. Code Review Agent

**Purpose:** Analyze code for bugs, security issues, and quality improvements.

```bash
npm run agent:review [directory] [--format plain|json|full]
```

| Format | Description |
|--------|-------------|
| `--format plain` | Text output (default) |
| `--format json` | Structured JSON schema output |
| `--format full` | Full analysis with subagents + hooks |

**Examples:**
```bash
npm run agent:review ./src                    # Basic review of src/
npm run agent:review ./src --format json      # Structured output
npm run agent:review ./src --format full      # Full analysis with subagents
npm run agent:review .                        # Review entire project
```

**What it analyzes:**
- Bugs and potential runtime errors
- Security vulnerabilities
- Performance issues
- Code quality and maintainability

---

## Security Hooks

**Blocked:** `rm -rf /`, `sudo`, `chmod 777`, `curl | sh`, `.env.production`

**Protected (approval required):** `src/core/security/*`, `src/core/auth/*`, `.env`, `package.json`

## Design-to-Code

### Commands

```bash
/analyze-design docs/designs/source/[page]/
/implement-section docs/designs/screenshots/[page]/hero.png --feature [name]
/design-style
```

### Workflow

```
SETUP.md Section 12 → npm run agent:setup → source/ folders + STYLE-GUIDE.md
        ↓
Add designs to source/ → Extract to screenshots/ → /implement-section
        ↓
Auto-creates: components, routes, stub pages
```

### Folder Structure

```
docs/designs/
├── source/        # All design files (wireframes, mockups, Figma)
└── screenshots/   # AI-ready exports for /implement-section
```

### Style Templates

Located in `.agent/templates/design-styles/`: minimal, modern, corporate, playful, brutalist, glassmorphism

### Auto-Generated

- **`npm run agent:setup`**: `source/[page]/`, `STYLE-GUIDE.md`, mock data (if libraries selected)
- **`/implement-section`**: Components, App.tsx routes, stub pages for navigation links

## Skills vs Commands

| Type | Location | Usage |
|------|----------|-------|
| Commands | `.claude/commands/*.md` | `/command-name` |
| Skills | `.claude/skills/*/SKILL.md` | Natural language context |

## Context Hooks

Auto-injects context for: design prompts (tokens), security prompts (OWASP), feature creation (architecture).

Enable debug: `DEBUG_AGENT=true`
