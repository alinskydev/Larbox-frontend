import type { ReactNode } from 'react';
import BadgeValue from '@/components/values/particles/BadgeValue';
import type { ValueProps } from '@/lib/types/props';
import { getTranslator } from '@/lib/utils/locale';

export default async function BooleanValue({ value }: ValueProps<boolean | number>): Promise<ReactNode> {
    const __ = await getTranslator();

    if (value === null || value === undefined) return null;

    return value ? <BadgeValue value={__('Да')} color="green" /> : <BadgeValue value={__('Нет')} color="red" />;
}
