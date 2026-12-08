import { cookies } from 'next/headers';
import { defaultLocale, languages, type Locale } from '@/config/app';
import en from '@/lang/en.json';
import uz from '@/lang/uz.json';
import { getSystem } from '@/utils/system';

type Translations = Record<string, string>;
type Translator = (text: string) => string;

const dictionaries: Record<Locale, Translations> = { ru: {}, en, uz };

export async function getLocale(): Promise<Locale> {
    const cookieStore = await cookies();
    const locale = cookieStore.get('locale')?.value ?? defaultLocale;

    return isLocale(locale) ? locale : defaultLocale;
}

export async function getTranslator(): Promise<Translator> {
    const translations = await getTranslations();

    return (text) => translations[text] ?? text;
}

export async function getTranslations(): Promise<Translations> {
    const locale = await getLocale();
    const fieldLabels = await getFieldLabels();

    return { ...dictionaries[locale], ...fieldLabels };
}

async function getFieldLabels(): Promise<Translations> {
    const cookieStore = await cookies();
    const isGuest = !cookieStore.has('token');

    if (isGuest) return {};

    const system = await getSystem().catch(() => null);

    return system?.translations.fields ?? {};
}

function isLocale(locale: string): locale is Locale {
    return Object.hasOwn(languages, locale);
}
