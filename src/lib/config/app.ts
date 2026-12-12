export type Locale = 'ru' | 'en' | 'uz';

export const appName: string = 'Larbox 2';

export const apiUrl: string = process.env.MAIN_API_URL ?? 'http://localhost';

export const maxFilesSizeMb: number = 3;

export const tokenCookie: { name: string; secure: boolean } =
    process.env.NODE_ENV === 'production' ? { name: '__Host-token', secure: true } : { name: 'token', secure: false };

export const adminTokenCookie: { name: string; secure: boolean } =
    process.env.NODE_ENV === 'production'
        ? { name: '__Host-admin-token', secure: true }
        : { name: 'admin-token', secure: false };

export const defaultLocale: Locale = 'ru';

export const languages: Record<Locale, string> = {
    ru: 'Русский',
    en: 'English',
    uz: "O'zbek",
};
