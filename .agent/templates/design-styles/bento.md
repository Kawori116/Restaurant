# Bento Grid Design Style

> Reference for frontend-design skill when generating components.

## Characteristics

- Modular rectangular grid layouts (like a bento box)
- Varying cell sizes for visual hierarchy
- Clean borders and defined cells
- Content organized into digestible chunks
- Responsive grid that adapts to viewport
- Interactive cards with distinct hover states
- Balance between density and breathing room

## Token Preferences

| Token | Recommended Values |
|-------|-------------------|
| Shadows | `shadow-sm`, `shadow-md` for hover states |
| Borders | `border border-zinc-200 dark:border-zinc-800` |
| Radius | `rounded-2xl` (16px), `rounded-3xl` (24px) for cards |
| Spacing | Grid gaps: `gap-4`, `gap-6`; internal: `p-6`, `p-8` |
| Colors | Clean backgrounds, accent colors for featured cells |

## Tailwind Classes

```css
/* Bento Grid Container */
.bento-grid {
  @apply grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4;
}

/* Base Bento Cell */
.bento-cell {
  @apply bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6
         border border-zinc-200 dark:border-zinc-800
         hover:shadow-lg hover:border-zinc-300
         dark:hover:border-zinc-700
         transition-all duration-300;
}

/* Featured Cell (large) */
.bento-cell-featured {
  @apply col-span-2 row-span-2 bg-gradient-to-br
         from-primary/10 to-primary/5 dark:from-primary/20
         dark:to-primary/10;
}

/* Wide Cell */
.bento-cell-wide {
  @apply col-span-2;
}

/* Tall Cell */
.bento-cell-tall {
  @apply row-span-2;
}

/* Hero Cell (extra large) */
.bento-cell-hero {
  @apply col-span-2 md:col-span-4 row-span-2;
}

/* Typography */
.bento-title {
  @apply text-lg font-semibold text-zinc-900 dark:text-zinc-100;
}

.bento-description {
  @apply text-sm text-zinc-600 dark:text-zinc-400 mt-2;
}
```

## Component Patterns

### Basic Bento Grid
```tsx
<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
  {/* Featured - 2x2 */}
  <div className="col-span-2 row-span-2 bg-gradient-to-br
                  from-blue-500 to-purple-600 rounded-3xl p-8
                  text-white flex flex-col justify-end">
    <h2 className="text-2xl font-bold">Featured Item</h2>
    <p className="text-white/80 mt-2">Main highlight content</p>
  </div>

  {/* Standard cells */}
  <div className="col-span-1 bg-zinc-50 dark:bg-zinc-900
                  rounded-2xl p-6 border border-zinc-200
                  dark:border-zinc-800">
    <Icon className="w-8 h-8 text-primary mb-4" />
    <h3 className="font-semibold">Feature</h3>
    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
      Description
    </p>
  </div>

  {/* Wide cell - 2x1 */}
  <div className="col-span-2 bg-zinc-50 dark:bg-zinc-900
                  rounded-2xl p-6 border border-zinc-200
                  dark:border-zinc-800 flex items-center gap-6">
    <div className="flex-1">
      <h3 className="font-semibold">Wide Feature</h3>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
        More space for content
      </p>
    </div>
    <div className="w-24 h-24 rounded-xl bg-zinc-200
                    dark:bg-zinc-800" />
  </div>
</div>
```

### Interactive Bento Card
```tsx
<div className="group relative bg-zinc-50 dark:bg-zinc-900
                rounded-2xl p-6 border border-zinc-200
                dark:border-zinc-800 overflow-hidden
                hover:shadow-lg hover:border-zinc-300
                dark:hover:border-zinc-700
                transition-all duration-300 cursor-pointer">
  {/* Background gradient on hover */}
  <div className="absolute inset-0 bg-gradient-to-br
                  from-primary/5 to-transparent opacity-0
                  group-hover:opacity-100 transition-opacity" />

  <div className="relative">
    <div className="w-12 h-12 rounded-xl bg-primary/10
                    flex items-center justify-center mb-4
                    group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-primary" />
    </div>
    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
      Feature Name
    </h3>
    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
      Brief description of this feature.
    </p>
    <div className="mt-4 flex items-center text-sm text-primary
                    font-medium opacity-0 translate-y-2
                    group-hover:opacity-100 group-hover:translate-y-0
                    transition-all">
      Learn more
      <ArrowRight className="w-4 h-4 ml-1" />
    </div>
  </div>
</div>
```

### Stats Bento Grid
```tsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
  {/* Large stat */}
  <div className="col-span-2 bg-gradient-to-br from-emerald-500
                  to-emerald-600 rounded-2xl p-6 text-white">
    <p className="text-emerald-100 text-sm font-medium">Revenue</p>
    <p className="text-4xl font-bold mt-2">$2.4M</p>
    <p className="text-emerald-100 text-sm mt-2">↑ 12% from last month</p>
  </div>

  {/* Small stats */}
  <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6
                  border border-zinc-200 dark:border-zinc-800">
    <p className="text-zinc-500 text-sm font-medium">Users</p>
    <p className="text-2xl font-bold mt-1">14,234</p>
  </div>

  <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6
                  border border-zinc-200 dark:border-zinc-800">
    <p className="text-zinc-500 text-sm font-medium">Active</p>
    <p className="text-2xl font-bold mt-1">8,432</p>
  </div>
</div>
```

### Image Bento Grid
```tsx
<div className="grid grid-cols-3 gap-4">
  <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden">
    <img src="/hero.jpg" alt="" className="w-full h-full object-cover" />
  </div>
  <div className="rounded-2xl overflow-hidden">
    <img src="/thumb1.jpg" alt="" className="w-full h-full object-cover" />
  </div>
  <div className="rounded-2xl overflow-hidden">
    <img src="/thumb2.jpg" alt="" className="w-full h-full object-cover" />
  </div>
</div>
```

## Grid Layouts

```css
/* 4-column standard */
.bento-4 {
  @apply grid grid-cols-2 md:grid-cols-4 gap-4;
}

/* 6-column for complex layouts */
.bento-6 {
  @apply grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4;
}

/* Dashboard layout */
.bento-dashboard {
  @apply grid grid-cols-4 grid-rows-3 gap-4;
}

/* Mobile-first responsive */
@screen sm { /* 2 cols */ }
@screen md { /* 4 cols */ }
@screen lg { /* 6 cols */ }
```

## Animation Guidelines

- Hover: scale icons/images slightly (`group-hover:scale-110`)
- Reveal: fade-in + translate for CTA elements
- Duration: 200-300ms for smooth transitions
- Stagger: 50-100ms delays for grid item reveals
- Shadow: elevate on hover for clickable cards

## Color System

```css
/* Cell backgrounds */
--cell-default: var(--zinc-50);
--cell-dark: var(--zinc-900);

/* Featured cells */
--cell-primary: linear-gradient(to-br, var(--primary), var(--primary-dark));
--cell-accent: linear-gradient(to-br, var(--emerald-500), var(--emerald-600));

/* Borders */
--cell-border: var(--zinc-200);
--cell-border-dark: var(--zinc-800);
--cell-border-hover: var(--zinc-300);
```

## Do's

- Use varying cell sizes for visual hierarchy
- Make featured/important items larger (2x2 or wider)
- Keep consistent gap spacing throughout
- Use generous border radius (16-24px)
- Add subtle hover states for interactive cells
- Maintain responsive grid breakpoints

## Don'ts

- Use too many different cell sizes (stick to 1x1, 2x1, 1x2, 2x2)
- Overcrowd cells with content
- Mix bento with other layout paradigms
- Use sharp corners (breaks the bento aesthetic)
- Forget mobile responsiveness
- Make all cells the same size (defeats hierarchy purpose)
