import type { Metadata } from 'next';
import { Onest } from 'next/font/google';
import type { ReactNode } from 'react';
import icon from '@/assets/icon.svg';
import LocaleProvider from '@/components/layout/LocaleProvider';
import ToastProvider from '@/components/layout/ToastProvider';
import { getLocale, getTranslations } from '@/utils/locale';
import '@/assets/globals.css';

const font = Onest({ subsets: ['cyrillic', 'latin'] });

export const metadata: Metadata = {
    icons: icon.src,
};

export default async function RootLayout({ children }: { children: ReactNode }): Promise<ReactNode> {
    const locale = await getLocale();
    const translations = await getTranslations();

    return (
        <html lang={locale}>
            <body className={`${font.className} bg-gray-50 text-sm text-gray-900 accent-teal-700`}>
                <LocaleProvider locale={locale} translations={translations}>
                    <ToastProvider>{children}</ToastProvider>
                </LocaleProvider>
            </body>
        </html>
    );
}
