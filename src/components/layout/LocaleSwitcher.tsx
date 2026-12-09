'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { languages } from '@/lib/config/app';
import { setLocale } from '@/lib/utils/actions';

export default function LocaleSwitcher(): ReactNode {
    const { locale, __ } = useLocale();

    return (
        <div role="group" aria-label={__('Язык')} className="flex gap-1">
            {Object.entries(languages).map(([code, name]) => (
                <button
                    key={code}
                    type="button"
                    title={name}
                    aria-pressed={code === locale}
                    className="rounded-md px-2 py-1 text-xs font-medium uppercase hover:bg-teal-900 aria-pressed:bg-teal-800"
                    onClick={() => setLocale(code)}
                >
                    {code}
                </button>
            ))}
        </div>
    );
}
