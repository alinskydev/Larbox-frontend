'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import BadgeValue, { type BadgeColor } from '@/components/values/particles/BadgeValue';
import type { ValueProps } from '@/lib/types/props';

interface Props extends ValueProps<string> {
    module: string;
    enumName: string;
    colors?: Record<string, BadgeColor>;
}

export default function EnumValue({ value, module, enumName, colors = {} }: Props): ReactNode {
    const { enums } = useLocale();

    if (!value) return null;

    return <BadgeValue value={enums[module]?.[enumName]?.[value] ?? value} color={colors[value]} />;
}
