# Material You (Material Design 3) Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Dynamic color theming (adaptable palettes)
- Rounded, friendly shapes with generous radius
- Elevation through tonal surfaces (not just shadows)
- M3 typography scale with prominent headings
- Expressive but purposeful motion
- Accessible contrast ratios built-in
- Layer-based depth system

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | Tonal elevation: `bg-primary/5`, `bg-primary/10` |
| Borders | Minimal, use tonal surfaces instead |
| Radius | `rounded-xl` (12px), `rounded-2xl` (16px), `rounded-full` for FABs |
| Spacing | Comfortable: `gap-4`, `gap-6`, `p-4`, `p-6` |
| Colors | Dynamic from primary: tonal palette (surface, container, on-surface) |

## Tailwind Classes

```css
/* Containers */
.container { @apply max-w-7xl mx-auto px-4 sm:px-6 }

/* M3 Surface Card */
.surface-card {
  @apply bg-zinc-50 dark:bg-zinc-900 rounded-xl p-4;
}

/* M3 Elevated Card */
.elevated-card {
  @apply bg-white dark:bg-zinc-800 rounded-2xl p-6
         shadow-md dark:shadow-none;
}

/* M3 Filled Button */
.btn-m3-filled {
  @apply bg-primary text-primary-foreground font-medium
         rounded-full px-6 py-2.5
         hover:shadow-md hover:bg-primary/90
         active:scale-[0.98] transition-all duration-200;
}

/* M3 Tonal Button */
.btn-m3-tonal {
  @apply bg-primary/10 text-primary font-medium
         rounded-full px-6 py-2.5
         hover:bg-primary/20
         active:scale-[0.98] transition-all duration-200;
}

/* M3 Outlined Button */
.btn-m3-outlined {
  @apply border border-zinc-300 dark:border-zinc-700
         text-primary font-medium rounded-full px-6 py-2.5
         hover:bg-primary/5 transition-colors duration-200;
}

/* M3 FAB */
.fab-m3 {
  @apply bg-primary-container text-on-primary-container
         rounded-2xl p-4 shadow-lg
         hover:shadow-xl active:scale-[0.95]
         transition-all duration-200;
}

/* Typography */
.display-large { @apply text-6xl font-normal tracking-tight; }
.headline-large { @apply text-3xl font-normal; }
.title-large { @apply text-xl font-medium; }
.body-large { @apply text-base leading-relaxed; }
.label-large { @apply text-sm font-medium tracking-wide; }
```

## Component Patterns

### Top App Bar
```tsx
<header className="sticky top-0 z-50 bg-background/95 backdrop-blur
                   supports-[backdrop-filter]:bg-background/60">
  <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
    <button className="p-2 rounded-full hover:bg-zinc-100
                       dark:hover:bg-zinc-800 transition-colors">
      <Menu className="w-6 h-6" />
    </button>
    <h1 className="text-xl font-normal flex-1">App Title</h1>
    <button className="p-2 rounded-full hover:bg-zinc-100
                       dark:hover:bg-zinc-800 transition-colors">
      <Search className="w-6 h-6" />
    </button>
  </div>
</header>
```

### Cards
```tsx
{/* Elevated Card */}
<div className="bg-white dark:bg-zinc-800 rounded-2xl p-6
                shadow-md dark:shadow-none
                hover:shadow-lg transition-shadow duration-300">
  <div className="aspect-video rounded-xl bg-zinc-100 dark:bg-zinc-700 mb-4" />
  <h3 className="text-xl font-medium mb-2">Card Title</h3>
  <p className="text-zinc-600 dark:text-zinc-400 mb-4">
    Supporting text that explains the card content.
  </p>
  <div className="flex gap-2">
    <button className="bg-primary text-primary-foreground rounded-full
                       px-4 py-2 text-sm font-medium">
      Action
    </button>
    <button className="text-primary rounded-full px-4 py-2
                       text-sm font-medium hover:bg-primary/10">
      Secondary
    </button>
  </div>
</div>

{/* Filled Card (tonal surface) */}
<div className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-6">
  <h3 className="text-xl font-medium mb-2">Tonal Card</h3>
  <p className="text-zinc-600 dark:text-zinc-400">
    Content on tonal surface.
  </p>
</div>
```

### Navigation Rail
```tsx
<nav className="fixed left-0 top-0 h-full w-20 bg-zinc-50 dark:bg-zinc-900
                flex flex-col items-center py-4 gap-2">
  <button className="w-14 h-14 rounded-2xl bg-primary/10 text-primary
                     flex flex-col items-center justify-center gap-1">
    <Home className="w-5 h-5" />
    <span className="text-xs font-medium">Home</span>
  </button>
  <button className="w-14 h-14 rounded-2xl hover:bg-zinc-100
                     dark:hover:bg-zinc-800 flex flex-col items-center
                     justify-center gap-1 text-zinc-600 dark:text-zinc-400">
    <Settings className="w-5 h-5" />
    <span className="text-xs">Settings</span>
  </button>
</nav>
```

### Chips
```tsx
{/* Filter Chip */}
<button className="inline-flex items-center gap-2 px-4 py-2
                   border border-zinc-300 dark:border-zinc-700
                   rounded-full text-sm font-medium
                   hover:bg-zinc-100 dark:hover:bg-zinc-800
                   data-[selected]:bg-primary/10 data-[selected]:border-primary
                   data-[selected]:text-primary transition-colors">
  <Check className="w-4 h-4" />
  Selected
</button>

{/* Input Chip */}
<span className="inline-flex items-center gap-1 pl-1 pr-3 py-1
                 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm">
  <img src="/avatar.jpg" className="w-6 h-6 rounded-full" />
  User Name
  <button className="ml-1 hover:bg-zinc-200 dark:hover:bg-zinc-700
                     rounded-full p-0.5">
    <X className="w-3 h-3" />
  </button>
</span>
```

## Animation Guidelines

- Emphasized easing: `cubic-bezier(0.4, 0.0, 0.2, 1)` for enter
- Standard easing: `cubic-bezier(0.4, 0.0, 0.2, 1)` for exit
- Duration: 200ms for small, 300ms for medium, 400ms for large
- Use scale transforms: `active:scale-[0.98]`
- Container transforms for navigation

## Color System (Dynamic)

```css
/* Primary tonal palette - adapt based on brand */
--primary: 99 102 241;             /* indigo-500 base */
--primary-container: 224 231 255;  /* indigo-100 */
--on-primary: 255 255 255;
--on-primary-container: 55 48 163; /* indigo-800 */

/* Surface tonal palette */
--surface: 255 255 255;
--surface-variant: 244 244 245;    /* zinc-100 */
--on-surface: 24 24 27;            /* zinc-900 */
--on-surface-variant: 82 82 91;    /* zinc-600 */

/* Outline */
--outline: 161 161 170;            /* zinc-400 */
--outline-variant: 228 228 231;    /* zinc-200 */
```

## Do's

- Use tonal surfaces for hierarchy (not just shadows)
- Apply generous border radius (12-16px)
- Use filled buttons for primary actions
- Implement FABs for key actions
- Use expressive but quick animations
- Adapt colors dynamically when possible

## Don'ts

- Use sharp corners (except for specific components)
- Rely solely on shadows for depth
- Use flat, unstyled buttons
- Skip hover/pressed states
- Use linear animations
- Ignore the tonal color system
