import type { ReactNode } from 'react';
import type { ValueProps } from '@/lib/types/props';
import { getLocale } from '@/lib/utils/locale';

interface Props extends ValueProps<string | number> {
    decimals?: number;
}

export default async function NumberValue({ value, decimals = 0 }: Props): Promise<ReactNode> {
    if (value === null || value === undefined) return null;

    const locale = await getLocale();
    const text = Number(value).toLocaleString(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return <span className="text-nowrap tabular-nums">{text}</span>;
}
