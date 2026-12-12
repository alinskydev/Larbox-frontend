---
name: unit-tests-rules
description: Mandatory standards for Vitest unit tests in tests/unit of larbox-frontend - mirrored paths, what must be tested, describe/it titles, global mocks from setup.ts, rendering of client, async server components, pages and hooks with renderServer, createUser and providers, page test checklist. Use when creating or editing any *.test.ts(x) file or after adding or changing a file in src/ that needs a test.
---

# Unit Tests Rules

Location: `tests/unit/` repeats `src/`: `src/lib/utils/query.ts` → `tests/unit/lib/utils/query.test.ts`, `src/app/(panel)/admin/company/subscription/page.tsx` → `tests/unit/app/(panel)/admin/company/subscription/page.test.tsx`; root files `tests/unit/proxy.test.ts`, `tests/unit/next.config.test.ts`. Helpers `@tests/unit/server` (`renderServer`), `@tests/unit/user` (`createUser`), global setup `tests/unit/setup.ts`, config `vitest.config.mts` (jsdom, `bail: 1`, `clearMocks`, `mockReset`, `restoreMocks`, `unstubEnvs`, coverage ≥ 90 %).
Canonical: `tests/unit/app/(panel)/admin/company/subscription/` (all page kinds), `tests/unit/components/inputs/TextInput.test.tsx`, `tests/unit/components/values/NumberValue.test.tsx`, `tests/unit/lib/utils/useHttpValue.test.ts`, `tests/unit/lib/utils/api.test.ts`.

## What is tested
- Every component (wrappers, particles and `_components` of pages included), page, layout, error and not-found page, util and hook. Invariant tests for `proxy.ts`, `config/*`, `next.config.ts`, `lang/*.json`. No tests for `models`, `types`, `next-env.d.ts` and test configs.
- Vitest covers all frontend behavior; the backend covers request variants (status codes, validation, permissions, filters, business logic). Don't test backend logic or data sets here.
- When a test fails, find out whether the code or the test is wrong; if it is the code, fix the code. Never fit a test to the current behavior.

## Rules
- `import { describe, expect, it, vi } from 'vitest';`. One `describe` per tested unit: the component or function name (`'TextInput'`, `'toApiQuery'`), pages `'<Area> <entity> <action> page'` (`'Admin subscription index page'`; an entity named like its area is not repeated: `'Company index page'`), layouts `'Panel layout'`. `it('<does what>')` in English, present tense, lowercase start (`'fills the form and saves the subscription'`). All titles are English.
- Fixtures are module constants above `describe` with only the fields the test needs.
- Queries: `getByLabelText('<field name>')` (labels are field names, there are no field translations), `getByRole('button', { name: 'Сохранить' })` and `getByText` with the Russian source text (the translator returns the text with placeholders replaced: `'Продажа №1'`, never `'Продажа №:id'`), `getByTitle('Изменить')` for icon buttons. `userEvent` for actions, `findBy*` / `waitFor` for async results. `const user = userEvent.setup();` before the render and `await user.click(...)`; a table row is checked by its cells (`within(row).getAllByRole('cell')`), not by the glued text of the row; an attribute of an element with `toHaveAttribute` (`expect.stringContaining` for a part), `getAttribute` only to collect the values of several elements.
- Global mocks of `setup.ts`, don't mock them again: `next/headers` (in-memory cookies: `(await cookies()).set('token', '1|token')`; `headers()` returns empty `Headers`), `next/navigation` (`redirect` and `notFound` throw `NEXT_REDIRECT` and `NEXT_NOT_FOUND` like the real ones, so the code after them does not run: `await expect(renderServer(...)).rejects.toThrow('NEXT_REDIRECT')` or `expect(() => render(...)).toThrow(...)`, then `expect(redirect).toHaveBeenCalledWith(...)`; `useRouter()` returns one shared router with `replace` and `refresh`; `usePathname` returns `/`), `@/lib/utils/api` (`get`, `request`), `@/lib/utils/actions` (all actions), `@/lib/utils/locale` (locale `en`, no translations, the translator is `replacePlaceholders`: the Russian text with placeholders replaced). Tests of these modules call `vi.unmock('<module>')`. Also stubbed: `scrollIntoView`, `URL.createObjectURL`, `URL.revokeObjectURL`.
- Results of mocks: `vi.mocked(get).mockResolvedValue(...)`, `vi.mocked(sendRequest).mockResolvedValue({ ok: true, status: 201, data: {} })`; spies `vi.spyOn(window, 'confirm')`, `vi.spyOn(globalThis, 'fetch')`; env `vi.stubEnv(...)`.
- Rendering:
  - a sync component: `render(<X />)`. Providers only when needed, their defaults otherwise: `FormScope record={...} errors={...}` for inputs, `LocaleProvider locale="ru" translations={{}} enums={...}` for enums and translations, `UserProvider user={createUser(['admin.company.subscription.create'])}` for permissions (dotted route names), `ToastProvider` for toasts.
  - an async Server Component alone: `render(await NumberValue({ value: 0 }))`.
  - pages, layouts and trees with async components: `await renderServer(<Page params={Promise.resolve({ id: '1' })} searchParams={Promise.resolve({})} />)`. It awaits async components of the element tree, but not those rendered inside a sync component (`<Entity>Inputs` with `FormSection`): mock them with `vi.mock('@/components/form/FormSection', () => ({ default: ({ children }: { children: ReactNode }) => children }));`.
  - a hook: `renderHook(() => useX(...), { wrapper: ToastProvider })` and `act(...)`.
- Files in sent data: in jsdom `userEvent.upload` files never reach `new FormData(form)`, spy on `FormData.prototype.values`.
- Formats under locale `en`: numbers `1,000`, dates `09.12.2026 10:00:00`.

## Page checklist
- List: `get` called with the url and params (with `with[]`), rows text, filters filled from `searchParams`, pagination link, the create button and row actions with and without permissions.
- Show: `get` with the url, heading, values, header buttons by permissions.
- Create / update: fields filled from the record, submit → `sendRequest` called with `(method, url, expect.any(FormData), expect.any(String))` and `useRouter().replace` with the redirect URL; without the permission `await expect(renderServer(...)).rejects.toThrow('NEXT_REDIRECT')` and `expect(redirect).toHaveBeenCalledWith('/common/forbidden')`.

## Running
- Never run tests yourself. Check `tsc` and Prettier (`code-style-rules`), then tell the user what to run: `npx vitest run <path>`, `npm test`, `npm run coverage`.
