export type Locale = 'ru' | 'en' | 'uz';

export const appName: string = 'Larbox 2';

export const apiUrl: string = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost';

export const defaultLocale: Locale = 'ru';

export const languages: Record<Locale, string> = {
    'ru': 'Русский',
    'en': 'English',
    'uz': "O'zbek",
};
