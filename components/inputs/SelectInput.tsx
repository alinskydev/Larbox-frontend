'use client';

import type { ReactNode, SelectHTMLAttributes } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper from '@/components/inputs/InputWrapper';
import type { OptionsInputProps } from '@/components/inputs/OptionsInput';
import { useLocale } from '@/components/layout/LocaleProvider';

type Props = OptionsInputProps & SelectHTMLAttributes<HTMLSelectElement> & { emptyText?: string };

export default function SelectInput({
    name,
    label,
    options,
    emptyText = 'Не выбрано',
    defaultValue = '',
    ...attributes
}: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<string | number>(name);

    return (
        <InputWrapper name={name} label={label}>
            <select id={input.name} name={input.name} defaultValue={input.value ?? defaultValue} {...attributes}>
                <option value="">{__(emptyText)}</option>
                {Object.entries(options).map(([value, text]) => (
                    <option key={value} value={value}>
                        {__(text)}
                    </option>
                ))}
            </select>
        </InputWrapper>
    );
}
