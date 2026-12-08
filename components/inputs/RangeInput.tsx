'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/InputWrapper';
import { useLocale } from '@/components/layout/LocaleProvider';

interface Props extends InputProps {
    type: 'date' | 'number';
}

export default function RangeInput({ name, label, type }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<unknown>(name);
    const from = useInput<string | number>(`${name}.0`);
    const to = useInput<string | number>(`${name}.1`);

    return (
        <InputWrapper name={name} label={label}>
            <div
                id={input.name}
                role="group"
                aria-labelledby={`${input.name}_label`}
                className="flex w-full flex-wrap gap-1.5 *:min-w-32 *:flex-1"
            >
                {Object.entries({ 'От': from, 'До': to }).map(([text, bound]) => (
                    <input
                        key={text}
                        name={bound.name}
                        type={type}
                        step="any"
                        defaultValue={bound.value ?? ''}
                        placeholder={__(text)}
                        title={__(text)}
                    />
                ))}
            </div>
        </InputWrapper>
    );
}
