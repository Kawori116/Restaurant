# Modern Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Bold, confident typography
- Vibrant accent colors
- Smooth micro-interactions
- Card-based layouts
- Clear visual hierarchy
- Polished, refined feel

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-md`, `shadow-lg` |
| Borders | Clean, purposeful borders |
| Radius | `rounded-lg` (12px), `rounded-xl` |
| Spacing | Comfortable: `gap-4`, `gap-6`, `p-4`, `p-6` |
| Colors | Vibrant primary, clean neutrals |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-6xl mx-auto px-4 md:px-6 }

/* Cards */
.card { @apply bg-card rounded-xl shadow-md p-6 }

/* Buttons */
.btn-primary { @apply bg-primary text-primary-foreground rounded-lg px-6 py-2.5
               hover:bg-primary/90 transition-colors duration-200 }
.btn-secondary { @apply bg-secondary text-secondary-foreground rounded-lg }

/* Typography */
.heading { @apply font-semibold tracking-tight }
```

## Component Patterns

### Buttons
- Filled buttons for primary actions
- Clear hover/active states
- Smooth color transitions (200ms)

### Cards
- Subtle shadow for depth
- Rounded corners (12px+)
- Clean internal spacing

### Icons
- Filled style preferred
- Consistent sizing (16px, 20px, 24px)
- Aligned with text

### Forms
- Bordered inputs with focus rings
- Clear validation states
- Accessible labels

## Transitions

```css
/* Standard transitions */
transition-all duration-200 ease-out
transition-colors duration-200
transition-transform duration-200
```

## Do's

- Use consistent spacing rhythm
- Apply smooth hover states
- Maintain clear visual hierarchy
- Use the primary color purposefully

## Don'ts

- Over-animate (keep it subtle)
- Mix border radius sizes
- Use too many accent colors
- Forget focus states
