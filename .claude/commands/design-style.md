# Design Style

View or update design style preferences.

## Usage

```bash
/design-style              # View current preferences
/design-style --edit       # Update interactively
```

## View Mode

Reads and displays current style from:
- `docs/designs/STYLE-GUIDE.md` (if exists)
- `SETUP.md` Section 12 (fallback)

## Edit Mode

Present options via AskUserQuestion:

| Setting | Options |
|---------|---------|
| Visual Style | minimal, modern, corporate, playful, brutalist, glassmorphism, apple, linear, material-you, fluent, bento |
| Border Radius | none, subtle, rounded, pill |
| Shadow Style | none, subtle, elevated, dramatic |
| Animation | none, minimal, smooth, expressive |
| Color Palette | neutral, warm, cool, vibrant, monochrome |
| Density | compact, comfortable, spacious |

After selection:
1. Update `SETUP.md` Section 12
2. Regenerate `docs/designs/STYLE-GUIDE.md` from `.agent/templates/design-styles/[style].md`

## Files

| File | Purpose |
|------|---------|
| `SETUP.md` | Stores preferences (Section 12) |
| `docs/designs/STYLE-GUIDE.md` | Generated style guide |
| `.agent/templates/design-styles/*.md` | Style templates |
