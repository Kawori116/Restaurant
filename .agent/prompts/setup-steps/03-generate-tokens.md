# Step 3: Generate TOKEN-REFERENCE.md

Parse CSS token files and generate comprehensive token documentation.

## Source Files

Read and parse these CSS files:

### 1. Typography (src/styles/tokens/typography.css)

Extract tokens matching these patterns:
- `--text-*-size` (font sizes)
- `--text-*-line-height` (line heights)
- `--font-weight-*` (font weights)

Group into categories:
- **Display**: `--text-display-*`
- **Headlines**: `--text-h1-*` through `--text-h6-*`
- **Body**: `--text-body-*`, `--text-body-sm-*`, `--text-body-lg-*`
- **Labels**: `--text-label-*`, `--text-label-sm-*`

### 2. Spacing (src/styles/tokens/spacing.css)

Extract tokens:
- `--space-0` through `--space-96` (base scale)
- `--section-padding-*` (section spacing)
- `--container-*` (container widths)
- Grid configuration values

### 3. Colors (src/styles/globals.css)

Extract from `:root` (light mode):
- `--background`, `--foreground`
- `--card`, `--card-foreground`
- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--muted`, `--muted-foreground`
- `--destructive`, `--destructive-foreground`
- `--success`, `--success-foreground`
- `--warning`, `--warning-foreground`
- `--border`, `--input`, `--ring`

Extract from `.dark` (dark mode):
- Same tokens with dark theme values

### 4. Effects (src/styles/tokens/borders.css)

Extract tokens:
- `--shadow-*` (box shadows)
- `--radius-*` (border radius)
- `--border-*` (border styles)

## Output File

Write to: `docs/designs/TOKEN-REFERENCE.md`

## Output Format

```markdown
# Design Token Reference

> Auto-generated from src/styles/tokens/
> Last updated: [current date]

## Typography

### Display

| Token | Size | px | Line Height | Tailwind |
|-------|------|-----|-------------|----------|
| --text-display-lg-size | 3.5rem | 56px | 1.1 | text-display-lg |

### Headlines

| Token | Size | px | Line Height | Tailwind |
|-------|------|-----|-------------|----------|
| --text-h1-size | 2.25rem | 36px | 1.2 | text-h1 |
...

### Body

| Token | Size | px | Line Height | Tailwind |
|-------|------|-----|-------------|----------|
| --text-body-size | 1rem | 16px | 1.5 | text-body |
...

## Spacing

### Base Scale

| Token | Value | px | Tailwind |
|-------|-------|-----|----------|
| --space-0 | 0 | 0px | space-0 |
| --space-1 | 0.25rem | 4px | space-1 |
...

### Section Padding

| Token | Value | px | Use Case |
|-------|-------|-----|----------|
| --section-padding-sm | 2rem | 32px | Compact sections |
...

## Colors

### Light Mode

| Name | RGB | Tailwind | Use Case |
|------|-----|----------|----------|
| background | 255 255 255 | bg-background | Page background |
| foreground | 10 10 10 | text-foreground | Primary text |
...

### Dark Mode

| Name | RGB | Tailwind | Use Case |
|------|-----|----------|----------|
| background | 10 10 10 | bg-background | Page background |
...

## Effects

### Shadows

| Token | Tailwind | Use Case |
|-------|----------|----------|
| --shadow-sm | shadow-sm | Subtle elevation |
...

### Border Radius

| Token | Value | px | Tailwind |
|-------|-------|-----|----------|
| --radius-sm | 0.25rem | 4px | rounded-sm |
...
```

## Parsing Notes

- Extract values from CSS custom property definitions: `--name: value;`
- Convert rem to px (1rem = 16px)
- Include comments as use case descriptions where available
- Map tokens to Tailwind utility classes

## Output Format

```json
{
  "status": "success",
  "generated": "docs/designs/TOKEN-REFERENCE.md",
  "tokenCounts": {
    "typography": 15,
    "spacing": 25,
    "colors": 30,
    "effects": 12
  },
  "nextStep": "Create design folders"
}
```
