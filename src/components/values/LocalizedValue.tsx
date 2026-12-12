import type { ReactNode } from 'react';
import type { ValueProps } from '@/lib/types/props';
import { getLocale } from '@/lib/utils/locale';

export default async function LocalizedValue({ value }: ValueProps<Record<string, string | null>>): Promise<ReactNode> {
    const locale = await getLocale();

    if (!value?.[locale]) return null;

    return <span className="whitespace-pre-wrap">{value[locale]}</span>;
}
