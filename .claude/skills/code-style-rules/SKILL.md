---
name: code-style-rules
description: Mandatory code style for every TypeScript/TSX file of larbox-frontend (src/, tests/, root configs) - file and component layout, naming, types, object keys, Tailwind, what never to write, and the checks after a change (tsc, Prettier). Use before creating, editing or refactoring any code file of this project.
---

# Code Style Rules

Main principle: simplicity and readability. A backend developer must understand any file at first glance. Minimum entities, minimum packages: at runtime only `next`, `react`, `react-dom`, never add a package.
Canonical: `src/lib/utils/actions.ts`, `src/components/inputs/RowsInput.tsx`, `src/app/(panel)/admin/company/subscription/page.tsx`.

## Rules
- No comments in code.
- No helper function or type alias for a single use: inline it or use a variable with a clear name (`apiName`, `isEmptyFile`, `routeNames`). A private function stays only if it is reused or a variable cannot replace it (`try/catch`, type guards `isObject`, `isLocale`). Event handlers of components are not such helpers.
- Don't split a small file into tiny ones (`utils/actions/*` was merged back into `utils/actions.ts`). One default-exported component per file; the file may also export what its siblings need (`useInput` from `FormScope`, `NativeInputProps` from `InputWrapper`, `switchClass` from `SwitchInput`, `TableProps` from `ResourceTable`).
- File order: directive (`'use client'` / `'use server'`); imports (packages first, then `@/` and `@tests/` by path, a side-effect CSS import last; `import type` / inline `type` for types); types (exported first, private after, `Props` last, so every type reads only what is above it); constants (private above exported, e.g. `font` above `metadata`); exported named functions (base ones first, then those built on them), `export default`; private functions last.
- A one-line value used by a single function (page `url`, class strings, regexps, small maps like `steps`) is declared inside that function. Module level keeps only what must live there or is shared: contexts, `next/font`, `metadata`, config exports, values used by several functions, multi-line lookup tables (`colors` in `Button`), HTML templates.
- Order inside a component: constants → hooks (`useLocale`, `useToast`, `useInput`, `useState`, `useRef`, `useRouter`) → derived values → `useEffect` → handlers → `return`. A derived value needed for the initial `useState` goes right before it. Don't reorder refs among hooks in existing code.
- Early `return` instead of `else`; short guards on one line (`if (!step) return;`). Render nothing with `return null`; a wrapper may return `condition && children`.
- Every named function and method has an explicit return type (`ReactNode`, `Promise<ReactNode>`, `void`, `string`), every exported constant has a type (`export const appName: string`, `const config: ViteUserConfig`): `isolatedDeclarations` is on. Inline callbacks have none.
- `interface` for object shapes and props, `type` for unions, intersections and derived types. `interface Props` for two and more props, an inline type for one (`{ children }: { children: ReactNode }`). Defaults in the destructuring (`className = ''`, `isMultiple = false`), the rest as `...attributes` spread last on the native element.
- Names: full words. Components and their files PascalCase; pages `<Entity><Action>Page` (`SubscriptionIndexPage`, `CompanyUpdateCredentialPage`), layouts `<Name>Layout`; booleans `is*` / `has*` (`isMultiple`, `isDisabled`, `hasZoom`, `isPending`); class strings `*Class` (`errorClass`, `rowClass`); class props `className` (wrapper) and `inputClass`; hooks `use*`; the translator is `__`.
- Object keys: quotes only where required (`{ name: ..., 'with[]': [...], 'filter.id': '' }`), Prettier removes the others (`quoteProps: as-needed`).
- Strict comparisons only.
- Never write logic that guesses behavior from a name: `name.endsWith('password')`, `url.startsWith('common/record')`, `name.replace(/_id$/, '')`, a generic component assuming a record has `name`. The page states it explicitly with a prop (`urlField`, `relation`, `relationField`, `titleField`) or an attribute (`data-skip-empty`). Before finishing, search the change for `endsWith`, `startsWith`, `includes` and regexps over names.
- Styles are Tailwind classes right in the JSX. No new custom CSS: `src/assets/globals.css` holds only the base look of inputs, focus and cursor. Accent `teal` (`teal-700`), errors `red-700`, secondary text `gray-600`, borders `gray-200` / `gray-300`, cards `rounded-xl border border-gray-200 bg-white shadow-xs`. Buttons only through `Button` (`color`: `primary`, `secondary`, `link`, `danger`; with `href` it is a link); a raw `<button type="button">` only for small controls inside an input, a chip, the editor toolbar, the image zoom and the sidebar (`DateInput`, `PasswordInput`, `Combobox`, `RowsInput`, `TextEditorInput`, `Chip`, `ImageValue`, `LocaleSwitcher`, `Sidebar`). Icons are inline svg: in buttons and links `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" className="size-5">` (row buttons, `ResourceAction`, `Sidebar`), inside inputs `strokeWidth="1.5" className="size-4"` (`DateInput`, `PasswordInput`). Plain symbols instead of an icon are allowed (`×`, `←`, `→`, the `TextEditorInput` toolbar).
- Change only what was asked, keep the author's structure, make a minimal diff, leave a file alone if it already fits. A refactoring keeps behavior exactly.
- No broad "one standard" passes: two of them were rolled back on 2026-12-09 (early `return null` instead of `&&`, `interface extends` instead of `type &`, inlined helpers, moved `url`, reordered `params`, flipped ternaries, mixed in functional changes). For such a request first send a short list of proposed rules and apply nothing until the user picks.
- Before a renaming send a short "было → стало" list and wait for a clear "да"; a reply that only clarifies the scope is not an approval.

## Checks after a change
- `npx tsc --noEmit`: `strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `isolatedDeclarations`.
- Prettier by `.prettierrc` (120 columns, 4 spaces, single quotes, trailing commas). It is not installed in the project, use the copy of the VS Code extension: `node ~/.vscode/extensions/esbenp.prettier-vscode-*/node_modules/prettier/bin/prettier.cjs --write <files>`.
- Never run tests yourself (Vitest or Playwright, they take too long): tell the user which files to run and what to look at.
