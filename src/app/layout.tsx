import type { Metadata } from 'next';
import { Onest } from 'next/font/google';
import type { ReactNode } from 'react';
import icon from '@/assets/icon.svg';
import LocaleProvider from '@/components/providers/LocaleProvider';
import ToastProvider from '@/components/providers/ToastProvider';
import { getLocale, getTranslations, getTranslator } from '@/lib/utils/locale';
import { getSystem } from '@/lib/utils/system';
import '@/assets/globals.css';

const font = Onest({ subsets: ['cyrillic', 'latin'] });

export const metadata: Metadata = {
    icons: icon.src,
    robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: ReactNode }): Promise<ReactNode> {
    const __ = await getTranslator();
    const locale = await getLocale();
    const texts = await getTranslations();
    const system = await getSystem();
    const translations = { ...texts, ...system.translations.fields };

    return (
        <html lang={locale}>
            <body className={`${font.className} bg-gray-50 text-sm text-gray-900 accent-teal-700`}>
                {system.isFailed && (
                    <p role="alert" className="bg-red-700 px-4 py-3 text-center text-white">
                        {__('На сервере что-то не так, попробуйте позже')}
                    </p>
                )}

                <LocaleProvider locale={locale} translations={translations} enums={system.enums}>
                    <ToastProvider>{children}</ToastProvider>
                </LocaleProvider>
            </body>
        </html>
    );
}
