# Larbox 2 Frontend

Next.js (App Router, SSR) client for the Larbox 2 API: authentication and the Company module (`admin`, `company`).

## Run

1. `npm install`
2. Set `NEXT_PUBLIC_API_URL` in `.env` (see `.env.example`).
3. `npm run dev`, then open the origin listed in `CORS_ALLOWED_ORIGINS` of the backend.

Production: `npm run build`, then `npm run start`.

## Backend → frontend

| Backend | Frontend |
| --- | --- |
| `http/Admin`, `http/Company`, `http/Common` | `app/(panel)/admin`, `app/(panel)/company`, `app/common`: area, module, entity, the URL is the same as in the API. `(panel)` is not a part of the URL, it is the common layout of signed in users |
| `SubscriptionController`, `SubscriptionSearch` | `app/(panel)/admin/company/subscription/page.tsx`: `url`, `relations`, `filters`, `columns`, `actions` |
| `SubscriptionRequest` | `app/(panel)/admin/company/subscription/[id]/page.tsx`: field names are the keys of `rules()` |
| `ResourceController` | `components/resource/`: `ResourceIndex`, `ResourceForm` |
| `modules/Company/Models` | `models/company.ts`: one file per module, fields and relations that the API returns |
| `RoleMiddleware` | `<Can permission="admin/company/company/create">`, in client components `can()` of `useUser()`. The URL is turned into the route name |
| `__('...')`, `lang/*.json` | The same. Text props are translated inside the components, texts between tags by the page |
| `lang/*/fields.php` | `<FieldLabel name="name" />`, in client components `__('name')`. Labels of form fields, columns and filters are taken by the field name |

`[id]` is also used for creating: `/admin/company/subscription/create`.

## Add an entity

1. Copy the `subscription` folder (`page.tsx` and `[id]/page.tsx`).
2. Describe the model in the file of its module in `models/`.
3. Change `url`, columns and inputs.
4. Add the section to `config/menu.ts`.

## Flexibility

`filters`, `columns`, `actions` and form inputs take any markup, not settings:

- `actions` of `ResourceIndex` replaces the buttons of a row. The usual ones are `ResourceRowActions`, put your own next to it.
- `actions` of `ResourceForm` adds buttons to the header of an existing record.
- A list that does not fit `ResourceIndex` is assembled on the page from `ResourceFilters`, `ResourceTable` and `ResourcePagination`.

## Inputs

`components/inputs/`: one component per input type, the same ones are used in forms and in `filters`. The label, value and error are found by `name`, `label` replaces the label. Simple inputs also take native attributes: `required`, `disabled`, `defaultValue`.

`RecordInput` takes `urlField`, the field of `url` to search by and to show, and `relation` with `relationField`, the loaded relation and its field with the text of the current value.

`data-skip-empty` on an input: an empty value is not sent at all. `PasswordInput` has it, so an empty password keeps the old one.

An input of your own is any markup inside `InputWrapper`, its name and value come from `useInput(name)`.

| Type | Components |
| --- | --- |
| Text | `TextInput`, `TextareaInput`, `LocalizedInput`, `EmailInput`, `PhoneInput`, `UrlInput`, `PasswordInput`, `HiddenInput` |
| Number, date | `NumberInput`, `DateInput`, `DateTimeInput` |
| Range, for filters | `NumberRangeInput`, `DateRangeInput` |
| Yes / no, not for filters | `CheckboxInput`, `SwitchInput` |
| Choice from `options` | `SelectInput`, `RadioInput`, `CheckboxListInput` |
| Records of the API | `RecordInput` (`isMultiple` only with `common/record/*`) |
| Files | `FileInput`, `FilesInput`, `ImageInput`, `ImagesInput` |
| Arrays | `TagsInput` for strings, `RowsInput` for objects |

All files of one form must fit into `bodySizeLimit` of `next.config.ts`.

## Values

`components/values/`: one component per value type, all of them take `value`. They are used in tables and anywhere else on a page:

```tsx
<DateTimeValue value={company.created_at} />
```

A table column is a function of the record, an empty result is shown as a dash:

```tsx
columns={{
    'logo': (company) => <ImageValue value={company.logo} />,
    'parent_id': (company) => <LinkValue value={company.parent?.name} href={`/admin/company/company/${company.parent_id}`} />,
}}
```

| Type | Components |
| --- | --- |
| Text | `TextValue`, `LongTextValue`, `LocalizedValue` |
| Number, date | `NumberValue`, `MoneyValue`, `DateValue`, `DateTimeValue` |
| Status | `BadgeValue`, `BooleanValue`, `EnumValue` (`enumName="Trade.SaleStatus"`) |
| Link | `LinkValue`, `EmailValue`, `PhoneValue`, `FileValue` |
| Image | `ImageValue`, `ImagesValue` |
| Array, object | `ListValue`, `JsonValue` |

## Field labels

They come from `lang/*/fields.php` of the backend through `common/system`, so pages contain only field names. The backend caches them for a day: after editing run `php artisan cache:clear`.

A field without a translation is shown by its name. `common/system` is closed for guests, so this is always the case on the auth pages.

## Profile and system data

`common/user/profile` and `common/system` are requested only by the layouts: when the site is opened, after login and when the language is changed. Components take them from `useUser()` and `useLocale()`, pages must not request them.

After changing the user's own profile call `router.refresh()`, it reloads the layouts too.

## Styles

Tailwind classes right in the components. Own styles are only the common look of inputs, focus and cursor in `assets/globals.css`, buttons are `components/layout/Button.tsx` (`color`: `primary`, `secondary`, `link`, `danger`).

The accent color is Tailwind `teal`, the logo and the favicon are `assets/icon.svg`. The Onest font is downloaded from Google during the build and served by Next.js.

## Requests to the API

Most requests are sent by the Next.js server, so the browser does not show them. With `npm run dev` open `/debug`: the last 500 requests with their parameters and responses, the list is updated when the tab gets focus. Requests of the auth pages are sent by the browser, see its Network tab.

## Errors

The backend validates everything. An error is shown under the field with the same name, all others in a toast.
