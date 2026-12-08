import type { ReactNode } from 'react';
import type { ValueProps } from '@/types/props';
import { getLocale } from '@/utils/locale';

export default async function LocalizedValue({ value }: ValueProps<Record<string, string | null>>): Promise<ReactNode> {
    const locale = await getLocale();

    return value?.[locale];
}
