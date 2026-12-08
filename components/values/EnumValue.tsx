import type { ReactNode } from 'react';
import BadgeValue, { type BadgeColor } from '@/components/values/BadgeValue';
import type { ValueProps } from '@/types/props';
import { dataGetText } from '@/utils/data';
import { getSystem } from '@/utils/system';

interface Props extends ValueProps<string> {
    enumName: string;
    colors?: Record<string, BadgeColor>;
}

export default async function EnumValue({ value, enumName, colors = {} }: Props): Promise<ReactNode> {
    const { enums } = await getSystem();

    if (!value) return null;

    const label = dataGetText(enums, `${enumName}.${value}`);

    return <BadgeValue value={label} color={colors[value]} />;
}
