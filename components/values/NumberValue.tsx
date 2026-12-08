import type { ReactNode } from 'react';
import type { ValueProps } from '@/types/props';
import { getLocale } from '@/utils/locale';

interface Props extends ValueProps<string | number> {
    decimals?: number;
}

export default async function NumberValue({ value, decimals }: Props): Promise<ReactNode> {
    const locale = await getLocale();

    if (value === null || value === undefined) return null;

    const text = Number(value).toLocaleString(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return <span className="text-nowrap tabular-nums">{text}</span>;
}
