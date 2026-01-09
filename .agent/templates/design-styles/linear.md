# Linear / Vercel Minimalist Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Extreme minimalism with purposeful sparse layouts
- High contrast black/white with single accent color
- Generous white space (negative space as design element)
- Subtle, almost invisible interactions
- Monospace or geometric sans-serif typography
- Ultra-clean lines and sharp precision
- Command-line / developer aesthetic

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-none`, occasionally `shadow-sm` |
| Borders | Hairline borders: `border border-zinc-200 dark:border-zinc-800` |
| Radius | `rounded-md` (6px), `rounded-lg` (8px) |
| Spacing | Extreme whitespace: `gap-8`, `gap-12`, `py-24`, `py-32` |
| Colors | Black, white, one accent (blue, violet, or green) |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-5xl mx-auto px-6 }

/* Linear-style Card */
.card-linear {
  @apply bg-white dark:bg-zinc-950 border border-zinc-200
         dark:border-zinc-800 rounded-lg p-6;
}

/* Linear-style Button - Primary */
.btn-linear-primary {
  @apply bg-zinc-900 dark:bg-white text-white dark:text-zinc-900
         font-medium text-sm rounded-md px-4 py-2
         hover:bg-zinc-800 dark:hover:bg-zinc-100
         transition-colors duration-150;
}

/* Linear-style Button - Ghost */
.btn-linear-ghost {
  @apply text-zinc-600 dark:text-zinc-400 font-medium text-sm
         hover:text-zinc-900 dark:hover:text-zinc-100
         transition-colors duration-150;
}

/* Typography */
.heading-linear {
  @apply font-medium tracking-tight text-zinc-900 dark:text-zinc-100;
}

.body-linear {
  @apply text-zinc-600 dark:text-zinc-400 leading-relaxed;
}

/* Monospace accent */
.mono-linear {
  @apply font-mono text-sm text-zinc-500 dark:text-zinc-500;
}
```

## Component Patterns

### Hero Section
```tsx
<section className="py-32 lg:py-40">
  <div className="max-w-3xl">
    <p className="font-mono text-sm text-zinc-500 mb-4">
      Introducing v2.0
    </p>
    <h1 className="text-4xl lg:text-5xl font-medium tracking-tight
                   text-zinc-900 dark:text-zinc-100 leading-[1.1]">
      Build software at the
      <span className="text-zinc-400 dark:text-zinc-600"> speed of thought</span>
    </h1>
    <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400 max-w-xl">
      A single, focused sentence explaining the value proposition.
    </p>
    <div className="mt-8 flex gap-4">
      <button className="bg-zinc-900 dark:bg-white text-white
                         dark:text-zinc-900 rounded-md px-4 py-2
                         text-sm font-medium">
        Get Started
      </button>
      <button className="text-zinc-600 dark:text-zinc-400 text-sm font-medium
                         hover:text-zinc-900 dark:hover:text-zinc-100">
        Documentation →
      </button>
    </div>
  </div>
</section>
```

### Cards
```tsx
<div className="border border-zinc-200 dark:border-zinc-800
                rounded-lg p-6 hover:border-zinc-300
                dark:hover:border-zinc-700 transition-colors">
  <div className="flex items-center gap-3 mb-4">
    <div className="w-8 h-8 rounded-md bg-zinc-100 dark:bg-zinc-900
                    flex items-center justify-center">
      <Icon className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
    </div>
    <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
      Feature
    </h3>
  </div>
  <p className="text-sm text-zinc-600 dark:text-zinc-400">
    Brief description.
  </p>
</div>
```

### Navigation
```tsx
<nav className="fixed top-0 w-full bg-white/50 dark:bg-zinc-950/50
                backdrop-blur-sm border-b border-zinc-200
                dark:border-zinc-800 z-50">
  <div className="max-w-5xl mx-auto px-6 h-14 flex items-center
                  justify-between">
    <span className="font-medium text-zinc-900 dark:text-zinc-100">
      Logo
    </span>
    <div className="flex items-center gap-6 text-sm text-zinc-600
                    dark:text-zinc-400">
      <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">
        Features
      </a>
      <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">
        Docs
      </a>
    </div>
  </div>
</nav>
```

### Keyboard Shortcuts Badge
```tsx
<kbd className="px-2 py-1 text-xs font-mono bg-zinc-100 dark:bg-zinc-900
                border border-zinc-200 dark:border-zinc-800 rounded">
  ⌘K
</kbd>
```

## Animation Guidelines

- Ultra-subtle: `transition-colors duration-150`
- No bouncing or spring animations
- Opacity and color changes only
- Stagger fade-in for content: 50-100ms delays
- No transforms except subtle hover states

## Color System

```css
/* Light Mode */
--background: 255 255 255;      /* Pure white */
--foreground: 24 24 27;         /* zinc-900 */
--muted: 244 244 245;           /* zinc-100 */
--muted-foreground: 82 82 91;   /* zinc-600 */
--border: 228 228 231;          /* zinc-200 */
--accent: 99 102 241;           /* indigo-500 */

/* Dark Mode */
--background: 9 9 11;           /* zinc-950 */
--foreground: 244 244 245;      /* zinc-100 */
--muted: 24 24 27;              /* zinc-900 */
--muted-foreground: 161 161 170; /* zinc-400 */
--border: 39 39 42;             /* zinc-800 */
--accent: 129 140 248;          /* indigo-400 */
```

## Do's

- Use extreme whitespace as a design element
- Rely on typography hierarchy over decoration
- Keep interactions subtle and fast
- Use monospace for technical/code elements
- Maintain high contrast in text
- Use hairline borders sparingly

## Don'ts

- Add gradients or complex backgrounds
- Use heavy shadows
- Over-animate elements
- Use more than one accent color
- Add rounded-full to anything except avatars
- Use decorative icons or illustrations
