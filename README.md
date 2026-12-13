# Larbox 2 Frontend

**The admin panel for Larbox, already built. A new entity is one folder.**

[![Checks](https://github.com/alinskydev/Larbox-frontend/actions/workflows/checks.yml/badge.svg)](https://github.com/alinskydev/Larbox-frontend/actions/workflows/checks.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

Larbox 2 Frontend is the admin panel for the [Larbox](https://github.com/alinskydev/Larbox) API on Next.js 16 (App Router, SSR) and React 19. It covers the modules Company, User, System, History, Product, Stock, Trade and Audit in the areas `admin`, `company` and `common`. The pages repeat the API: an entity of the backend becomes one folder of pages here, built from the same blocks as all the others.

## Why Larbox 2 Frontend

- **Built on the API, not next to it.** The page URL is the API URL, the filters are the parameters of `Search`, the inputs are the keys of the `FormRequest` rules, a permission is a route name. A backend developer finds any page without a map.
- **A new entity is one folder.** Copy `subscription`, change the URL, the columns and the inputs, and you have a list with filters and pagination and the create, show and update pages.
- **Pages from parts, not from configs.** There is no page generator: the header, filters, table, pagination and form are independent components. Any of them can be moved, removed or replaced with your own markup.
- **Safe by default.** The token lives in an httpOnly cookie, and after sign-in every request is sent by the Next.js server. Writes carry an idempotency key, a stale form gets 409 instead of overwriting newer data, buttons are blocked while their request runs, HTML of the API is shown only in an isolated frame.
- **Three runtime dependencies.** `next`, `react`, `react-dom`. Comboboxes, date inputs, the HTML editor, toasts and translations are part of the project: there is nothing else to update or audit.
- **AI-native.** Like the backend: each layer has its rules in [`.claude/skills`](.claude/skills) and the project map in [CLAUDE.md](CLAUDE.md). A coding agent writes a new page the same way as the existing ones.
- **Tested.** 560+ Vitest tests of pages, components and utils; CI fails below 90 % coverage. Playwright tests run against the real backend.

## What's inside

| Area | What you get |
|---|---|
| Access | Sign-in, password reset by code, sign-in as another user and back, permissions by route name, superadmin sections |
| Admin | Companies with their directors and Telegram chats, subscriptions with record limits, users, roles, languages, settings, notifications, the HTTP log of the Store integration |
| Catalog | Products with options and specifications, brands, a category tree with moving, Excel import |
| Warehouse and trade | Stocks and balances, purchases, price recalculation, sales with returns and transactions |
| Audit | The action log of records |
| Profile | The own profile, notifications, Excel exports delivered by a notification |
| Localization | `ru`, `en`, `uz`; field labels and enums come from the backend |
| Debug | `/debug` in development: the last 500 API requests with headers, parameters and responses |

**In numbers:** 91 pages, 24 inputs, 19 values, 560+ unit tests, 7 layer skills.

## A taste of the code

A list page with filters, a table and pagination is one function of independent parts:

```tsx
export default async function SubscriptionIndexPage({
    searchParams,
}: PageProps<'/admin/company/subscription'>): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/subscription';
    const params = await searchParams;
    const subscriptions = await get<Paginated<Subscription>>(url, params);

    return (
        <>
            <PageHeader title={__('Уровни подписки')} />

            <ResourceFilters params={params}>
                <TextInput name="filter.name" />
                <Button type="submit">{__('Найти')}</Button>
            </ResourceFilters>

            <ResourceTable
                records={subscriptions.data}
                columns={{
                    id: (subscription) => <TextValue value={subscription.id} />,
                    name: (subscription) => <TextValue value={subscription.name} />,
                    created_at: (subscription) => <DateTimeValue value={subscription.created_at} />,
                }}
                actions={(subscription) => <ResourceUpdateButton url={url} record={subscription} />}
            />

            <ResourcePagination params={params} meta={subscriptions.meta} />
        </>
    );
}
```

Inputs are named like the rules of the `FormRequest`, the labels come from the backend by these names:

```tsx
<FormSection title="Директор">
    <TextInput name="director.username" inputMode="email" />
    <PhoneInput name="director.phone" />
    <PasswordInput name="director.password" />
</FormSection>

<FormSection title="Чаты Telegram">
    <RowsInput name="credential.telegram_chats">
        <TextInput name="name" />
        <TextInput name="chat_id" type="number" />
    </RowsInput>
</FormSection>
```

## Stack

| | |
|---|---|
| Runtime | Node `>=20.12`; `next`, `react`, `react-dom` only |
| Framework | Next.js 16: App Router, Server Components, Server Actions |
| Language | TypeScript, `strict`, `noUncheckedIndexedAccess`, `isolatedDeclarations` |
| Styles | Tailwind CSS 4, the Onest font served by Next.js |
| Tests | Vitest with Testing Library in jsdom, Playwright |
| Backend | [Larbox](https://github.com/alinskydev/Larbox) |

## Quick start

1. Start the [Larbox](https://github.com/alinskydev/Larbox) backend and add `http://localhost:3000` to its `CORS_ALLOWED_ORIGINS`: the sign-in pages call the API from the browser.
2. Clone the repository and run `npm install`.
3. Create `.env` from [.env.example](.env.example) and set `MAIN_API_URL` to the backend URL.
4. Run `npm run dev` and open `http://localhost:3000`.
5. Sign in with a seeded user of the backend, e.g. `admin@local.host` / `User_1234`.

Production: `npm run build`, then `npm run start`.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server on `http://localhost:3000`, listens only on `localhost` |
| `npm run build`, `npm run start` | Production build and server |
| `npm run typecheck` | Route types (`next typegen`) and `tsc` |
| `npm test` | Vitest once, `npx vitest` watches the changes |
| `npm run coverage` | Vitest with coverage, fails below 90 % |
| `npm run format`, `npm run format:check` | Prettier over the project, or only a check |
| `npm run e2e` | Playwright against the real backend |

- CI (`.github/workflows/checks.yml`) runs `typecheck`, `format:check`, `coverage` and `build` on a push to `main` and on pull requests. E2E run only locally, they need the backend.
- Formatting is Prettier from `devDependencies` with `.prettierrc`.

## Architecture

| Folder | Contents |
|---|---|
| `src/app/(panel)/<area>/<module>/<entity>/` | Pages of signed-in users, the URL is the API URL |
| `src/app/common/auth/` | Guest pages: sign-in and password reset |
| `src/components/` | Inputs, values, page parts, access, layout, providers |
| `src/lib/` | `models` (the records of the API), `types`, `config` (app, menu), `utils` (API, server actions, locale, hooks) |
| `src/lang/` | `en.json`, `uz.json`; Russian is the source language |
| `src/assets/` | Styles and the icon |
| `tests/unit/`, `tests/e2e/` | Vitest and Playwright |

The alias `@/` points to `src/`, `@tests/` to `tests/`.

## Backend → frontend

| Backend | Frontend |
| --- | --- |
| `http/Admin`, `http/Company`, `http/Common` | `src/app/(panel)/admin`, `src/app/(panel)/company`, `src/app/(panel)/common`: area, module, entity, the URL is the same as in the API. `(panel)` is not a part of the URL, it is the common layout of signed in users. Guest pages (`common/auth`) are in `src/app/common` |
| `SubscriptionController`, `SubscriptionSearch` | `src/app/(panel)/admin/company/subscription/page.tsx`: the relations are `with[]` of `get()`, the filters are inputs of `ResourceFilters` |
| `SubscriptionRequest` | `src/app/(panel)/admin/company/subscription/_components/SubscriptionInputs.tsx`: field names are the keys of `rules()` |
| `ResourceController` | The pages of an entity, see below. Their common parts are in `src/components/resource/` |
| `modules/Company/Models` | `src/lib/models/company.ts`: one file per module, fields and relations that the API returns |
| `RoleMiddleware` | `<Can permission="admin/company/company/create">`, in client components `can()` of `useUser()`. The URL is turned into the route name |
| `__('...')`, `src/lang/*.json` | The same. Text props are translated inside the components, texts between tags by the page |
| `lang/*/fields.php` | `<FieldLabel name="name" />`, in client components `__('name')`. Labels of form fields, columns and filters are taken by the field name |

The pages of an entity:

```
subscription/
    page.tsx                             the list
    create/page.tsx                      the form of a new record
    [id]/show/page.tsx                   the record without a form
    [id]/update/page.tsx                 the form of the record
    _components/SubscriptionInputs.tsx   inputs of both forms
```

Everything in `src/app` that is not a page or a layout is in `_components` next to the pages that use it, Next.js does not make URLs of such folders.

## Add an entity

1. Copy the `subscription` folder.
2. Describe the model in the file of its module in `src/lib/models/`.
3. Change `url`, columns and inputs.
4. Add the section to `menu` in `src/lib/config/menu.ts`, a superadmin-only section (`UserSuperadminMiddleware`, not a permission of a role) to `superadminMenu`.

## Pages

A page requests its data with `get()` and builds itself from independent parts. No component knows what the whole page looks like, so any part can be moved, removed or replaced with your own markup.

| Part | What it does |
| --- | --- |
| `PageHeader` | Title and `backUrl`, the buttons are its children |
| `ResourceFilters` | A form that puts its inputs into the URL. The names are the parameters of the API: `filter.name`, `show.0` |
| `ResourceDeletedFilter` | The choice of deleted records |
| `ResourceTable` | `columns` and `actions` are functions of the record |
| `ResourceShowButton`, `ResourceUpdateButton`, `ResourceDeleteButton`, `ResourceRestoreButton` | The usual icons of a row, hidden when they do not suit the record. `ResourceShowButton` adds `params` to its link and with `isPublic` needs no permission (`common/*`) |
| `ResourcePagination` | Total and pages |
| `ResourceField` | The label and the value of a field on the page of a record |
| `Form` | Sends its inputs with `action` and opens `redirectUrl`. `record` fills the inputs, give `key={record.updated_at}` with it: a changed record will fill them again |
| `FormSection` | A card with a title for inputs or for `ResourceField`, `className` adds classes to its grid |
| `SubmitButton` | Sends the form it is in, blocked while the request is being sent |
| `ResourceAction` | A button that sends a request without a form, `data` adds fields to it, give `title` if it has only an icon |
| `ResourceDownloadButton` | A button that downloads a file of the API (`params` such as `format: 'excel'`), a queued export shows the message of the backend |
| `Can`, `SuperadminOnly` | Show the children only with the permission or only to the superadmin, `Can` with `redirectUrl` opens it instead |
| `TextLink` | A link in text, such as «Забыли пароль?» |

`ResourceDeletedFilter` and the buttons of a row check the permission themselves, with `isSuperadminOnly` they are shown only to the superadmin. Wrap everything else in `Can`, `ResourceAction` too. `Can` around a whole page needs `redirectUrl`. `common/*` routes are open to every signed-in user and are not role permissions: never wrap them in `Can` and never add them to `menu`.

## Inputs

`src/components/inputs/`: one component per input type, the same ones are used in forms and in `ResourceFilters`. The label, value and error are found by `name`, `label` replaces the label, `hint` adds a text under the input, `className` adds classes to its wrapper. Simple inputs also take native attributes: `required`, `disabled`, `defaultValue`, `type="number"`.

`RecordInput` takes `urlField`, the field of `url` to search by and to show, `urlFallbackField`, the field to show when `urlField` is empty (`username` of a user without a name), and `relation` with `relationField`, the loaded relation and its field with the text of the current value. The list is loaded by pages while it is scrolled.

`LocalizedInput` repeats the inputs inside it for every language, `name` becomes `name.ru`, `name.en`, `name.uz`. They are placed one under another, `className` puts them in a row:

```tsx
<LocalizedInput className="sm:grid-cols-3">
    <TextInput name="name" required />
</LocalizedInput>
```

`TextEditorInput` edits HTML without images, audio and video: its frame and the frame of `HtmlValue` load no files, so opening a record reveals the viewer to no other server.

Rows of `RowsInput` that are records of the API need `<HiddenInput name="id" />` among the inputs.

`data-skip-empty` on an input: an empty value is not sent at all. `PasswordInput` has it, so an empty password keeps the old one; `SelectInput` and `RecordInput` take it as a prop (the optional filters of the notification form).

An input of your own is any markup inside `InputWrapper`, its name and value come from `useInput(name)`. `InputWrapper` and other parts that are not inputs themselves are in `src/components/inputs/particles/`.

| Type | Components |
| --- | --- |
| Text | `TextInput`, `TextareaInput`, `TextEditorInput`, `PhoneInput`, `PasswordInput`, `HiddenInput` |
| Number | `TextInput` with `type="number"` |
| Date, time | `DateInput`, `DateTimeInput`, `TimeInput` |
| Yes / no, not for filters | `CheckboxInput`, `SwitchInput` |
| Choice from `options` | `SelectInput`, `SearchSelectInput` (with search and `isMultiple`) |
| Choice from an enum of `common/system` | `EnumSelectInput` (`module`, `enumName`, `values` to offer only some of them) |
| Records of the API | `RecordInput`, always through `common/record/<table>`, so that a select needs no permission of the entity |
| Files | `FileInput`, `FilesInput`, `ImageInput`, `ImagesInput`: `previewName` takes the old files from another field, `previewPath` is the size of an image to show, `scaleDown_100.webp` by default, `isRemovable={false}` hides «Убрать» for a file the backend only replaces |
| Arrays | `TagsInput` for strings, `RowsInput` for objects |
| Permissions of a role | `RoutesInput` (`routes`: the tree of `available-routes`) |
| `localizedRules()` | `LocalizedInput` around any input |
| SEO meta tags (`SeoMetaFormRequestTrait`) | `SeoMetaInput`: reads `seo_meta_as_array`, sends `seo_meta` for every language |

`DateInput` and `DateTimeInput` show `DD.MM.YYYY` and `DD.MM.YYYY HH:mm`, but take and send `YYYY-MM-DD` and `YYYY-MM-DD HH:mm`. `DateValue` shows the same date, `DateTimeValue` adds seconds: `DD.MM.YYYY HH:mm:ss`. `PhoneInput` shows `+998 90 123 45 67` and sends `998901234567`.

A range in `ResourceFilters` is two inputs: `<DateInput name="filter.created_at.0" label="..." />` and `<DateInput name="filter.created_at.1" label="..." />`.

An empty array is not sent: `TagsInput`, `RecordInput isMultiple` and `SearchSelectInput isMultiple` send nothing without values, the backend takes `?? []`. Only `RoutesInput` adds a hidden empty `routes`, because `RoleRequest` requires it to be `present`.

All files of one form must fit into `maxFilesSizeMb` of `src/lib/config/app.ts`, a bigger form is not sent.

## Values

`src/components/values/`: one component per value type, all of them take `value`. They are used in tables and anywhere else on a page:

```tsx
<DateTimeValue value={company.created_at} />
```

A table column is a function of the record, an empty result is shown as a dash:

```tsx
columns={{
    id: (company) => <TextValue value={company.id} />,
    logo: (company) => <ImageValue value={company.logo} />,
    parent_id: (company) => <LinkValue value={company.parent?.name} href={`/admin/company/company/${company.parent_id}/show`} />,
}}
```

| Type | Components |
| --- | --- |
| Text | `TextValue`, `LongTextValue`, `LocalizedValue`, `HtmlValue` |
| Number, date | `NumberValue` (`decimals`: digits after the point, 0 by default), `DateValue`, `DateTimeValue` |
| Status | `BooleanValue`, `EnumValue` (the label of an enum of `common/system`, `colors` by value), `particles/BadgeValue` (a colored label, `color`) |
| Link | `LinkValue` (an email too: ``href={`mailto:${email}`}``), `FileValue`, `FilesValue` |
| Image | `ImageValue`, `ImagesValue`: `path` is the size to show, `scaleDown_100.webp` by default (the external storage gives `scaleDown_100.raw`), `hasZoom` opens the original on click |
| Array, object | `ListValue`, `RowsValue` (a table, `columns` as in `ResourceTable`), `JsonValue` |
| Changed right in the table | `HttpSelectValue`, `HttpSwitchValue`: the new value is sent as `PATCH {url}/{value}`, a switch sends `1` or `0` |

`HtmlValue` shows HTML in an isolated frame, scripts in it are not executed. Do not print HTML of the API in any other way.

## Field labels

They come from `lang/*/fields.php` of the backend through `common/system`, so pages contain only field names. The backend caches them for a day: after editing run `php artisan cache:clear`.

A field without a translation is shown by its name. `common/system` is closed for guests, so this is always the case on the auth pages.

## Profile and system data

`common/user/profile` and `common/system` are requested only by the layouts: when the site is opened, after login and when the language is changed. Components take them from `useUser()` and `useLocale()`, pages must not request them. The only exception is the profile page `(panel)/common/user/profile`: it needs the whole record, which `useUser()` does not give.

After changing the user's own profile call `router.refresh()`, it reloads the layouts too.

## Styles

Tailwind classes right in the components. Own styles are only the common look of inputs, focus and cursor in `src/assets/globals.css`, buttons are `src/components/elements/Button.tsx` (`color`: `primary`, `secondary`, `link`, `danger`, with `href` it is a link).

The accent color is Tailwind `teal`, the logo and the favicon are `src/assets/icon.svg`. The Onest font is downloaded from Google during the build and served by Next.js.

## Requests to the API

Most requests are sent by the Next.js server, so the browser does not show them. With `npm run dev` open `/debug`: the last 500 requests with their headers, parameters and responses, the list is updated when the tab gets focus. Requests of the auth pages are sent by the browser, see its Network tab.

`sendRequest()` sends `Idempotency-Key` for `IdempotencyMiddleware`. The key is made of `submissionId` and the data: the same form sent again after a lost response does not create a second record, a changed form is a new request. `useRequest()` gives `submissionId` and replaces it after a success.

`ConcurrentWritesPreventionMiddleware` rejects a second write to the same URL while the first one is running. `SubmitButton` and `ResourceAction` are blocked during a request, use `isPending` of `useRequest()` for your own buttons. If the write is rejected anyway, the message of the backend is shown in a toast.

## Errors

The backend validates everything. An error is shown under the field with the same name, all others in a toast. `RecordInput` shows an error of the search in its list. If `common/system` is not loaded, there are no field labels and enums, so a red line is shown above the page.

## Unit tests

Vitest, tests are in `tests/unit/` and repeat the structure of `src/`: `src/lib/utils/query.ts` → `tests/unit/lib/utils/query.test.ts`, `src/components/inputs/DateInput.tsx` → `tests/unit/components/inputs/DateInput.test.tsx`. `npm test` runs them once, `npx vitest` watches the changes, `npm run coverage` also shows the covered lines and branches in the terminal and in `coverage/index.html` and fails below 90% of lines, functions, branches or statements.

All tests run in jsdom with Testing Library, so any file of the project can be tested: utils, hooks, components, `_components` of pages. A component is rendered without providers, their default values are enough: `FormScope` gives a record or errors when a test needs them. Server-only modules (`next/headers` with an in-memory cookie store, `next/navigation`, `@/lib/utils/actions`, `@/lib/utils/locale`) are mocked in `tests/unit/setup.ts`, the tests of `actions`, `api` and `locale` themselves call `vi.unmock()`; async Server Components and pages are rendered by `renderServer()` from `@tests/unit/server`: it awaits every async component of the tree before the render, React cannot render them on the client; `@/lib/utils/api` is mocked too, so a page gets its data from `vi.mocked(get)`; a user with permissions is made by `createUser()` from `@tests/unit/user`. A sync component that places async ones inside itself (like `CompanyInputs` with `FormSection`) is not called by `renderServer()`, so its test mocks them with `vi.mock`.

## E2E tests

Playwright against the real backend, tests are in `tests/e2e/`.

1. `npx playwright install chromium` once.
2. Set the `E2E_*` variables in `.env`: the seeded users of the backend (see `.env.example`).
3. `npm run e2e`. The report is in `playwright-report/`.

The tests open `http://localhost:3000`, the running `npm run dev` is used, otherwise it is started. They need the seeded data of the backend and do not depend on what else is in its database. The sessions are kept in `tests/e2e/.auth/`, a user signs in again only when the session has expired.

## Learn more

- [CLAUDE.md](CLAUDE.md) — project reference and coding rules.
- [`.claude/skills/<name>/SKILL.md`](.claude/skills) — the standard for each layer: pages, components, lib, translations and tests.
- [Larbox](https://github.com/alinskydev/Larbox) — the backend and its conventions.

If Larbox 2 Frontend saves you a few weeks, give it a ⭐ — it helps other developers find it.
