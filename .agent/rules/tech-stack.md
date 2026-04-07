# Tech Stack Reference

> **Source**: Section 5 of ProjectFE_INIT.md

## Stack is IMMUTABLE

This stack is the **FINAL REFERENCE**. No alternatives, no substitutions.

## Core Stack

| Category | Technology |
|----------|------------|
| Build | Vite + SWC |
| Framework | React 19 + TypeScript |
| Styling | Tailwind CSS + shadcn/ui + cva + clsx/tailwind-merge |
| Icons | Lucide React (NO EMOJI) |
| Fonts | Fontsource |
| Client State | Zustand |
| Server State | TanStack Query v5 |
| URL State | nuqs |
| Forms | React Hook Form + Zod + @hookform/resolvers |
| Router | TanStack Router |
| Animations | Framer Motion (complex) / AutoAnimate (simple) |
| Notifications | React Hot Toast |
| Loading | React 19 Suspense + Skeleton UI |
| Unit/Integration | Vitest + React Testing Library |
| E2E | Playwright |
| Lint/Format | Biome |
| Git Hooks | Husky + lint-staged |
| API Mocking | MSW (MANDATORY) |
| Fake Data | @faker-js/faker |
| Hosting | Vercel |

## When User Asks for Alternatives

- "Can we use Redux?" → "Our stack uses Zustand. This is immutable."
- "Should we use Axios?" → "We use fetch. axios ONLY for complex interceptors."
- "Can we try Cypress?" → "Our stack uses Playwright for E2E."
- "Use Prettier?" → "Our stack uses Biome for format + lint."
- "React Router?" → "Our stack uses TanStack Router."

## Adding New Libraries

Only allowed if:
1. No existing alternative in stack
2. Specific, justified use case
3. User approval obtained
4. Documented in design-decisions.md
