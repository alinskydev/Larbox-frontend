'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/InputWrapper';
import { useLocale } from '@/components/layout/LocaleProvider';
import { toArray } from '@/utils/data';

export interface OptionsInputProps extends InputProps {
    options: Record<string, string>;
}

interface Props extends OptionsInputProps {
    type: 'radio' | 'checkbox';
}

export default function OptionsInput({ name, label, options, type }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<string | number | (string | number)[]>(name);

    const inputName = type === 'radio' ? input.name : `${input.name}[]`;
    const selected = toArray(input.value).map(String);

    return (
        <InputWrapper name={name} label={label}>
            <div
                id={input.name}
                role="group"
                aria-labelledby={`${input.name}_label`}
                className="flex w-full flex-wrap gap-x-5 gap-y-2 py-1"
            >
                {Object.entries(options).map(([value, text]) => (
                    <label key={value} className="flex gap-1.5">
                        <input
                            type={type}
                            name={inputName}
                            value={value}
                            defaultChecked={selected.includes(value)}
                            className="my-0.5 size-4"
                        />
                        {__(text)}
                    </label>
                ))}
            </div>
        </InputWrapper>
    );
}
