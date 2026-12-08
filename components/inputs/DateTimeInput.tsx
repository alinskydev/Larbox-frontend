'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/InputWrapper';

export default function DateTimeInput({ name, label, hint, defaultValue, ...attributes }: NativeInputProps): ReactNode {
    const input = useInput<string>(name);
    const value = input.value?.replace(' ', 'T').slice(0, 16) ?? defaultValue;

    return (
        <InputWrapper name={name} label={label} hint={hint}>
            <input id={input.name} name={input.name} type="datetime-local" defaultValue={value} {...attributes} />
        </InputWrapper>
    );
}
