# Hitsim Studio

Premium, mobile-first digital wedding invitations and wedding websites, made for Indian weddings.

Project status, decisions and phase notes: [PROJECT.md](PROJECT.md). Product: [PRD.md](PRD.md).
Architecture: [ARCHITECTURE.md](ARCHITECTURE.md). Data model: [DATABASE.md](DATABASE.md).
Plan: [ROADMAP.md](ROADMAP.md).

## Requirements

- Node.js 22.12 or newer (`node -v`)
- npm 10

## Setup

```powershell
npm install
Copy-Item .env.example .env.local
npx playwright install chromium
```

## Commands

| Command             | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Dev server at http://localhost:3000                      |
| `npm run build`     | Production build                                         |
| `npm start`         | Serve the production build                               |
| `npm run check`     | Prettier check, ESLint, typecheck, unit tests            |
| `npm run lint`      | ESLint                                                   |
| `npm run typecheck` | Generate Next route types, then `tsc --noEmit`           |
| `npm test`          | Vitest unit and integration tests                        |
| `npm run test:e2e`  | Build, start on :3100, run Playwright on phone + desktop |
| `npm run format`    | Prettier write (with Tailwind class sorting)             |

## Layout

```
src/app/(marketing)/   marketing pages (home, explore, pricing, ...)
src/components/ui/     shadcn primitives (Base UI)
src/components/marketing/
src/content/site.ts    marketing copy, packages, template families
src/lib/               env, money, utils
tests/unit/  tests/e2e/
```

Brand tokens live in `src/app/globals.css` (Tailwind 4 `@theme`). See decision D-15 in PROJECT.md for which colours are safe for text.

## Deployment

Vercel. Not yet connected (see PROJECT.md, Phase 1 notes).
