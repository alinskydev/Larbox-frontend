'use client';

import type { TextareaHTMLAttributes } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/InputWrapper';

type Props = InputProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function TextareaInput({ name, label, defaultValue, ...attributes }: Props) {
    const input = useInput(name);

    return (
        <InputWrapper name={name} label={label}>
            <textarea
                id={input.name}
                name={input.name}
                rows={3}
                defaultValue={input.value ?? defaultValue}
                {...attributes}
            />
        </InputWrapper>
    );
}
