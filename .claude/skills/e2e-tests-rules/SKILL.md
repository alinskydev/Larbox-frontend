---
name: e2e-tests-rules
description: Mandatory standards for Playwright E2E tests in tests/e2e of larbox-frontend - real backend and dev server, the minimal agreed scope, saved sessions, seeded data, locators, titles, never running them or backend commands. Use when creating or editing tests/e2e files or playwright.config.ts, or when deciding whether a behavior needs an E2E test.
---

# E2E Tests Rules

Location: `tests/e2e/*.spec.ts`, sign-in `tests/e2e/auth.setup.ts`, sessions `tests/e2e/.auth/<role>.json` (git-ignored), config `playwright.config.ts` (`fullyParallel`, `maxFailures: 1`, project `setup` before `chromium`, `webServer` reuses the user's `npm run dev` on `http://localhost:3000`).
Canonical: `tests/e2e/company.spec.ts`.

## Scope (decided by the user)
- The tests run against the real backend `../larbox-2.loc` with its seeded data. Their job is the contract between the frontend and the backend.
- Only the minimum: the real sign-in of every role in `auth.setup.ts` (admin, director), guest → sign-in redirect in `auth.spec.ts`, one save smoke per user type in `company.spec.ts` (form → server action → backend → toast → redirect → row in the list).
- Never add E2E for what the backend tests (status codes, validation, permissions, filters) or Vitest covers (403/404 pages, error display, sign-in errors). A new E2E test only for a new user type or a contract nothing else can check.

## Rules
- A role uses its saved session: `test.describe('<Role>', () => { test.use({ storageState: 'tests/e2e/.auth/<role>.json' }); ... })`. `auth.setup.ts` signs in only when the session has expired: the backend `auth` limiter allows 5 logins per minute per IP and 10 per hour per username.
- Credentials only from `.env` (`E2E_*`, loaded by `process.loadEnvFile()`); a new role gets its variables in `.env.example` and an entry in `users` of `auth.setup.ts`.
- Data: only seeded records; created records have unique names (`` `Company E2E ${Date.now()}` ``); a test never depends on data of another test and never changes seeded records that other tests read. Failed sign-in checks use a unique unknown username, never a seeded user.
- Never assert backend data sets or backend message texts; the UI toast `Изменения сохранены` and the redirect URL are fine.
- Locators: `page.getByLabel('<Russian label>', { exact: true })` with the label of the field from the backend `lang/ru/fields.php` (`'Название'`, `'Логин директора'`); auth pages have no field translations, their labels are field names (`getByLabel('username')`), `getByRole('button', { name: 'Сохранить' })`, `getByRole('option', { name, exact: true })`, `getByTitle('Изменить')`, `getByRole('row', { name })`.
- Waiting only with web-first assertions (`await expect(page.getByRole('navigation')).toBeVisible()`, `await expect(page).toHaveURL(...)`), never `waitForLoadState('networkidle')` or `waitForTimeout`.
- `test('<Sentence in English>')` (`'Creating a company shows a toast and the company in the list'`), `setup('Sign in: <role>')`.
- Never run backend commands from the frontend or the tests (`larbox:migrate`, `cache:clear`): the user resets the backend DB and cache.
- Never run `npm run e2e` / `npx playwright test` yourself. Check `tsc` and Prettier, then tell the user: `npx playwright test tests/e2e/<file>` or `-g "<title>"`, the report is in `playwright-report/`.
