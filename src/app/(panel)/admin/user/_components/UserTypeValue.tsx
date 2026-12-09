'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import TextValue from '@/components/values/TextValue';
import type { ValueProps } from '@/lib/types/props';

export default function UserTypeValue({ value }: ValueProps<string>): ReactNode {
    const { enums } = useLocale();

    if (!value) return null;

    return <TextValue value={enums.User?.UserType?.[value] ?? value} />;
}
