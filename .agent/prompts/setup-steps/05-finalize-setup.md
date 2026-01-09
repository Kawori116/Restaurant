# Step 5: Finalize Setup

Complete the project setup with placeholder replacements and cleanup.

## Input

Receives full configuration from Step 1:

```json
{
  "project_name": "my-app",
  "dev_port": 3000,
  "project_type": "dynamic",
  "use_auth": true,
  "use_api_client": true,
  "use_form_validation": true,
  "use_custom_fonts": false,
  "use_lazy_images": true,
  "use_mock_data": false,
  "deployment": "docker",
  "design_pages": ["overview", "dashboard"]
}
```

## Actions

### 1. Replace Placeholders

**package.json:**
- Find: `"name": "react-vite-secure-template-kit"`
- Replace with: `"name": "{project_name}"`

**index.html:**
- Find: `{{PROJECT_NAME}}`
- Replace with: `{project_name}`

**README.md:**
- Find: `react-vite-secure-template-kit`
- Replace with: `{project_name}` (all occurrences)

### 2. Configure Vite Dev Port

If `dev_port !== 5173`:

Edit `vite.config.ts`:

Find the server block (around line 89):
```typescript
server: {
  host: true,
  strictPort: true,
```

Change to:
```typescript
server: {
  port: {dev_port},
  host: true,
  strictPort: true,
```

### 3. Self-Cleanup

Delete setup files (these are no longer needed):
- DELETE: `SETUP.md`

### 4. Install Dependencies

Run:
```bash
npm install
```

Capture output for reporting.

## Output Format

### Success

```json
{
  "status": "success",
  "replaced": [
    "package.json (name)",
    "index.html (title)",
    "README.md (3 occurrences)"
  ],
  "configured": [
    "vite.config.ts (port: 3000)"
  ],
  "deleted": [
    "SETUP.md"
  ],
  "installed": true,
  "summary": {
    "projectName": "my-app",
    "projectType": "dynamic",
    "devPort": 3000,
    "modulesKept": ["api", "auth", "session", "validation", "security", "errors", "theme", "a11y", "notifications", "lazy-images"],
    "deployment": "docker",
    "designPages": ["overview", "dashboard"]
  }
}
```

### Final Summary

Display to user:

```
Setup Complete

Project: my-app
Type: dynamic
Dev Port: 3000

Modules Kept:
  - API Client
  - Authentication
  - Session Management
  - Form Validation
  - Security Utilities
  - Error Handling
  - Theme (Dark Mode)
  - Accessibility
  - Notifications
  - Lazy Images

Deployment: docker
  - Dockerfile
  - nginx.conf.template
  - .dockerignore

Design Folders:
  - docs/designs/wireframes/overview/
  - docs/designs/wireframes/dashboard/
  - docs/designs/specs/overview-spec.md
  - docs/designs/specs/dashboard-spec.md

Cleaned Up:
  - Example feature removed
  - Setup files removed
  - Dependencies installed

Next Steps:
  1. Add wireframes to docs/designs/wireframes/
  2. Fill in specs in docs/designs/specs/
  3. Run: npm run dev
  4. Open: http://localhost:3000
```

## Error Handling

### npm install failure

If npm install fails:
- Report the error
- Suggest running manually: `npm install`
- Continue with summary (mark installed: false)

### File not found

If a placeholder file is missing:
- Report in warnings
- Continue with other files

### Port already in use

If port validation fails:
- Report warning
- Use default port 5173
