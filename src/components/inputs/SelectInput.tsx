'use client';

import type { ReactNode, SelectHTMLAttributes } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/particles/InputWrapper';
import { useLocale } from '@/components/providers/LocaleProvider';

export interface OptionsInputProps extends InputProps {
    options: Record<string, string>;
}

type Props = OptionsInputProps & SelectHTMLAttributes<HTMLSelectElement> & { emptyText?: string };

export default function SelectInput({
    name,
    label,
    hint,
    className,
    options,
    emptyText = 'Не выбрано',
    defaultValue = '',
    ...attributes
}: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<string | number>(name);

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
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
