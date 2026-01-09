# Step 4: Create Design Folders

Create design folder structure based on configured pages.

## Input

Receives design_pages from Step 1:

```json
{
  "design_pages": ["overview", "dashboard", "user-profile"]
}
```

If `design_pages` is empty or was "none", skip folder creation.

## Folder Structure

The design folder uses a simplified two-folder structure:

```
docs/designs/
├── source/           # All design source files (wireframes, mockups, Figma exports)
│   └── {page-name}/  # One folder per page
└── screenshots/      # AI-ready exports with strict naming for /implement-section
    └── {page-name}/  # Optimized for code generation
```

For each page name in design_pages:

### 1. Create Directories

```
docs/designs/source/{page-name}/
```

Note: `screenshots/` folders are created manually when designs are ready for implementation.

### 2. Create Spec File

Copy template:
- Source: `docs/designs/specs/_template-spec.md`
- Target: `docs/designs/specs/{page-name}-spec.md`

Replace in the new file:
- `[Feature Name]` → `{Page Name}` (title case)
- `[feature-name]` → `{page-name}` (lowercase, hyphenated)

### Name Normalization

Transform each page name:
1. Trim whitespace
2. Convert to lowercase
3. Replace spaces with hyphens
4. Remove special characters (keep only a-z, 0-9, hyphens)

Examples:
- `"Overview"` → `"overview"`
- `"User Profile"` → `"user-profile"`
- `"Dashboard v2"` → `"dashboard-v2"`

## Update README

Edit `docs/designs/README.md`:

Find the markers:
```
<!-- DESIGN_TABLE_START -->
...existing content...
<!-- DESIGN_TABLE_END -->
```

Replace content between markers with table rows:

```markdown
<!-- DESIGN_TABLE_START -->
| Page | Source | Screenshots | Spec | Status |
|------|--------|-------------|------|--------|
| Overview | source/overview/ | screenshots/overview/ | specs/overview-spec.md | Pending |
| Dashboard | source/dashboard/ | screenshots/dashboard/ | specs/dashboard-spec.md | Pending |
| User Profile | source/user-profile/ | screenshots/user-profile/ | specs/user-profile-spec.md | Pending |
<!-- DESIGN_TABLE_END -->
```

## Preserved Files

Always keep these files (do not delete):
- `docs/designs/README.md`
- `docs/designs/specs/_template-spec.md`
- `docs/designs/TOKEN-REFERENCE.md`

## Output Format

If design_pages is not empty:
```json
{
  "status": "success",
  "created": {
    "directories": [
      "docs/designs/source/overview/",
      "docs/designs/source/dashboard/"
    ],
    "specs": [
      "docs/designs/specs/overview-spec.md",
      "docs/designs/specs/dashboard-spec.md"
    ]
  },
  "updated": [
    "docs/designs/README.md"
  ],
  "nextStep": "Finalize setup"
}
```

If design_pages is empty:
```json
{
  "status": "success",
  "created": {
    "directories": [],
    "specs": []
  },
  "skipped": "No design pages configured",
  "nextStep": "Finalize setup"
}
```

## Error Handling

- If template spec doesn't exist, report warning and continue
- If README markers not found, report warning and continue
- Directory creation failures should be reported but not stop execution
