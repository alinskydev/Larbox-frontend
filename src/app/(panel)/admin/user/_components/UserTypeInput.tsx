'use client';

import type { ComponentProps, ReactNode } from 'react';
import SelectInput from '@/components/inputs/SelectInput';
import { useLocale } from '@/components/providers/LocaleProvider';

type Props = Omit<ComponentProps<typeof SelectInput>, 'options'> & { types?: string[] };

export default function UserTypeInput({ types, ...attributes }: Props): ReactNode {
    const { enums } = useLocale();
    const labels = Object.entries(enums.User?.UserType ?? {});
    const options = Object.fromEntries(labels.filter(([type]) => !types || types.includes(type)));

    return <SelectInput options={options} {...attributes} />;
}
