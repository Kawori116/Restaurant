# Fluent Design (Windows 11) Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Acrylic blur backgrounds (Mica material)
- Reveal highlight effects on hover
- Subtle, purposeful animations
- Depth through layering and shadows
- Rounded corners with consistent radii
- Clear visual hierarchy
- Light/dark theme with seamless transitions

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | Elevation levels: `shadow-sm`, `shadow-md`, `shadow-lg` |
| Borders | Subtle: `border border-white/10` on glass surfaces |
| Radius | `rounded-md` (4px), `rounded-lg` (8px) |
| Spacing | Balanced: `gap-3`, `gap-4`, `p-3`, `p-4` |
| Colors | System colors with acrylic/mica overlays |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-6xl mx-auto px-4 }

/* Mica Background (simulated) */
.mica-bg {
  @apply bg-zinc-50/80 dark:bg-zinc-900/80 backdrop-blur-xl;
}

/* Acrylic Card */
.acrylic-card {
  @apply bg-white/70 dark:bg-zinc-800/70 backdrop-blur-xl
         border border-black/5 dark:border-white/10
         rounded-lg shadow-sm p-4;
}

/* Fluent Button - Primary */
.btn-fluent-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white
         font-normal rounded-md px-4 py-2
         transition-colors duration-150;
}

/* Fluent Button - Default */
.btn-fluent-default {
  @apply bg-zinc-100 dark:bg-zinc-800
         hover:bg-zinc-200 dark:hover:bg-zinc-700
         border border-black/5 dark:border-white/10
         text-zinc-900 dark:text-zinc-100
         font-normal rounded-md px-4 py-2
         transition-colors duration-150;
}

/* Fluent Button - Subtle */
.btn-fluent-subtle {
  @apply bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800
         text-zinc-700 dark:text-zinc-300
         rounded-md px-3 py-1.5
         transition-colors duration-150;
}

/* Typography */
.display-fluent { @apply text-5xl font-semibold tracking-tight; }
.title-fluent { @apply text-xl font-semibold; }
.subtitle-fluent { @apply text-base font-semibold; }
.body-fluent { @apply text-sm text-zinc-700 dark:text-zinc-300; }
.caption-fluent { @apply text-xs text-zinc-500; }
```

## Component Patterns

### Navigation Pane
```tsx
<nav className="w-64 h-full bg-zinc-50/50 dark:bg-zinc-900/50
                backdrop-blur-xl border-r border-black/5
                dark:border-white/5 p-2">
  <div className="space-y-1">
    <button className="w-full flex items-center gap-3 px-3 py-2
                       rounded-md bg-blue-600/10 text-blue-600
                       dark:text-blue-400 font-medium text-sm">
      <Home className="w-5 h-5" />
      Home
    </button>
    <button className="w-full flex items-center gap-3 px-3 py-2
                       rounded-md hover:bg-zinc-200/50
                       dark:hover:bg-zinc-800/50 text-zinc-700
                       dark:text-zinc-300 text-sm transition-colors">
      <Settings className="w-5 h-5" />
      Settings
    </button>
  </div>
</nav>
```

### Cards with Reveal Effect
```tsx
<div className="group relative bg-white/70 dark:bg-zinc-800/70
                backdrop-blur-xl border border-black/5
                dark:border-white/10 rounded-lg p-4
                hover:border-black/10 dark:hover:border-white/15
                transition-colors duration-200">
  {/* Reveal highlight gradient (simulated) */}
  <div className="absolute inset-0 rounded-lg opacity-0
                  group-hover:opacity-100 transition-opacity duration-300
                  bg-gradient-to-br from-white/20 to-transparent
                  pointer-events-none" />

  <div className="relative">
    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
      Card Title
    </h3>
    <p className="text-sm text-zinc-600 dark:text-zinc-400">
      Card content with subtle reveal effect on hover.
    </p>
  </div>
</div>
```

### Command Bar
```tsx
<div className="flex items-center gap-2 p-2 bg-white/70
                dark:bg-zinc-800/70 backdrop-blur-xl
                border border-black/5 dark:border-white/10 rounded-lg">
  <button className="p-2 rounded-md hover:bg-zinc-100
                     dark:hover:bg-zinc-700 transition-colors">
    <ArrowLeft className="w-4 h-4" />
  </button>
  <button className="p-2 rounded-md hover:bg-zinc-100
                     dark:hover:bg-zinc-700 transition-colors">
    <ArrowRight className="w-4 h-4" />
  </button>
  <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-700 mx-1" />
  <button className="flex items-center gap-2 px-3 py-1.5 rounded-md
                     hover:bg-zinc-100 dark:hover:bg-zinc-700
                     text-sm transition-colors">
    <Copy className="w-4 h-4" />
    Copy
  </button>
</div>
```

### Info Bar
```tsx
<div className="flex items-center gap-3 px-4 py-3
                bg-blue-500/10 border border-blue-500/20
                rounded-lg text-sm">
  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
  <p className="text-zinc-700 dark:text-zinc-300 flex-1">
    This is an informational message.
  </p>
  <button className="text-blue-600 dark:text-blue-400 font-medium
                     hover:underline">
    Learn more
  </button>
</div>
```

### Toggle Switch
```tsx
<button className="relative w-10 h-5 rounded-full
                   bg-zinc-300 dark:bg-zinc-600
                   data-[state=checked]:bg-blue-600
                   transition-colors duration-200">
  <span className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full
                   bg-white shadow-sm
                   data-[state=checked]:translate-x-5
                   transition-transform duration-200" />
</button>
```

## Animation Guidelines

- Short durations: 150ms for micro-interactions
- Standard easing: `ease-out` or `cubic-bezier(0.1, 0.9, 0.2, 1)`
- Reveal highlights: fade in over 200-300ms
- Connected animations for related elements
- Avoid bouncy/spring animations

## Color System

```css
/* Light Mode */
--background: 249 249 249;        /* Light gray base */
--surface: 255 255 255;           /* White cards */
--foreground: 0 0 0;              /* Black text */
--muted: 243 243 243;             /* Subtle bg */
--accent: 0 120 212;              /* Windows blue */

/* Dark Mode */
--background: 32 32 32;           /* Dark base */
--surface: 44 44 44;              /* Elevated surface */
--foreground: 255 255 255;        /* White text */
--muted: 50 50 50;                /* Subtle bg */
--accent: 96 205 255;             /* Light blue */

/* Acrylic overlays */
--acrylic-light: rgba(255, 255, 255, 0.7);
--acrylic-dark: rgba(44, 44, 44, 0.7);
```

## Do's

- Use acrylic/blur effects on overlays and panels
- Apply subtle reveal highlights on hover
- Keep rounded corners consistent (4-8px)
- Use layered shadows for depth
- Implement smooth color transitions
- Use Segoe UI or similar system font

## Don'ts

- Overuse acrylic (performance cost)
- Use heavy shadows without layering
- Apply sharp corners to interactive elements
- Skip hover states
- Use overly decorative elements
- Forget dark mode adaptations
