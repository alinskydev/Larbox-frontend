import { cookies } from 'next/headers';
import { defaultLocale, languages, type Locale } from '@/config/app';
import en from '@/lang/en.json';
import uz from '@/lang/uz.json';
import { getSystem } from '@/utils/system';

const dictionaries: Record<Locale, Record<string, string>> = { ru: {}, en, uz };

export async function getLocale(): Promise<Locale> {
    const cookieStore = await cookies();
    const locale = cookieStore.get('locale')?.value ?? '';

    return isLocale(locale) ? locale : defaultLocale;
}

export async function getTranslations(): Promise<Record<string, string>> {
    const cookieStore = await cookies();
    const isGuest = !cookieStore.has('token');
    const locale = await getLocale();
    const texts = dictionaries[locale];

    if (isGuest) return texts;

    const system = await getSystem().catch(() => null);

    return { ...texts, ...system?.translations.fields };
}

export async function getTranslator(): Promise<(text: string) => string> {
    const translations = await getTranslations();

    return (text) => translations[text] ?? text;
}

function isLocale(locale: string): locale is Locale {
    return Object.hasOwn(languages, locale);
}
