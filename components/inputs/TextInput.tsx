'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/InputWrapper';

export default function TextInput({ name, label, defaultValue, ...attributes }: NativeInputProps): ReactNode {
    const input = useInput<string | number>(name);

    return (
        <InputWrapper name={name} label={label}>
            <input
                id={input.name}
                name={input.name}
                defaultValue={input.value ?? defaultValue}
                autoComplete="off"
                {...attributes}
            />
        </InputWrapper>
    );
}
