# Project Setup Questionnaire

Fill in your choices below, then run `npm run agent:setup` in the `.agent/` directory.

---

## 1. Project Name
<!-- Replace with your project name (lowercase, numbers, hyphens allowed) -->
project_name: restaurant

## 2. Project Type
<!-- Choose: dynamic | static -->
<!-- dynamic = Full-stack app with API client, auth, session management -->
<!-- static = Pure frontend, no backend API integration -->
project_type: static

## 3. Features (only applies to dynamic projects)
<!-- Set to true or false -->
use_auth: false
use_api_client: false

## 4. Form Validation
<!-- Set to true or false -->
<!-- Includes Zod schemas and React Hook Form integration -->
use_form_validation: true

## 5. Deployment Target
<!-- Choose: docker | vercel | netlify | all -->
deployment: vercel

## 6. Custom Fonts
<!-- Set to true or false -->
<!-- true = Keep fonts.css and /public/fonts/ structure for self-hosted fonts -->
<!-- false = Remove font infrastructure, use system fonts only -->
use_custom_fonts: false

## 7. Lazy Loading Images
<!-- Set to true or false -->
<!-- true = Include Image component with loading="lazy" and fallback support -->
<!-- false = Remove Image component, use standard img tags -->
use_lazy_images: true

## 8. Mock Data Support
<!-- Set to true or false -->
<!-- true = Include src/data/ folder with JSON mocking via VITE_USE_MOCK_DATA -->
<!-- false = Remove mock data infrastructure -->
use_mock_data: true

## 9. Development Server Port
<!-- Port number for Vite dev server (1024-65535, default: 5173) -->
<!-- Common alternatives: 3000, 8080, 4200 -->
dev_port: 5176

## 10. Design Pages/Features
<!-- List the pages or features you have wireframes/designs for -->
<!-- Claude will create folders in docs/designs/ for each one -->
<!-- Format: comma-separated, lowercase with hyphens (e.g., overview, user-profile, dashboard) -->
<!-- Leave empty or "none" if no designs yet -->
design_pages: none

## 11. Optional Libraries
<!-- Select which optional UI libraries to include -->
<!-- Format: library_category: preferred_library | none -->
<!-- Claude will install and configure the selected libraries -->

### Data Tables
<!-- Options: tanstack-table | ag-grid | none -->
<!-- tanstack-table = Headless, flexible, TypeScript-first (recommended) -->
<!-- ag-grid = Full-featured enterprise grid (larger bundle) -->
data_tables: none

### Charts & Visualization
<!-- Options: recharts | chart-js | nivo | none -->
<!-- recharts = Composable, React-native, good defaults (recommended) -->
<!-- chart-js = Canvas-based, lightweight, extensive plugins -->
<!-- nivo = D3-based, beautiful defaults, SSR support -->
charts: none

### Date Handling
<!-- Options: date-fns | dayjs | none -->
<!-- date-fns = Modular, tree-shakeable, immutable (recommended) -->
<!-- dayjs = Tiny (2KB), Moment.js compatible API -->
date_handling: none

### Animation
<!-- Options: framer-motion | none -->
<!-- framer-motion = Production-ready, declarative animations -->
animations: none

### Rich Text Editor
<!-- Options: tiptap | lexical | none -->
<!-- tiptap = ProseMirror-based, extensible, collaborative -->
<!-- lexical = Meta's editor framework, lightweight -->
rich_text_editor: none

## 12. Design Style Preferences
<!-- Define your preferred design aesthetic for the frontend-design skill -->
<!-- Claude will adapt component styling to match your chosen style -->
<!-- A STYLE-GUIDE.md will be generated in docs/designs/ during setup -->

### Visual Style
<!-- Options: minimal | modern | corporate | playful | brutalist | glassmorphism | apple | linear | material-you | fluent | bento -->
<!-- minimal = Clean, lots of whitespace, subtle shadows, neutral colors -->
<!-- modern = Bold typography, vibrant accents, smooth animations -->
<!-- corporate = Professional, structured, conservative colors, formal -->
<!-- playful = Rounded corners, bright colors, fun micro-interactions -->
<!-- brutalist = Raw, bold borders, high contrast, unconventional -->
<!-- glassmorphism = Frosted glass effects, blur, transparency (iOS 16+ style) -->
<!-- apple = Precision, SF Pro typography, spring animations, subtle depth -->
<!-- linear = Extreme minimalism, high contrast B/W, single accent, sparse layouts -->
<!-- material-you = Dynamic colors, tonal surfaces, rounded shapes, M3 spec -->
<!-- fluent = Acrylic blur, reveal highlights, Windows 11 aesthetic -->
<!-- bento = Modular grid layouts, varying cell sizes, visual hierarchy -->
design_style: glassmorphism

### Border Radius
<!-- Options: none | subtle | rounded | pill -->
<!-- none = Sharp corners (0px) -->
<!-- subtle = Slightly rounded (4px) -->
<!-- rounded = Moderately rounded (8-12px) -->
<!-- pill = Fully rounded (9999px for buttons) -->
border_radius: rounded

### Shadow Style
<!-- Options: none | subtle | elevated | dramatic -->
<!-- none = No shadows -->
<!-- subtle = Very light, barely visible shadows -->
<!-- elevated = Medium shadows for depth -->
<!-- dramatic = Strong shadows, high elevation feel -->
shadow_style: subtle

### Animation Level
<!-- Options: none | minimal | smooth | expressive -->
<!-- none = No animations -->
<!-- minimal = Only essential transitions (150ms) -->
<!-- smooth = Standard animations (200-300ms) -->
<!-- expressive = Rich animations with spring physics -->
animation_level: smooth

### Color Palette Preference
<!-- Options: neutral | warm | cool | vibrant | monochrome -->
<!-- neutral = Balanced grays, standard blue primary -->
<!-- warm = Warm undertones, orange/red accents -->
<!-- cool = Cool undertones, blue/purple accents -->
<!-- vibrant = High saturation, bold colors -->
<!-- monochrome = Single color family with tints/shades -->
color_palette: warm

### Density
<!-- Options: compact | comfortable | spacious -->
<!-- compact = Tight spacing, more content per screen -->
<!-- comfortable = Balanced spacing (default) -->
<!-- spacious = Generous whitespace, breathing room -->
density: comfortable

---

## What Happens Next

When you run `npm run agent:setup`, the setup runner will:

1. **Parse your choices** from this file
2. **Remove unused modules** based on your selections:
   - Static projects: Remove API client, auth, session modules
   - `use_auth: false`: Remove auth and session modules
   - `use_api_client: false`: Remove API client module
   - `use_form_validation: false`: Remove validation schemas
   - `use_custom_fonts: false`: Remove fonts.css and /public/fonts/
   - `use_lazy_images: false`: Remove Image component
   - `use_mock_data: false`: Remove src/data/ folder
3. **Remove unused deployment files**:
   - Keep only the deployment config for your target
4. **Create design folders** in `docs/designs/` for each page in `design_pages`:
   - Creates `source/[page-name]/` for all design source files
   - Creates `specs/[page-name]-spec.md` from template
5. **Install optional libraries** based on your selections:
   - Installs selected packages (tanstack-table, recharts, date-fns, etc.)
   - Creates mock data in `src/data/mocks/` for each library type:
     - `charts: recharts|chart-js|nivo` → `mocks/charts/` (line, bar, pie, area)
     - `data_tables: tanstack-table|ag-grid` → `mocks/tables/` (users, products)
     - `rich_text_editor: tiptap|lexical` → `mocks/editors/` (blog-post)
     - `date_handling: date-fns|dayjs` → `mocks/dates/` (events)
   - Creates example components/utilities where applicable
6. **Generate design style guide** from your preferences:
   - Creates `docs/designs/STYLE-GUIDE.md` with token mappings
   - Copies style template from `.agent/templates/design-styles/[style].md`
   - Referenced by `/implement-section`, `/analyze-design`, and frontend-design skill
7. **Recommend UI/UX quality plugins** for development assistance:
   - `accessibility-compliance`: WCAG 2.1 compliance checking (`/a11y-audit`)
   - `frontend-mobile-development`: Mobile-first patterns (`/mobile-audit`)
   - `frontend-mobile-security`: Frontend security validation (`/security-audit`)
   - See generated `docs/INTEGRATIONS-GUIDE.md` for installation commands
8. **Update project name** in package.json, index.html, README.md
9. **Clean up** this file and the setup command
10. **Install dependencies** via npm install

---

## Quick Reference

| Choice | Options | Default |
|--------|---------|---------|
| project_name | lowercase, hyphens | my-app |
| project_type | dynamic, static | dynamic |
| use_auth | true, false | true |
| use_api_client | true, false | true |
| use_form_validation | true, false | true |
| deployment | docker, vercel, netlify, all | all |
| use_custom_fonts | true, false | false |
| use_lazy_images | true, false | true |
| use_mock_data | true, false | false |
| dev_port | 1024-65535 | 5173 |
| design_pages | comma-separated names | none |
| data_tables | tanstack-table, ag-grid, none | none |
| charts | recharts, chart-js, nivo, none | none |
| date_handling | date-fns, dayjs, none | none |
| animations | framer-motion, none | none |
| rich_text_editor | tiptap, lexical, none | none |
| design_style | minimal, modern, corporate, playful, brutalist, glassmorphism, apple, linear, material-you, fluent, bento | modern |
| border_radius | none, subtle, rounded, pill | rounded |
| shadow_style | none, subtle, elevated, dramatic | subtle |
| animation_level | none, minimal, smooth, expressive | smooth |
| color_palette | neutral, warm, cool, vibrant, monochrome | neutral |
| density | compact, comfortable, spacious | comfortable |
