'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/particles/InputWrapper';

export default function TimeInput({ name, label, hint, defaultValue, ...attributes }: NativeInputProps): ReactNode {
    const input = useInput<string>(name);
    const value = input.value?.slice(0, 5) ?? defaultValue;

    return (
        <InputWrapper name={name} label={label} hint={hint}>
            <input id={input.name} name={input.name} type="time" defaultValue={value} {...attributes} />
        </InputWrapper>
    );
}
