'use client';

import { createContext, type ReactNode, use } from 'react';
import { defaultLocale, type Locale } from '@/config/app';
import type { Enums } from '@/utils/system';

interface LocaleState {
    locale: Locale;
    enums: Enums;
    __: (text: string) => string;
}

interface Props {
    locale: Locale;
    translations: Record<string, string>;
    enums: Enums;
    children: ReactNode;
}

const LocaleContext = createContext<LocaleState>({ locale: defaultLocale, enums: {}, __: (text) => text });

export function useLocale(): LocaleState {
    return use(LocaleContext);
}

export default function LocaleProvider({ locale, translations, enums, children }: Props): ReactNode {
    function __(text: string): string {
        return translations[text] ?? text;
    }

    return <LocaleContext value={{ locale, enums, __ }}>{children}</LocaleContext>;
}
