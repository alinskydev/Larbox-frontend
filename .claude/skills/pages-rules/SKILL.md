---
name: pages-rules
description: Mandatory standards for pages, layouts and page-only components in src/app of larbox-frontend (list, create, show, update and extra action pages of an entity, _components, menu, permissions) and how backend routes, controllers, Search, FormRequest and Resource map to them. Use when creating or editing any page.tsx, layout.tsx or app/**/_components file, or when adding a new entity or section of the panel.
---

# Pages Rules

Location: `src/app/`. `(panel)/` is the layout of signed-in users (not a part of the URL): `(panel)/<area>/<module>/<entity>/`, the URL is the same as in the API. `common/auth/` are guest pages, their requests go from the browser through `AuthForm`. `debug/` lists API requests in dev. Root `layout.tsx` (locale, translations, enums, toasts), `(panel)/layout.tsx` (profile, `Sidebar`), `error.tsx` and `not-found.tsx` (guest pages, unknown URLs, errors of the panel layout), `(panel)/error.tsx` and `(panel)/not-found.tsx` (pages of the panel, inside it), `global-error.tsx` (errors of the root layout, own `<html>`), `(panel)/common/forbidden/page.tsx`.
Canonical: `src/app/(panel)/admin/company/subscription/` (plain entity), `src/app/(panel)/admin/company/company/` (relations, restore, files, rows, an extra form page, an action button), `src/app/(panel)/company/company/company/` (the same entity in another area).

## Backend → frontend
The backend is `../larbox-2.loc` (conventions in its `AGENTS.md` and `.claude/skills`). Read only, never run its commands.
- `http/<Area>/<Module>/routes.php` → folders. `apiResource` gives only what the routes have: index → `page.tsx`; show → `[id]/show/page.tsx`; create → `create/page.tsx` + the button in `PageHeader`; update → `[id]/update/page.tsx` + `ResourceUpdateButton`; delete → `ResourceDeleteButton`; restore → `ResourceRestoreButton` + `ResourceDeletedFilter`. `->except(['restore'])` (subscription) means no restore button and no deleted filter.
- The route name is the permission: `admin.company.subscription.create` → `<Can permission={`${url}/create`}>`, in client components `useUser().can(...)`. Routes with `UserSuperadminMiddleware` → `SuperadminOnly`, not `Can`. `common.*` routes are open to every signed-in user (excluded from role permissions by `RoleHelper`, so `can('common/...')` is always `false`) → no `Can`, no `can()`, no `menu` entry, row buttons with `isPublic`.
- Extra routes: an action without a form (`PATCH {model}/reset-daily-limit`) → `ResourceAction` in the `PageHeader` of the show page inside `Can`; an action with a form (`PATCH {model}/update-credential`) → its own page `[id]/<action>/page.tsx`.
- `<Entity>Search`: `$relations` → `'with[]'` of `get()` (only listed relations work); `$filters` and custom `filter()` params → inputs of `ResourceFilters` named `filter.<param>`, every one of them (`id`, `creator_id`, `created_at` too; `company_id` only where the list shows several companies): `id` and numbers without a select (`batch_id`, a parent without a name) → `TextInput type="number"`, `LIKE` → `TextInput`, enum or flag → `SelectInput` / `EnumSelectInput`, FK → `RecordInput` (`creator_id` → `url="common/record/user"`), `IN` of a relation (`roles.id`) → `RecordInput isMultiple`, `BETWEEN_*` → two inputs `filter.<field>.0` and `filter.<field>.1` with `label` (`'Дата создания с'` / `'по'`, `'<Field> от'` / `'до'`). Order: `id`, own filters, `creator_id`, `created_at`, `ResourceDeletedFilter`.
- `<Entity>Request` rule keys → input names in dot notation (`director.username`); `*.field` → `RowsInput` with child inputs named by the last part; `localizedRules()` → `LocalizedInput`; `$fileUploads` / `$imageUploads` → `FileInput`, `FilesInput`, `ImageInput`, `ImagesInput`; `accepted` → `CheckboxInput`; `Rule::in(Enum)` → `SelectInput` with options from `useLocale().enums`; `ExistsWithOldRule` → `RecordInput` with `url="common/record/<table>"` and `urlField="value"` (with `relation` also `relationField`), never the `index` of the entity: a select must not need the permission of another entity; a missing type is added to `http/Common/Record/Controllers/IndexController.php` of the backend; `PhoneRule` → `PhoneInput`; passwords → `PasswordInput`.
- Model and its Resource → the interface in `src/lib/models/<module>.ts` (see `lib-rules`). Field labels come from the backend `lang/*/fields.php`, pages use only field names.

## Rules
- `export default async function <Entity><Action>Page({ params, searchParams }: PageProps<'<route>'>): Promise<ReactNode>`, take only the props the page uses. `PageProps` is the global helper of Next (no import): the route is the folder path without route groups (`src/app/(panel)/admin/company/subscription/[id]/update/page.tsx` → `PageProps<'/admin/company/subscription/[id]/update'>`), it types `params` exactly.
- Start of every page: `const __ = await getTranslator();` (and `const locale = await getLocale();` when the page needs the locale), a blank line, then `const url = '<api url>';` → route input (`const { id } = await params;` / `const params = await searchParams;`) → data loading. Derived values after it (`const { director } = company;`). Links are `` `/${url}` ``, `` `/${url}/${id}/show` ``.
- Data only with `get<T>(url, params)` from `@/lib/utils/api`: it redirects a guest and 401 to login, 403 to `/common/forbidden`, calls `notFound()` on 404 and throws other errors to `error.tsx`. No `try/catch` in pages. Never request `common/user/profile` or `common/system` in a page, the layouts do it; components take them from `useUser()` and `useLocale()`. The only exception is the profile page `(panel)/common/user/profile`: it needs the whole record, `useUser()` does not give it.
- A page builds itself from independent parts, no component may assemble a whole page or a fixed set of blocks from settings (`title`, `filters`, `columns`, `links`, `submitLabel`). Prefer children over settings.
- List page: `PageHeader` (`title={__('<Plural>')}`, `Button href={`/${url}/create`} color="primary"` `{__('Добавить')}` inside `Can`) → `ResourceFilters params={params}` (filter inputs, `ResourceDeletedFilter url={url}` when restore exists, `<Button type="submit">{__('Найти')}</Button>`, `<Button href={`/${url}`} color="link">{__('Сбросить')}</Button>`) → `ResourceTable records columns actions` → `ResourcePagination params meta`. Data: `get<Paginated<T>>(url, params)` or `get<Paginated<T>>(url, { ...params, 'with[]': [...] })`.
- Table columns: the first column is always `id` (`id: (subscription) => <TextValue value={subscription.id} />`), `created_at` is last; the key is the field name (its label), the value is a function of the record returning a Value component: `name: (subscription) => <TextValue value={subscription.name} />`. A relation is shown under its FK key (`parent_id: (company) => <TextValue value={company.parent?.name} />`), nested fields by the dotted key (`'director.username'`). Actions: `ResourceShowButton`, `ResourceUpdateButton`, `ResourceDeleteButton`, `ResourceRestoreButton` with `url` and `record`, only those the backend has; they check permissions and `is_deleted` themselves. `ResourceShowButton` takes `params` for the query of the link (`store-http-log` passes the dates of the record, otherwise the show of an old record is 404) and `isPublic` for `common/*` (no permission check); never copy its markup into a page.
- Create page: the whole page in `<Can permission={`${url}/create`} redirectUrl="/common/forbidden">`; `PageHeader title={__('Новый ...')} backUrl={`/${url}`}`; `<Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>` with the inputs and `<SubmitButton>{__('Сохранить')}</SubmitButton>`.
- Update page: `Can` with `${url}/update` and `redirectUrl`; `get` the record with the relations its inputs show (`RecordInput relation`, rows, credentials); `PageHeader title={record.name} backUrl`; `<Form key={record.updated_at} action={sendRequest.bind(null, 'PUT', `${url}/${id}`)} redirectUrl={`/${url}`} record={record}>`. `Form` sends `updated_at` itself (the backend returns 409 on a stale record).
- Extra form page: the method of the backend route (`PATCH`, `POST` for `add-products`) to `` `${url}/${id}/<action>` ``, `backUrl` and `redirectUrl` to the show page.
- A form over the whole collection (route without `{model}`: `category/move`, `product/excel-import/process`) is a page `<action>/page.tsx` next to `create`, the same as a create page with its own permission.
- A file the backend only replaces and never removes (`language.image`, `setting.logo`) → `ImageInput isRemovable={false}`.
- Show page: `PageHeader title={record.name} backUrl={`/${url}`}` with the buttons as children (`Can` + `Button href=.../update color="primary"`, `ResourceAction`, `SuperadminOnly`); then `FormSection title="..."` blocks of `<ResourceField name="<field>"><XValue value={...} /></ResourceField>`; long fields `className="col-span-full"`; SEO meta tags (`SeoMetaInput`) are only in the create and update forms, show doesn't display them. Child records loaded with `with[]` (`purchase.products`, `sale.products`) follow as `<h2 className="text-base font-semibold">` and `ResourceTable` with row buttons of the child url.
- Title of a record without a name (update, show, extra forms): `__('<Entity> №:id', { id })` (`'Оприходование №:id'`) instead of `record.name`.
- Inputs shared by create and update are in `_components/<Entity>Inputs.tsx`: a sync component returning a fragment of `FormSection`s; a difference between the pages is a prop (`isParentDisabled`). Inputs of one page stay in the page.
- Everything in `src/app` that is not a page or a layout is in a `_components` folder next to the pages that use it, never on the level of `page.tsx`. A component of several page groups goes to `src/components` (see `components-rules`).
- Keep the standard App Router folders `create`, `[id]/show`, `[id]/update`. Don't propose rewrites, route maps, a single `[id]` page, `views/` or catch-all routers.
- Texts: `PageHeader` title and texts between tags go through `__('...')`; text props (`FormSection title`, `label`, `hint`, `emptyText`, `options`, `confirmText`, `successText`) are passed as raw Russian text, components translate them. Every new text goes to `src/lang` (see `lang-rules`).
- Pages are Server Components. A client page only when unavoidable.
- A list page reachable from the sidebar (except `common/*`, see above) is added to `menu` in `src/lib/config/menu.ts`: `'<url>': '<Russian label>'`, entries grouped by area with a blank line. The sidebar shows it by `<url>/index`. Superadmin-only sections (`admin.user.*`, `admin.system.*`, `admin.history.*`: excluded from role permissions by `RoleHelper::$excludedRoutes`) go to `superadminMenu`; their buttons are in `SuperadminOnly`, not `Can`, row buttons and `ResourceDeletedFilter` get `isSuperadminOnly`, and their pages have no `Can redirectUrl` (the backend answers 403).
- Files of the API (Excel export `format: 'excel'`, PDF `format: 'pdf'`, download routes) are downloaded with `ResourceDownloadButton`, never with a plain link: the token is not available in the browser.

## New entity checklist
1. Read in the backend: `http/<Area>/<Module>/routes.php`, the controller, `<Entity>Search`, `<Entity>Request`, the model and its Resource, used enums, `lang/ru/fields.php`.
2. Add the interface to `src/lib/models/<module>.ts`.
3. Copy `subscription` (or `company` for relations, restore, files), change `url`, columns, filters, inputs and show fields, keep only the actions the routes have.
4. Shared inputs in `_components/<Entity>Inputs.tsx`.
5. Menu entry and translations of every new text.
6. A unit test for every new file (`unit-tests-rules`). No E2E unless a new user type needs its save smoke (`e2e-tests-rules`).
7. `tsc` and Prettier (`code-style-rules`), then tell the user which tests to run. Update `README.md` only when a new pattern appears.

## Template
```tsx
import type { ReactNode } from 'react';
import <Entity>Inputs from '@/app/(panel)/<area>/<module>/<entity>/_components/<Entity>Inputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { <Entity> } from '@/lib/models/<module>';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function <Entity>UpdatePage({ params }: PageProps<'/<area>/<module>/<entity>/[id]/update'>): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = '<area>/<module>/<entity>';
    const { id } = await params;
    const <entity> = await get<<Entity>>(`${url}/${id}`, { 'with[]': ['<relation>'] });

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={<entity>.name} backUrl={`/${url}`} />

            <Form
                key={<entity>.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={<entity>}
            >
                <<Entity>Inputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
```
