'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/layout/LocaleProvider';
import BadgeValue, { type BadgeColor } from '@/components/values/BadgeValue';
import type { ValueProps } from '@/types/props';
import { dataGetText } from '@/utils/data';

interface Props extends ValueProps<string> {
    enumName: string;
    colors?: Record<string, BadgeColor>;
}

export default function EnumValue({ value, enumName, colors = {} }: Props): ReactNode {
    const { enums } = useLocale();

    if (!value) return null;

    const label = dataGetText(enums, `${enumName}.${value}`);

    return <BadgeValue value={label} color={colors[value]} />;
}
