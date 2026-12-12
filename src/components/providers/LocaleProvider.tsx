'use client';

import { createContext, type ReactNode, use } from 'react';
import { defaultLocale, type Locale } from '@/lib/config/app';
import { type Replacements, replacePlaceholders } from '@/lib/utils/data';
import type { Enums } from '@/lib/utils/system';

interface LocaleState {
    locale: Locale;
    enums: Enums;
    __: (text: string, replacements?: Replacements) => string;
}

interface Props {
    locale: Locale;
    translations: Record<string, string>;
    enums: Enums;
    children: ReactNode;
}

const LocaleContext = createContext<LocaleState>({ locale: defaultLocale, enums: {}, __: replacePlaceholders });

export function useLocale(): LocaleState {
    return use(LocaleContext);
}

export default function LocaleProvider({ locale, translations, enums, children }: Props): ReactNode {
    function __(text: string, replacements?: Replacements): string {
        return replacePlaceholders(translations[text] ?? text, replacements);
    }

    return <LocaleContext value={{ locale, enums, __ }}>{children}</LocaleContext>;
}
