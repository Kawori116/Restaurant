# Playful Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Rounded, friendly shapes
- Bright, cheerful colors
- Fun micro-interactions
- Approachable typography
- Delightful surprises
- Welcoming feel

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-lg`, colored shadows |
| Borders | Thick, colorful `border-2` |
| Radius | `rounded-2xl`, `rounded-3xl`, `rounded-full` |
| Spacing | Spacious: `gap-6`, `gap-8`, `p-6`, `p-8` |
| Colors | Bright, saturated, multiple accents |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-5xl mx-auto px-6 }

/* Cards */
.card { @apply bg-card rounded-3xl shadow-lg p-8
        hover:shadow-xl hover:-translate-y-1 transition-all duration-300 }

/* Buttons */
.btn-primary { @apply bg-primary text-primary-foreground rounded-full px-8 py-3
               font-semibold hover:scale-105 transition-transform duration-200 }
.btn-secondary { @apply bg-secondary rounded-full px-6 py-2.5 }

/* Typography */
.heading { @apply font-bold tracking-tight }
```

## Component Patterns

### Buttons
- Pill-shaped (rounded-full)
- Bounce/scale on hover
- Fun hover effects

### Cards
- Very rounded corners
- Lift effect on hover
- Playful shadows

### Icons
- Filled, chunky style
- Consider emoji integration
- Animated on interaction

### Animations
```css
/* Bounce effect */
hover:scale-105 active:scale-95 transition-transform duration-200

/* Wiggle on hover */
hover:animate-wiggle

/* Float effect */
animate-float
```

### Illustrations
- Use illustrations where possible
- Character mascots welcome
- Hand-drawn style elements

## Do's

- Add delightful micro-interactions
- Use friendly, casual copy
- Include Easter eggs
- Celebrate user actions

## Don'ts

- Be overly serious
- Use corporate language
- Make it feel formal
- Skip celebration moments
