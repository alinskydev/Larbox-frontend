import BadgeValue from '@/components/values/BadgeValue';
import type { ValueProps } from '@/types/props';
import { getTranslator } from '@/utils/locale';

export default async function BooleanValue({ value }: ValueProps<boolean | number>) {
    const __ = await getTranslator();

    return value ? <BadgeValue value={__('Да')} color="green" /> : <BadgeValue value={__('Нет')} />;
}
