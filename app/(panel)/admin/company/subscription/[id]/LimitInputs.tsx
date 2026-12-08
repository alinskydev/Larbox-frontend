'use client';

import type { ReactNode } from 'react';
import NumberInput from '@/components/inputs/NumberInput';
import { useLocale } from '@/components/layout/LocaleProvider';

export default function LimitInputs(): ReactNode {
    const { enums } = useLocale();
    const limits = Object.keys(enums.Company?.SubscriptionRecordLimit ?? {});

    return limits.map((limit) => <NumberInput key={limit} name={`record_limits.${limit}`} defaultValue={0} />);
}
