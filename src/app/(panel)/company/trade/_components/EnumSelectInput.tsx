'use client';

import type { ReactNode } from 'react';
import type { InputProps } from '@/components/inputs/particles/InputWrapper';
import SelectInput from '@/components/inputs/SelectInput';
import { useLocale } from '@/components/providers/LocaleProvider';

interface Props extends InputProps {
    module: string;
    enumName: string;
    emptyText?: string;
}

export default function EnumSelectInput({ module, enumName, ...props }: Props): ReactNode {
    const { enums } = useLocale();

    return <SelectInput options={enums[module]?.[enumName] ?? {}} {...props} />;
}
