export const appName: string = 'Larbox 2';

export const apiUrl: string = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost';

export const maxFilesSizeMb: number = 3;

export const defaultLocale: Locale = 'ru';

export const languages: Record<Locale, string> = {
    'ru': 'Русский',
    'en': 'English',
    'uz': "O'zbek",
};

export type Locale = 'ru' | 'en' | 'uz';
