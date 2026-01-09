---
name: screenshot-to-code
description: Analyzes design screenshots and generates production React components using the project's design system, shadcn/ui, and accessibility standards. Use when implementing pages from mockups or converting designs to code.
---

# Screenshot to Code

Converts design screenshots into production-ready React components following the project's design system.

## About This Skill

This is a **reference skill** that provides comprehensive context for design-to-code conversion.
It is NOT directly invokable as a slash command.

### How to Use

**Use commands directly:**
```bash
/analyze-design docs/designs/screenshots/pricing/
/implement-section docs/designs/screenshots/pricing/hero.png --feature pricing
```

**Or use natural language** (Claude uses this skill automatically):
```
"Build the pricing page from screenshots in docs/designs/screenshots/pricing/"
"Convert the hero section design to a React component"
```

## When This Skill Applies

- Implementing new pages from Figma/Sketch exports
- Converting wireframes to functional components
- Building features from design mockups
- Creating responsive layouts from design specs

## Process

### Step 1: Read Design Assets

1. Read all PNG/JPG files in the specified path
2. Read `_manifest.json` if it exists for additional context
3. Sort by filename to process in logical order (hero first, etc.)

### Step 2: Analyze Visual Hierarchy

For each screenshot, identify:

**Layout Structure:**
- Overall layout type (stack, grid, split)
- Section boundaries and nesting
- Responsive behavior hints (card stacking, column changes)

**Typography:**
- Heading levels (h1, h2, h3)
- Body text sizes
- Label and caption text

**Spacing:**
- Section padding
- Component gaps
- Internal padding

**Colors:**
- Background colors
- Text colors
- Accent/action colors
- Border colors

**Interactive Elements:**
- Buttons and their variants
- Form inputs
- Links
- Cards/clickable areas

### Step 3: Map to Design Tokens

Reference the project's design tokens:

| File | Contains |
|------|----------|
| `src/styles/tokens/typography.css` | Font sizes, weights, line heights |
| `src/styles/tokens/spacing.css` | Spacing scale, section padding |
| `src/styles/tokens/borders.css` | Radius, shadows, borders |
| `src/styles/tokens/layout.css` | Breakpoints, containers, z-index |
| `DESIGN-SYSTEM.md` | Token documentation |

Create a mapping table:

```
| Observed | Token | Tailwind |
|----------|-------|----------|
| ~40px bold heading | --text-display-lg | text-display-lg |
| ~16px body | --text-body | text-body |
| ~24px section gap | --space-6 | gap-6 |
| ~48px section padding | --section-padding-md | py-12 |
```

### Step 4: Identify shadcn Components

Use the shadcn MCP to find matching components:

```
# Search for components
mcp__shadcn__search_items_in_registries(registries: ["@shadcn"], query: "button")

# View component details
mcp__shadcn__view_items_in_registries(items: ["@shadcn/button"])

# Get usage examples
mcp__shadcn__get_item_examples_from_registries(registries: ["@shadcn"], query: "button-demo")
```

Common mappings:

| Design Element | shadcn Component |
|---------------|------------------|
| Primary button | `button` (default variant) |
| Secondary button | `button` (outline variant) |
| Text input | `input` |
| Dropdown | `select` |
| Toggle | `switch` |
| Expandable section | `accordion` |
| Card layout | `card` |
| Modal | `dialog` |
| Toast notification | `sonner` |
| Tabs | `tabs` |
| Data table | `table` |

### Step 5: Generate Code

Create the feature structure:

```
src/features/[feature-name]/
├── components/
│   ├── [SectionName].tsx      # Each major section
│   └── index.ts               # Barrel export
├── pages/
│   └── [FeatureName]Page.tsx  # Page composition
├── types/
│   └── [feature-name].types.ts
└── index.ts                   # Feature barrel
```

#### Component Template

```tsx
import { cn } from "@/lib/utils";

interface [SectionName]Props {
  className?: string;
}

export function [SectionName]({ className }: [SectionName]Props) {
  return (
    <section className={cn(
      "py-section-md",  // Use section padding tokens
      className
    )}>
      <div className="container">
        {/* Content using design tokens */}
        <h2 className="text-h2 text-foreground">
          Section Title
        </h2>
        <p className="text-body text-muted-foreground mt-4">
          Description text
        </p>
      </div>
    </section>
  );
}
```

### Step 6: Install Dependencies

Install any missing shadcn components:

```bash
npx shadcn@latest add button card accordion
```

### Step 7: Verify Standards

Check against project standards in `.claude/standards/frontend/`:

- [ ] `COMPONENTS.md` - Single responsibility, clear interfaces
- [ ] `RESPONSIVE.md` - Mobile-first, standard breakpoints
- [ ] `ACCESSIBILITY.md` - Semantic HTML, keyboard nav, contrast
- [ ] `CSS.md` - Use tokens, avoid hardcoded values

## Output

The skill produces:

1. **Token Mapping Table** - Shows design-to-token mappings
2. **Component List** - shadcn components used and custom components created
3. **Generated Files** - All created/modified files
4. **Installation Commands** - shadcn add commands for missing components
5. **Accessibility Checklist** - Items to verify

## Best Practices

### DO

- Use semantic HTML (`section`, `article`, `nav`, `main`)
- Apply design tokens via Tailwind classes
- Make components responsive (mobile-first)
- Add proper TypeScript types
- Include className prop for customization
- Use shadcn components when available

### DON'T

- Hardcode pixel values (use tokens)
- Hardcode colors (use semantic colors)
- Create overly complex components
- Skip accessibility attributes
- Ignore responsive variants in screenshots

## Token Quick Reference

### Typography

```
text-display-xl    # 48-60px hero headlines
text-display-lg    # 36-48px page titles
text-h1            # 32px section headers
text-h2            # 24px subsection headers
text-h3            # 20px card titles
text-body          # 16px body text
text-body-sm       # 14px secondary text
text-label-sm      # 12px labels/captions
```

### Spacing

```
space-1   # 4px
space-2   # 8px
space-4   # 16px
space-6   # 24px
space-8   # 32px
space-12  # 48px
space-16  # 64px

py-section-sm   # 32px section padding
py-section-md   # 48px section padding
py-section-lg   # 64px section padding
```

### Colors

```
bg-background       # Page background
bg-card             # Card background
bg-primary          # Primary action
bg-secondary        # Secondary elements
bg-muted            # Muted/subtle background

text-foreground     # Primary text
text-muted-foreground  # Secondary text
text-primary        # Link/accent text
```

## Related Commands

- `/analyze-design` - Quick analysis without code generation
- `/implement-section` - Implement a single section
- `/commit` - Commit generated code
