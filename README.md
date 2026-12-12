# Larbox 2 Frontend

Next.js (App Router, SSR) client for the Larbox 2 API: authentication and the modules Company, User, System, History, Product, Stock, Trade and Audit (`admin`, `company`, `common`).

The code is in `src/`: pages in `app/`, shared components in `components/`, `config`, `models`, `types` and `utils` in `lib/`, translations in `lang/`, styles and the icon in `assets/`. The alias `@/` points to `src/`, `@tests/` to `tests/`.

## Run

1. `npm install`
2. Set `MAIN_API_URL` in `.env` (see `.env.example`).
3. `npm run dev`, then open the origin listed in `CORS_ALLOWED_ORIGINS` of the backend.

Production: `npm run build`, then `npm run start`.

Formatting: Prettier from `devDependencies` with `.prettierrc`, `npm run format` formats the project, `npm run format:check` only checks it.

CI: `.github/workflows/checks.yml` runs `typecheck` (`next typegen` and `tsc`), `format:check`, `coverage` and `build` on a push to `main` and on pull requests; E2E only locally, they need the backend. Node `>=20.12` (`engines`).

## Unit tests

Vitest, tests are in `tests/unit/` and repeat the structure of `src/`: `src/lib/utils/query.ts` → `tests/unit/lib/utils/query.test.ts`, `src/components/inputs/DateInput.tsx` → `tests/unit/components/inputs/DateInput.test.tsx`. `npm test` runs them once, `npx vitest` watches the changes, `npm run coverage` also shows the covered lines and branches in the terminal and in `coverage/index.html` and fails below 90% of lines, functions, branches or statements.

All tests run in jsdom with Testing Library, so any file of the project can be tested: utils, hooks, components, `_components` of pages. A component is rendered without providers, their default values are enough: `FormScope` gives a record or errors when a test needs them. Server-only modules (`next/headers` with an in-memory cookie store, `next/navigation`, `@/lib/utils/actions`, `@/lib/utils/locale`) are mocked in `tests/unit/setup.ts`, the tests of `actions`, `api` and `locale` themselves call `vi.unmock()`; async Server Components and pages are rendered by `renderServer()` from `@tests/unit/server`: it awaits every async component of the tree before the render, React cannot render them on the client; `@/lib/utils/api` is mocked too, so a page gets its data from `vi.mocked(get)`; a user with permissions is made by `createUser()` from `@tests/unit/user`. A sync component that places async ones inside itself (like `CompanyInputs` with `FormSection`) is not called by `renderServer()`, so its test mocks them with `vi.mock`.

## E2E tests

Playwright against the real backend, tests are in `tests/e2e/`.

1. `npx playwright install chromium` once.
2. Set the `E2E_*` variables in `.env`: the seeded users of the backend (see `.env.example`).
3. `npm run e2e`. The report is in `playwright-report/`.

The tests open `http://localhost:3000`, the running `npm run dev` is used, otherwise it is started. They need the seeded data of the backend and do not depend on what else is in its database. The sessions are kept in `tests/e2e/.auth/`, a user signs in again only when the session has expired.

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
