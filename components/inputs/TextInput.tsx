'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/particles/InputWrapper';

export default function TextInput({ name, label, hint, defaultValue, ...attributes }: NativeInputProps): ReactNode {
    const input = useInput<string | number>(name);

    return (
        <InputWrapper name={name} label={label} hint={hint}>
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
