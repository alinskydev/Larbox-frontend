'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/InputWrapper';

export default function DateInput({ name, label, defaultValue, ...attributes }: NativeInputProps): ReactNode {
    const input = useInput<string>(name);
    const value = input.value?.slice(0, 10) ?? defaultValue;

    return (
        <InputWrapper name={name} label={label}>
            <input id={input.name} name={input.name} type="date" defaultValue={value} {...attributes} />
        </InputWrapper>
    );
}
