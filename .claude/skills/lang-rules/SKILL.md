---
name: lang-rules
description: Mandatory standards for translations of larbox-frontend - Russian source texts in the code, src/lang/en.json and uz.json, placeholders, where __() is called, field labels and enums from the backend. Use whenever code adds, changes or removes a user-visible text, a menu label or a toast message.
---

# Lang Rules

Location: `src/lang/en.json`, `src/lang/uz.json`. Russian is the source language and has no file. Tests: `tests/unit/lang/lang.test.ts`, `tests/unit/lib/config/menu.test.ts`.

## Rules
- Texts are written in Russian right in the code and translated by `__()`: in Server Components `const __ = await getTranslator();`, in client ones `const { __ } = useLocale();`. Text props are translated by the components (see `components-rules`), pass them raw.
- Every new Russian text (in `__()`, in a text prop, a menu label, a toast, a `FormSection` title, `SelectInput` options) is added to both files under the same key. A text that is no longer used anywhere is removed from both.
- Keys are sorted alphabetically by Russian (`localeCompare` with `ru`), the same order in both files; no empty values.
- Placeholders `:name` stay in every translation (`"Повторите попытку :time": "Try again :time"`), the value is passed as `__('Повторите попытку :time', { time })`.
- Uzbek is Latin, with the plain apostrophe `'` in `o'`, `g'` like the existing entries, never `‘` or `’`.
- Field names (`name`, `director.username`, `record_limits.users`, `credential.telegram_chats.*.name`) are never added: their labels come from the backend `lang/*/fields.php` through `common/system` and are merged into the translations by the root layout. A field without a translation is shown by its name (always on auth pages). After the backend files change the user runs `php artisan cache:clear` there, never run it yourself.
- Enum labels come from the backend through `useLocale().enums`, error messages of the API come translated by `Accept-Language`. Only frontend messages (`Нет связи с сервером`, `Сервер вернул некорректный ответ`) are in `src/lang`.
- Check the order after an edit: `node -e "for (const f of ['en','uz']) { const k = Object.keys(require('./src/lang/' + f + '.json')); console.log(f, JSON.stringify(k) === JSON.stringify([...k].sort((a, b) => a.localeCompare(b, 'ru')))) }"`.
