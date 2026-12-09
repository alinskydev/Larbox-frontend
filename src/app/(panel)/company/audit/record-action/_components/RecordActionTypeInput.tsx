'use client';

import type { ReactNode } from 'react';
import SelectInput from '@/components/inputs/SelectInput';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function RecordActionTypeInput({ name }: { name: string }): ReactNode {
    const { enums } = useLocale();

    return <SelectInput name={name} emptyText="Все" options={enums.Audit?.RecordActionType ?? {}} />;
}
