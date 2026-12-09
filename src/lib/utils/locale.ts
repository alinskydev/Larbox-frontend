import { cookies } from 'next/headers';
import { defaultLocale, languages, type Locale } from '@/lib/config/app';
import en from '@/lang/en.json';
import uz from '@/lang/uz.json';
import { type Replacements, replacePlaceholders } from '@/lib/utils/data';

export async function getLocale(): Promise<Locale> {
    const cookieStore = await cookies();
    const locale = cookieStore.get('locale')?.value ?? '';

    return isLocale(locale) ? locale : defaultLocale;
}

export async function getTranslations(): Promise<Record<string, string>> {
    const dictionaries: Record<Locale, Record<string, string>> = { ru: {}, en, uz };
    const locale = await getLocale();

    return dictionaries[locale];
}

export async function getTranslator(): Promise<(text: string, replacements?: Replacements) => string> {
    const translations = await getTranslations();

    return (text, replacements) => replacePlaceholders(translations[text] ?? text, replacements);
}

function isLocale(locale: string): locale is Locale {
    return Object.hasOwn(languages, locale);
}
