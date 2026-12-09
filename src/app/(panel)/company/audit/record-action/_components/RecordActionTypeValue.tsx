'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import BadgeValue from '@/components/values/particles/BadgeValue';
import type { ValueProps } from '@/lib/types/props';

export default function RecordActionTypeValue({ value }: ValueProps<string>): ReactNode {
    const { enums } = useLocale();

    if (!value) return null;

    return <BadgeValue value={enums.Audit?.RecordActionType?.[value] ?? value} />;
}
