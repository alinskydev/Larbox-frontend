'use client';

import type { ComponentProps, ReactNode } from 'react';
import SelectInput from '@/components/inputs/SelectInput';
import { useLocale } from '@/components/providers/LocaleProvider';

type Props = Omit<ComponentProps<typeof SelectInput>, 'options'> & {
    module: string;
    enumName: string;
    values?: string[];
};

export default function EnumSelectInput({ module, enumName, values, ...attributes }: Props): ReactNode {
    const { enums } = useLocale();
    const labels = Object.entries(enums[module]?.[enumName] ?? {});
    const options = Object.fromEntries(labels.filter(([value]) => !values || values.includes(value)));

    return <SelectInput options={options} {...attributes} />;
}
