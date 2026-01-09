# Apple Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Precision and refinement in every detail
- Generous whitespace with purposeful content density
- SF Pro-inspired typography with tight letter-spacing
- Subtle gradients and depth through light shadows
- Smooth, spring-physics animations
- Hardware-inspired tactile feel
- Clean, intuitive hierarchy

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-sm`, custom soft shadows with blur |
| Borders | Barely visible or none, rely on subtle elevation |
| Radius | `rounded-xl` (12px), `rounded-2xl` (16px) for cards |
| Spacing | Generous: `gap-6`, `gap-8`, `py-20`, `py-24` |
| Colors | Neutral with blue accent, clean whites, deep blacks |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-6xl mx-auto px-6 lg:px-8 }

/* Apple-style Card */
.card-apple {
  @apply bg-white dark:bg-zinc-900 rounded-2xl
         shadow-[0_2px_8px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.08)]
         p-6 lg:p-8;
}

/* Apple-style Button - Primary */
.btn-apple-primary {
  @apply bg-blue-500 hover:bg-blue-600 text-white font-medium
         rounded-full px-6 py-3 transition-all duration-200
         active:scale-[0.97];
}

/* Apple-style Button - Secondary */
.btn-apple-secondary {
  @apply bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200
         dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100
         font-medium rounded-full px-6 py-3
         transition-all duration-200 active:scale-[0.97];
}

/* Typography */
.heading-apple {
  @apply font-semibold tracking-tight text-zinc-900 dark:text-zinc-100;
}

.subheading-apple {
  @apply font-medium text-zinc-500 dark:text-zinc-400;
}
```

## Component Patterns

### Hero Section
```tsx
<section className="py-24 lg:py-32 text-center">
  <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight
                 bg-gradient-to-b from-zinc-900 to-zinc-600
                 dark:from-white dark:to-zinc-400
                 bg-clip-text text-transparent">
    Headline
  </h1>
  <p className="mt-6 text-xl text-zinc-500 max-w-2xl mx-auto">
    Subheadline with just enough detail.
  </p>
</section>
```

### Cards
```tsx
<div className="bg-white dark:bg-zinc-900 rounded-2xl p-6
                shadow-[0_2px_8px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.08)]
                hover:shadow-[0_4px_12px_rgba(0,0,0,0.06),0_8px_32px_rgba(0,0,0,0.12)]
                transition-shadow duration-300">
  {/* content */}
</div>
```

### Buttons
```tsx
{/* Primary CTA */}
<button className="bg-blue-500 hover:bg-blue-600 text-white
                   font-medium rounded-full px-8 py-3.5
                   transition-all duration-200 active:scale-[0.97]">
  Get Started
</button>

{/* Secondary */}
<button className="text-blue-500 hover:text-blue-600 font-medium
                   transition-colors">
  Learn More →
</button>
```

### Navigation
```tsx
<nav className="fixed top-0 w-full bg-white/80 dark:bg-zinc-900/80
                backdrop-blur-xl border-b border-zinc-200/50
                dark:border-zinc-800/50 z-50">
  <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
    {/* nav content */}
  </div>
</nav>
```

## Animation Guidelines

- Use spring physics: `transition-all duration-300 ease-out`
- Subtle scale on press: `active:scale-[0.97]`
- Smooth opacity transitions for reveals
- Parallax effects on scroll for hero sections
- Staggered animations for lists

## Color System

```css
/* Light Mode */
--background: 255 255 255;      /* Pure white */
--foreground: 24 24 27;         /* zinc-900 */
--muted: 244 244 245;           /* zinc-100 */
--accent: 59 130 246;           /* blue-500 */

/* Dark Mode */
--background: 24 24 27;         /* zinc-900 */
--foreground: 244 244 245;      /* zinc-100 */
--muted: 39 39 42;              /* zinc-800 */
--accent: 96 165 250;           /* blue-400 */
```

## Do's

- Use generous whitespace between sections
- Apply subtle shadows for depth, not borders
- Keep typography clean and precise
- Use SF Pro or Inter font family
- Implement smooth, natural animations
- Use rounded-full for buttons, rounded-2xl for cards

## Don'ts

- Use harsh borders or outlines
- Overcrowd the interface
- Use jarring or linear animations
- Mix too many colors
- Add unnecessary decorative elements
- Use flat, shadow-less designs
