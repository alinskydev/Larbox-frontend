import type { ValueProps } from '@/types/props';
import { getLocale } from '@/utils/locale';

export default async function LocalizedValue({ value }: ValueProps<Record<string, string | null>>) {
    const locale = await getLocale();

    return value?.[locale];
}
