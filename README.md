# Restaurant

A static website built with React + Vite featuring glassmorphism design style.

## Prerequisites

| Requirement | Version | Check |
|-------------|---------|-------|
| Node.js | 18+ | `node --version` |
| npm | 9+ | `npm --version` |

## Quick Start

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env.local

# Start development
npm run dev
```

## Environment Variables

```bash
VITE_API_URL=http://localhost:3000    # Backend API URL
VITE_USE_MOCK_DATA=true               # Use local JSON mocks
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run type-check` | TypeScript check |

## Project Structure

```
src/
├── core/           # API client, auth, security, errors
├── components/ui/  # shadcn/ui components
├── features/       # Feature modules
├── data/mocks/     # Mock data JSON files
└── styles/tokens/  # Design tokens
```

## Configuration (SETUP.md)

| Section | Key Options |
|---------|-------------|
| **Project** | `project_name`, `project_type` (dynamic/static) |
| **Features** | `use_auth`, `use_api_client`, `use_form_validation` |
| **Libraries** | `data_tables`, `charts`, `date_handling`, `animations` |
| **Design** | `design_style`, `border_radius`, `shadow_style` |

## Security

Implements OWASP Top 10 patterns:

| Pattern | Location |
|---------|----------|
| URL Whitelist | `src/core/security/urlWhitelist.ts` |
| Timing-Safe Compare | `src/core/security/constantTimeCompare.ts` |
| Error Sanitization | `src/core/api/errors.ts` |
| Protected Routes | `src/core/auth/ProtectedRoute.tsx` |

## Deployment

```bash
# Docker
docker build -t my-app .
docker run -p 3000:3000 -e VITE_API_URL=https://api.example.com my-app

# Vercel
npm i -g vercel && vercel
```

## Documentation

| Document | When to Use |
|----------|-------------|
| [`.agent/README.md`](.agent/README.md) | Using Claude Agent SDK (`npm run agent`), session management, security hooks |
| [`docs/designs/README.md`](docs/designs/README.md) | Design-to-code workflow, `/implement-section`, `/analyze-design` commands |
| [`docs/SECURITY.md`](docs/SECURITY.md) | Security implementation details |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Feature-based architecture, mock data system |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | Deployment guides |

## Troubleshooting

```bash
# Port in use
lsof -ti:5173 | xargs kill -9

# Node version
nvm use 18 && npm install

# TypeScript errors
rm -rf node_modules package-lock.json && npm install
```