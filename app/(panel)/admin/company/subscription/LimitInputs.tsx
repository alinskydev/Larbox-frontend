'use client';

import type { ReactNode } from 'react';
import TextInput from '@/components/inputs/TextInput';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function LimitInputs(): ReactNode {
    const { enums } = useLocale();
    const limits = Object.keys(enums.Company?.SubscriptionRecordLimit ?? {});

    return limits.map((limit) => (
        <TextInput key={limit} name={`record_limits.${limit}`} type="number" defaultValue={0} />
    ));
}
