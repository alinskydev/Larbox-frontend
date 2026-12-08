'use client';

import { createContext, type ReactNode, use } from 'react';
import { defaultLocale, type Locale } from '@/config/app';

interface LocaleState {
    locale: Locale;
    __: (text: string) => string;
}

interface Props {
    locale: Locale;
    translations: Record<string, string>;
    children: ReactNode;
}

const LocaleContext = createContext<LocaleState>({ locale: defaultLocale, __: (text) => text });

export function useLocale(): LocaleState {
    return use(LocaleContext);
}

export default function LocaleProvider({ locale, translations, children }: Props): ReactNode {
    function __(text: string): string {
        return translations[text] ?? text;
    }

    return <LocaleContext value={{ locale, __ }}>{children}</LocaleContext>;
}
