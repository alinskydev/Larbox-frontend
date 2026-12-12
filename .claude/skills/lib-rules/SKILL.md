---
name: lib-rules
description: Mandatory standards for src/lib of larbox-frontend (models, types, config with menu, utils - api, server actions, locale, system, query, data, hooks) and for src/proxy.ts, next.config.ts and .env variables. Use when creating or editing a model interface, a shared type, a config value, a util, a server action or a hook.
---

# Lib Rules

Location: `src/lib/models/`, `src/lib/types/`, `src/lib/config/`, `src/lib/utils/`; alias `@/` → `src/`.
Canonical: `src/lib/models/company.ts`, `src/lib/utils/actions.ts`, `src/lib/utils/query.ts`, `src/lib/utils/useHttpValue.ts`.

## Models (`src/lib/models/<module>.ts`)
- One file per backend module (`company.ts`, `user.ts`), hand-written. Don't propose types generated from an OpenAPI schema (declined by the user). Interfaces in the order of the models in the `Models` folder of the backend module (`Batch`, `StockProduct`, `Stock`), types without a backend model last (`RouteTree`, `CurrentUser`).
- `export interface <Entity> extends Model` with the fields the backend Resource returns, in the order: `id`, foreign keys (`parent_id`, `creator_id`, `company_id`, ...), own fields, `created_at`, `updated_at`; a blank line; relations as optional fields (`parent?: Company | null`, `roles?: Role[]`).
- A HasOne record whose key is the parent id (`Profile`, `Credential`: no `id`, no timestamps) is a plain `interface` without `extends Model`.
- Types: nullable columns `T | null`; images `Image` from `@/lib/types/image` for both storages (local `scaleDown_100.webp`, external `*_thumbs` with `scaleDown_100.raw`: show them with `path` / `previewName` + `previewPath`); enum values `string`; JSON columns as an interface in the same file (`Credential`) or inline; `record_limits: Record<string, number>`.
- `Model` (`base.ts`) keeps `id`, `created_at`, `updated_at`, `is_deleted` optional, don't make them required.

## Types (`src/lib/types/`)
- Only types shared by several files: `ValueProps` (`props.ts`; page props are the global `PageProps<'/route'>` of Next), `ApiResponse`, `ApiError`, `ApiFile`, `Paginated` (`response.ts`), `HttpMethod` (`request.ts`), `SelectOption` (`option.ts`), `Image`. A type of one file stays in that file, a type of a util stays in the util (`Params` in `query.ts`, `Enums` in `system.ts`, `Replacements` and `Translator` in `data.ts`).

## Config (`src/lib/config/`)
- `app.ts`: typed exported constants (`appName`, `apiUrl` from `MAIN_API_URL`, given to the browser code by `env` of `next.config.ts` at build, `maxFilesSizeMb`, `defaultLocale`, `languages`, type `Locale`). `menu.ts`: `menu` of the sidebar (see `pages-rules`).
- A new environment variable goes to `.env.example` too (empty for secrets). `.env` is never committed.

## Utils (`src/lib/utils/`)
- One file per topic, functions only; hooks are `use<Name>.ts` with `'use client'`. Reuse before adding: `dataGet`, `dataGetText`, `toArray`, `replacePlaceholders` (`data.ts`), `toQuery`, `toApiQuery` (`query.ts`), `reverseDate` (`date.ts`), `parseResponse` (`response.ts`).
- Server only (read cookies, never imported by client code): `api.ts` (`request`, `get`), `locale.ts` (`getLocale`, `getTranslations`, `getTranslator`), `system.ts` (`getSystem`), `debug.ts`.
- `actions.ts` is `'use server'`: the only way client code reaches the API (`sendRequest`, `searchRecords`, `downloadFile`, `saveToken`, `authAs`, `logout`, `setLocale`). A new client → API call is a new action here.
- Requests to the API go only through `request()`: it adds `Accept`, `Accept-Language`, `Authorization` and `Idempotency-Key`, records the request for `/debug` in development and turns errors into `ApiResponse`. Writes are sent as `POST` with `_method` (`sendRequest`).
- The frontend uses dotted names (`filter.name`, `director.username`, `show.0`); they become API brackets only in `toApiQuery` and `sendRequest`.
- Hooks return an object state (`{ errors, isPending, send }`, `{ value, isPending, change }`) described by a private interface.
- Errors are values, not exceptions: `ApiResponse` `{ ok, status, data }`; only `get()` redirects or throws for the error page; besides it, `getSystem()` redirects on 401 to login and `logout()` to login (under the mask of `authAs` it returns the admin token from `adminTokenCookie` and redirects to `/admin/user/user`).

## Root files
- `src/proxy.ts` (Next.js 16 middleware): on the sign-in page revokes on the backend and removes the token and the admin token, except when the page is opened from another site (`Sec-Fetch-Site: cross-site`); `config.matcher` is a constant.
- `next.config.ts`: `serverActions.bodySizeLimit` follows `maxFilesSizeMb`; no `allowedDevOrigins`: the dev server listens only on `localhost` (`next dev -H localhost`), `/debug` must not be reachable from the network.

## After a change
- Every util, hook, config file, `proxy.ts` and `next.config.ts` has unit tests (`unit-tests-rules`); models and types have none.
