# CLAUDE.md

Guidance for AI coding agents working in this repository.

## Project overview

**Larbox 2 Frontend**: Next.js 16 (App Router, SSR), React 19, Tailwind 4 client for the Larbox 2 API. The backend is the Laravel app in `../larbox-2.loc`, its conventions are in its `AGENTS.md` and `.claude/skills`. `README.md` describes the architecture, the backend → frontend mapping and the catalog of inputs, values and page parts.

Code is in `src/` (alias `@/`): pages in `app/`, shared components in `components/`, `config`, `models`, `types`, `utils` in `lib/`, translations in `lang/`. Tests are in `tests/unit` (Vitest) and `tests/e2e` (Playwright), alias `@tests/`.

## Mandatory skills

`.claude/skills/<name>/SKILL.md` define the standards. Read the relevant ones before creating or editing a file:

- `code-style-rules`: every code file, and the checks after a change
- `pages-rules`: `src/app` pages, layouts, `_components`, menu, a new entity or section
- `components-rules`: `src/components` (inputs, values, resource, form, elements, access, providers, layout)
- `lib-rules`: `src/lib` (models, types, config, utils, server actions, hooks), `proxy.ts`, `next.config.ts`, `.env`
- `lang-rules`: any user-visible text
- `unit-tests-rules`: `tests/unit`, a test for every new or changed file
- `e2e-tests-rules`: `tests/e2e`, `playwright.config.ts`

## Commands

```bash
npm run dev          # dev server on http://localhost:3000
npm run build        # production build
npm run typecheck    # route types (next typegen) and type check
npm test             # Vitest once
npm run coverage     # Vitest with coverage, fails below 90 %
npm run format       # Prettier over the project
npm run format:check # Prettier check without changes
npm run e2e          # Playwright against the real backend
```

## Rules

- Main principle: simplicity and readability, the code must be clear at first glance to a backend developer. Minimum entities, no new packages.
- Change only what was asked, minimal diff. A refactoring keeps behavior and is checked with types, build and old against new code.
- Never run tests yourself (Vitest or Playwright): check `tsc` and Prettier, then tell the user what to run.
- The backend is read only: never run its commands (`artisan`), never touch its database or cache.
- If you have questions, ask.
