# Brutalist Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Raw, unpolished aesthetic
- Bold, heavy borders
- High contrast
- Unconventional layouts
- Mono/system fonts
- Anti-design sensibility

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-none` or very heavy `shadow-2xl` |
| Borders | Thick `border-2`, `border-4`, `border-black` |
| Radius | `rounded-none` (sharp corners) |
| Spacing | Irregular, intentional |
| Colors | Black, white, single accent |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-4xl mx-auto px-4 }

/* Cards */
.card { @apply bg-background border-2 border-foreground p-6 }

/* Buttons */
.btn-primary { @apply bg-foreground text-background border-2 border-foreground
               px-6 py-3 font-bold uppercase tracking-wide
               hover:bg-background hover:text-foreground }
.btn-secondary { @apply border-2 border-foreground bg-transparent px-6 py-3 }

/* Typography */
.heading { @apply font-black uppercase tracking-wide }
```

## Component Patterns

### Buttons
- Sharp corners (no radius)
- Heavy borders
- Uppercase text
- Invert on hover

### Cards
- Thick black borders
- No shadows OR dramatic offset shadows
- Raw, unrefined edges

### Typography
- System/mono fonts
- Uppercase headings
- High contrast (black/white)
- Intentionally "ugly"

### Layout
- Asymmetric grids
- Overlapping elements
- Broken conventions
- Unexpected spacing

## CSS Patterns

```css
/* Offset shadow (brutalist signature) */
.brutalist-shadow {
  @apply shadow-[8px_8px_0px_0px_rgba(0,0,0,1)];
}

/* Hover invert */
.brutalist-btn:hover {
  @apply bg-foreground text-background;
}

/* Harsh underline */
.brutalist-link {
  @apply underline decoration-4 underline-offset-4;
}
```

## Do's

- Break design conventions
- Use stark contrast
- Be intentionally raw
- Embrace imperfection

## Don'ts

- Add subtle gradients
- Use rounded corners
- Over-polish the UI
- Follow "safe" patterns
