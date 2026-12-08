'use client';

import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/InputWrapper';

export default function DateTimeInput({ name, label, defaultValue, ...attributes }: NativeInputProps) {
    const input = useInput(name);
    const value = input.value?.replace(' ', 'T').slice(0, 16) ?? defaultValue;

    return (
        <InputWrapper name={name} label={label}>
            <input id={input.name} name={input.name} type="datetime-local" defaultValue={value} {...attributes} />
        </InputWrapper>
    );
}
