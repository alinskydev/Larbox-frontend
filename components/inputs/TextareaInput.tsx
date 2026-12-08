'use client';

import type { ReactNode, TextareaHTMLAttributes } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type InputProps } from '@/components/inputs/particles/InputWrapper';

type Props = InputProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function TextareaInput({ name, label, hint, className, defaultValue, ...attributes }: Props): ReactNode {
    const input = useInput<string>(name);

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <textarea
                id={input.name}
                name={input.name}
                rows={5}
                defaultValue={input.value ?? defaultValue}
                {...attributes}
            />
        </InputWrapper>
    );
}
