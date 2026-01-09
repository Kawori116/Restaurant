# Glassmorphism Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Frosted glass effects
- Background blur
- Transparency/translucency
- Subtle borders
- Light and airy feel
- Layered depth

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-lg`, `shadow-xl` (subtle) |
| Borders | `border border-white/20` |
| Radius | `rounded-xl`, `rounded-2xl` |
| Spacing | Comfortable: `gap-4`, `gap-6`, `p-6` |
| Colors | Translucent whites, subtle gradients |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-6xl mx-auto px-6 }

/* Glass Card - Core Pattern */
.glass-card {
  @apply bg-white/10 backdrop-blur-xl border border-white/20
         rounded-2xl shadow-xl p-6;
}

/* Glass Card - Light Mode */
.glass-card-light {
  @apply bg-white/70 backdrop-blur-lg border border-white/50
         rounded-xl shadow-lg;
}

/* Glass Button */
.btn-glass {
  @apply bg-white/20 backdrop-blur-md border border-white/30
         rounded-xl px-6 py-2.5 hover:bg-white/30 transition-colors;
}

/* Typography */
.heading { @apply font-semibold text-foreground drop-shadow-sm }
```

## Component Patterns

### Cards
```tsx
<div className="bg-white/10 backdrop-blur-xl rounded-2xl
                border border-white/20 shadow-xl p-6">
  {/* content */}
</div>
```

### Buttons
```tsx
<button className="bg-white/20 backdrop-blur-md rounded-xl
                   border border-white/30 px-6 py-2.5
                   hover:bg-white/30 transition-all">
  Button
</button>
```

### Navigation
```tsx
<nav className="fixed top-0 w-full bg-background/80 backdrop-blur-lg
                border-b border-white/10 z-50">
  {/* nav content */}
</nav>
```

### Modals
```tsx
<div className="bg-white/15 backdrop-blur-2xl rounded-3xl
                border border-white/25 shadow-2xl p-8">
  {/* modal content */}
</div>
```

## Background Requirements

Glassmorphism works best with:
- Gradient backgrounds
- Image backgrounds
- Colorful/busy backgrounds

```css
/* Example gradient background */
.glass-bg {
  @apply bg-gradient-to-br from-primary/20 via-background to-secondary/20;
}
```

## Do's

- Use on colorful/gradient backgrounds
- Apply consistent blur levels
- Add subtle borders for definition
- Layer multiple glass elements

## Don'ts

- Use on plain white backgrounds (no contrast)
- Over-blur (keep readable)
- Forget fallbacks for older browsers
- Stack too many transparent layers

## Browser Support Note

```css
/* Fallback for browsers without backdrop-blur */
@supports not (backdrop-filter: blur()) {
  .glass-card {
    background: rgba(255, 255, 255, 0.9);
  }
}
```
