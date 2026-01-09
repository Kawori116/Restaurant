# Corporate Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Professional, trustworthy appearance
- Structured grid layouts
- Conservative color choices
- Formal typography
- Clear data presentation
- Accessibility-first

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-sm` |
| Borders | Visible, structured `border` |
| Radius | `rounded`, `rounded-md` (4-8px) |
| Spacing | Comfortable to compact: `gap-3`, `gap-4`, `p-4` |
| Colors | Blue/gray palette, muted accents |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-7xl mx-auto px-4 lg:px-8 }

/* Cards */
.card { @apply bg-card border rounded-md shadow-sm p-4 }

/* Buttons */
.btn-primary { @apply bg-primary text-primary-foreground rounded-md px-4 py-2
               font-medium hover:bg-primary/90 }
.btn-secondary { @apply border border-input bg-background rounded-md px-4 py-2 }

/* Typography */
.heading { @apply font-semibold text-foreground }
```

## Component Patterns

### Buttons
- Traditional button styles
- Clear, professional labels
- Consistent sizing

### Cards
- Visible borders
- Structured content layout
- Header/body/footer pattern

### Tables
- Prefer tables over cards for data
- Clear column headers
- Alternating row backgrounds
- Sortable columns

### Forms
- Traditional labeled inputs
- Clear field grouping
- Inline validation messages

### Data Display
- Charts: clean, data-focused
- Numbers: formatted, aligned
- Status badges: muted colors

## Do's

- Use tables for structured data
- Maintain formal tone in copy
- Include clear CTAs
- Prioritize scannability

## Don'ts

- Use playful animations
- Over-decorate interfaces
- Use casual language
- Hide important information
