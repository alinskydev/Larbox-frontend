'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import type { ValueProps } from '@/lib/types/props';
import { useHttpValue } from '@/lib/utils/useHttpValue';

interface Props extends ValueProps<string | number> {
    url: string;
    options: Record<string, string>;
    isDisabled?: boolean;
}

export default function HttpSelectValue({ value, url, options, isDisabled = false }: Props): ReactNode {
    const { __ } = useLocale();
    const current = useHttpValue(url, String(value ?? ''));

    return (
        <select
            value={current.value}
            disabled={isDisabled || current.isPending}
            className="min-w-32"
            onChange={(event) => current.change(event.target.value)}
        >
            {current.value === '' && <option value="">{__('Не выбрано')}</option>}
            {Object.entries(options).map(([key, text]) => (
                <option key={key} value={key}>
                    {__(text)}
                </option>
            ))}
        </select>
    );
}
