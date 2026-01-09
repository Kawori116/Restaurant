# Minimal Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Clean, uncluttered layouts
- Generous whitespace
- Subtle or no shadows
- Neutral color palette
- Simple, understated typography
- Focus on content over decoration

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-none`, `shadow-xs` |
| Borders | `border-0`, `border` (hairline) |
| Radius | `rounded-sm` (4px) |
| Spacing | Spacious: `gap-6`, `gap-8`, `p-6`, `p-8` |
| Colors | Muted, desaturated tones |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-4xl mx-auto px-6 }

/* Cards */
.card { @apply bg-background border-0 p-6 }

/* Buttons */
.btn-primary { @apply bg-transparent border text-foreground hover:bg-muted }
.btn-secondary { @apply text-muted-foreground hover:text-foreground }

/* Typography */
.heading { @apply font-normal tracking-tight }
```

## Component Patterns

### Buttons
- Prefer ghost/outline variants
- Text-based buttons for secondary actions
- Minimal hover states (opacity or underline)

### Cards
- Borderless or single hairline border
- No shadows
- Generous internal padding

### Icons
- Outline style (lucide-react default)
- Thin stroke weight
- Subtle, not attention-grabbing

### Forms
- Underline inputs preferred
- Minimal field chrome
- Floating labels

## Do's

- Use ample whitespace between sections
- Let content breathe
- Use typography for hierarchy (not decoration)
- Prefer monochrome icons

## Don'ts

- Add decorative elements
- Use heavy shadows
- Over-style form elements
- Use bright accent colors
