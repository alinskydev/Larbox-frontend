export const appName = 'Larbox 2';

export const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost';

export const defaultLocale = 'ru';

export const languages: Record<string, string> = {
    'ru': 'Русский',
    'en': 'English',
    'uz': "O'zbek",
};
