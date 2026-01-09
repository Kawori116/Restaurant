# Analyze Design

Analyze design screenshots without generating code. Use before `/implement-section`.

## Usage

```bash
/analyze-design [path-to-screenshot-or-folder]
```

## Examples

```bash
/analyze-design docs/designs/screenshots/pricing/
/analyze-design docs/designs/screenshots/landing/hero-section.png
```

## Instructions

1. Read the screenshot(s) and any `_manifest.json`
2. Read `docs/designs/STYLE-GUIDE.md` or `SETUP.md` Section 12 for style preferences
3. Reference tokens from `docs/designs/TOKEN-REFERENCE.md`

**Do NOT generate code** - analysis only.

## Output Format

```markdown
# Design Analysis: [name]

## Overview
[1-2 sentence summary]

## Style Alignment
| Setting | Project Value | Design | Match? |
|---------|--------------|--------|--------|

## Token Mapping
| Element | Observed | Token | Tailwind |
|---------|----------|-------|----------|

## Components Needed
- [ ] button, card, accordion...

## Implementation Notes
- Responsive: [behavior]
- Accessibility: [considerations]

## Next Steps
→ /implement-section [path] --feature [name]
```
