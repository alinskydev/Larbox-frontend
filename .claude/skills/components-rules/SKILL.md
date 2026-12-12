---
name: components-rules
description: Mandatory standards for shared components in src/components of larbox-frontend (access, elements, form, inputs and particles, layout, providers, resource with buttons and filters, values) - which folder, server or client, props, translation of text props, permissions, sending requests, inputs on useInput/InputWrapper, values on ValueProps. Use when creating or editing any component in src/components or a component in app/**/_components.
---

# Components Rules

Location: `src/components/<group>/<Name>.tsx`, one default-exported component per file. The catalog of inputs, values and page parts with their props is in `README.md` (sections Pages, Inputs, Values): read it before adding a component, maybe it exists.
Canonical: `src/components/inputs/TextInput.tsx` (input), `src/components/inputs/RecordInput.tsx` (custom input), `src/components/values/NumberValue.tsx` (server value), `src/components/values/HttpSwitchValue.tsx` (client value), `src/components/resource/buttons/ResourceAction.tsx` (request from the client), `src/components/form/FormSection.tsx` (async server part).

## Folders
- `layout`: only what every page of the panel shows (`Sidebar` and its parts `Logo`, `LocaleSwitcher`). Never put a component there just because it is common.
- `access` (`Can`, `SuperadminOnly`), `elements` (`Button`, `FieldLabel`, `PageHeader`, `TextLink`), `form` (`Form`, `FormScope` + `useInput` and `useIsPending`, `FormSection`, `SubmitButton`), `inputs`, `values`, `resource` (`ResourceTable`, `ResourcePagination`, `ResourceField`, `buttons/`, `filters/`), `providers` (`LocaleProvider`, `ToastProvider`, `UserProvider` with their hooks).
- Related files of a folder are grouped in subfolders: parts that are not inputs or values themselves go to `inputs/particles/` (`InputWrapper`, `Combobox`, `Chip`) and `values/particles/` (`BadgeValue`).
- A component used by one group of pages lives in `src/app/.../_components/` next to them (see `pages-rules`); it moves to `src/components` only when a second group needs it.

## Rules
- A shared component is one block with one job. No component assembles a page or a fixed set of blocks from settings; prefer children over settings (`LocalizedInput` wraps any input instead of `isHtml` / `isMultiline`). Wrappers take `className`.
- Keep the public set: one component per type (`PhoneInput`, `FilesInput`, `DateTimeValue`, `TextValue`, ...), the folders `components/inputs` and `components/values` and the existing names. Never merge them into general ones with a `type` prop and never mass-rename (rolled back three times). Simplify the insides, not the set pages use.
- Server Component by default (no directive); `async` returning `Promise<ReactNode>` when it needs `getTranslator()` or `getLocale()`. `'use client'` only for hooks, state, events or context (`useLocale`, `useUser`, `useToast`, `useInput`, `useRouter`). Client code never imports server modules (`@/lib/utils/api`, `locale`, `system`, `debug`); it calls server actions from `@/lib/utils/actions`.
- Texts: a component translates its own text props (`label`, `hint`, `title`, `emptyText`, `options` values, `confirmText`, `successText`, toast texts), callers pass raw Russian text. `PageHeader` `title` is not translated (it is often a record name). Field labels are translated by the field name: `<FieldLabel name="..." />`, `__(name)`. Server: `const __ = await getTranslator();`, client: `const { __ } = useLocale();`. Every new text goes to `src/lang` (see `lang-rules`).
- Permissions: `<Can permission="<url>/<action>">` hides, with `redirectUrl` it redirects; in client code `useUser().can('<url>/<action>')`; superadmin-only things in `SuperadminOnly`. Buttons of a row and `ResourceDeletedFilter` check their permission themselves, `isSuperadminOnly` makes them superadmin-only, `isPublic` of `ResourceShowButton` shows it to every signed-in user (`common/*`). An action without a form that needs fields passes them as `data` of `ResourceAction`, not as an own button.
- Data of the user and the system only from `useUser()` (`username`, `isSuperadmin`, `can`) and `useLocale()` (`locale`, `enums`, `__`); enums are `enums.<Module>.<Enum>` (`enums.Company?.SubscriptionRecordLimit`).
- Requests from the client: `const { isPending, send } = useRequest();` and `send((submissionId) => sendRequest(method, url, data, submissionId), succeed)`: it keeps the idempotency key, puts field errors under the fields and others into toasts. A button that sends is `disabled={isPending}`. On success `toast('Изменения сохранены')` and `router.replace(...)`; after a change of the user's own profile `router.refresh()`.
- No `fetch` in components except `AuthForm` (guest requests from the browser).

## Inputs (`src/components/inputs/`)
- Props: `InputProps` (`name`, `label?`, `hint?`, `className?`) from `particles/InputWrapper`; native inputs take `NativeInputProps` (+ `InputHTMLAttributes`), choices `OptionsInputProps`, files `FileInputProps`, comboboxes `ComboboxProps`. Destructure `name, label, hint, className`, the own props with defaults, `...attributes` spread last on the native element.
- `const input = useInput<T>(name);` gives `input.name` (with the prefix of `RowsInput` and the locale of `LocalizedInput`, use it for `id` and `name`), `input.value` (from `record` of the nearest `FormScope`), `input.error`, `input.label`.
- The markup is `<InputWrapper name={name} label={label} hint={hint} className={className}>`: it renders the label (`htmlFor={input.name}`), the hint, the error and the red border.
- Native inputs stay uncontrolled (`defaultValue={input.value ?? defaultValue}`, `defaultChecked`), the form reads them with `new FormData`. When the shown format differs from the API one, the visible input has no `name` and a hidden input sends the API value (`DateInput` `YYYY-MM-DD`, `PhoneInput` `998901234567`). Yes/no: hidden `0` + checkbox `1`. Arrays: `name[]`, an empty array sends nothing (the backend takes `?? []`), a hidden empty `name` only where the request requires `present` (`RoutesInput`). Files: `name` / `name[]` + hidden `<name>_old_keys` JSON. `data-skip-empty`: an empty value is not sent (`PasswordInput`; `SelectInput` and `RecordInput` pass the prop to their field).
- Native props keep native names (`disabled`, `required`, `defaultValue`), custom ones are `isMultiple`, `isDisabled`.
- An input works both in `Form` and in `ResourceFilters` (names `filter.<field>`, the label drops `filter.` and turns `.0` into `.*`).
- A new input type is a new file; an input of a page is any markup inside `InputWrapper` with `useInput`.

## Values (`src/components/values/`)
- Props: `ValueProps<T>` (`value?: T | null`) from `@/lib/types/props` plus own ones (`href`, `decimals`, `columns`, `url`).
- No value → `return null`; the table cell and `ResourceField` show a dash themselves. Keep `0` (`if (!value && value !== 0) return null;`).
- Server Components; client only when the value is changed in place (`HttpSelectValue`, `HttpSwitchValue` through `useHttpValue`) or needs a client hook (`EnumValue`, `FileValue`, `ImageValue` use `useLocale`, `HtmlValue` resizes its frame in `useEffect`).
- HTML of the API is shown only by `HtmlValue` (isolated frame) and edited only by `TextEditorInput`.

## After a change
- Every component has a unit test (`unit-tests-rules`), wrappers and `_components` included.
- A new shared input, value or page part gets a line in the tables of `README.md`.
