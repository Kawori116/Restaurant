# Implement Section

Implement a single section from a design screenshot.

## Usage

```bash
/implement-section [screenshot-path] --feature [feature-name]
```

## Examples

```bash
/implement-section docs/designs/screenshots/landing/hero-section.png --feature landing
/implement-section docs/designs/screenshots/pricing/pricing-cards.png --feature pricing
```

## Arguments

| Argument | Required | Description |
|----------|----------|-------------|
| `screenshot-path` | Yes | Path to screenshot file |
| `--feature` | Yes | Target feature folder name |

---

## Instructions

### 1. Load Style Context
- Read `docs/designs/STYLE-GUIDE.md` or `SETUP.md` Section 12
- Apply: border radius, shadows, animations, colors, density

### 2. Read Screenshot
- View the image file
- Check for responsive variant (`*-mobile.png`)
- Read `_manifest.json` if present

### 3. Create Feature Structure (if needed)
```
src/features/[feature]/
├── components/
│   └── index.ts
├── pages/
├── types/
└── index.ts
```

### 4. Component Naming
| Screenshot | Component |
|------------|-----------|
| `hero-section.png` | `HeroSection.tsx` |
| `pricing-cards.png` | `PricingCards.tsx` |

### 5. Generate Component
- Map to design tokens (`text-display-lg`, `py-section-md`, etc.)
- Use shadcn components where applicable
- Mobile-first with `md:` and `lg:` breakpoints
- Include `className` prop for customization

### 6. Update Exports
```ts
// components/index.ts
export { ComponentName } from "./ComponentName";

// feature/index.ts
export * from "./components";
```

### 7. Auto-Update App.tsx (No Confirmation Needed)

**For homepage sections** (feature = `landing` or `home`):
- Import section component
- Add to HomePage function

**For other features**:
- Import page component
- Add Route: `<Route path="/[feature]" element={<PageName />} />`

### 8. Auto-Create Route Stubs

Scan for `<Link to="/...">` or `navigate("/...")` in generated component.

For each route without an existing page:
1. Create stub page in `src/features/[feature]/pages/`
2. Add route to App.tsx

Stub template:
```tsx
export function PageNamePage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-display-lg mb-4">Page Name</h1>
        <p className="text-muted-foreground">Stub page. Replace with content.</p>
        <code className="text-sm">/route-path</code>
      </div>
    </div>
  );
}
```

---

## Mock Data (If Applicable)

For charts, tables, calendars, editors:
1. Reference schema at `.agent/templates/mocks/[type]/_schema.json`
2. Create `src/data/mocks/[feature]-[type].json`
3. Use `getMockData()` in component

---

## Output Format

```markdown
## Created: [ComponentName]

**File:** `src/features/[feature]/components/[ComponentName].tsx`

### Token Mapping
| Element | Token | Tailwind |
|---------|-------|----------|

### shadcn Components
- button (installed)
- card (installed)

### Responsive
- Mobile: [layout]
- md: [layout]
- lg: [layout]

### App.tsx Updated
- Route: `/[feature]` → `PageName`

### Route Stubs Created
| Route | Page | Status |
|-------|------|--------|

### Next Steps
1. `npm run dev` - Test
2. `/implement-section [next]` - Continue
3. `/commit` - When done
```
