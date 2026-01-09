# Step 2: Execute Deletions

Delete unused modules based on the parsed configuration.

## Input

Receives configuration from Step 1:

```json
{
  "project_type": "dynamic|static",
  "use_auth": boolean,
  "use_api_client": boolean,
  "use_form_validation": boolean,
  "use_custom_fonts": boolean,
  "use_lazy_images": boolean,
  "use_mock_data": boolean,
  "deployment": "docker|vercel|netlify|all"
}
```

## IMPORTANT: Always Delete First

**Execute these deletions IMMEDIATELY before any conditional deletions:**

```bash
# Template-only files - ALWAYS delete these
rm -rf src/features/_example/
rm -rf create-rvs-app/
```

**DO NOT DELETE:**
- `scripts/` - Contains `claude-fix.sh` used by husky pre-commit hooks

Run these commands using the Bash tool NOW, then proceed to conditional deletions.

---

## Conditional Deletion Rules

### Project Type: Static

If `project_type === "static"`, run:

```bash
rm -rf src/core/api/
rm -rf src/core/auth/
rm -rf src/core/session/
```

### Dynamic Project Options

If `project_type === "dynamic"`:

**If `use_auth === false`:**
```bash
rm -rf src/core/auth/
rm -rf src/core/session/
```

**If `use_api_client === false`:**
```bash
rm -rf src/core/api/
```

### Feature Flags

**If `use_form_validation === false`:**
```bash
rm -rf src/core/validation/
```

**If `use_custom_fonts === false`:**
```bash
rm -rf src/styles/fonts.css
rm -rf public/fonts/
```
Also EDIT `src/styles/globals.css` to remove the line: `@import "./fonts.css";`

**If `use_lazy_images === false`:**
```bash
rm -rf src/components/ui/image.tsx
```

**If `use_mock_data === false`:**
```bash
rm -rf src/data/
```
Also EDIT `.env.example` to remove lines containing `VITE_USE_MOCK_DATA`

### Deployment Files

**If `deployment !== "docker" AND deployment !== "all"`:**
```bash
rm -rf Dockerfile
rm -rf nginx.conf.template
rm -rf .dockerignore
```

**If `deployment !== "vercel" AND deployment !== "all"`:**
```bash
rm -rf vercel.json
```

**If `deployment !== "netlify" AND deployment !== "all"`:**
```bash
rm -rf netlify.toml
```

---

## Execution Checklist

Before reporting completion, verify:

- [ ] `src/features/_example/` has been deleted
- [ ] `create-rvs-app/` has been deleted (if it existed)
- [ ] `scripts/` was NOT deleted (contains husky auto-fix scripts)
- [ ] All conditional deletions based on config have been executed
- [ ] All file edits (globals.css, .env.example) have been made if needed

## Output Format

```json
{
  "status": "success",
  "deleted": [
    "src/features/_example/",
    "create-rvs-app/",
    "src/core/api/",
    "src/core/auth/"
  ],
  "preserved": [
    "scripts/ (husky auto-fix scripts)"
  ],
  "edited": [
    "src/styles/globals.css (removed fonts import)"
  ],
  "skipped": [
    "src/core/session/ (not found)"
  ],
  "errors": [],
  "nextStep": "Generate TOKEN-REFERENCE.md"
}
```

## Error Handling

- Skip files/directories that don't exist (report in skipped)
- Continue on individual file errors (report in errors)
- Stop only on critical failures (permissions, disk full)

## Safety Checks

Before each deletion:
1. Verify the path is within the project directory
2. Never delete paths containing `..`
3. Never delete root-level directories outside the project
