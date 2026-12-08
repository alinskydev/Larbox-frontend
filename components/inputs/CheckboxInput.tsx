'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/particles/InputWrapper';

export default function CheckboxInput({
    name,
    label,
    hint,
    defaultChecked = false,
    className = 'my-0.5 size-4',
    ...attributes
}: NativeInputProps): ReactNode {
    const input = useInput<boolean | number>(name);

    return (
        <InputWrapper name={name} label={label} hint={hint}>
            <input type="hidden" name={input.name} value="0" disabled={attributes.disabled} />
            <input
                id={input.name}
                name={input.name}
                type="checkbox"
                value="1"
                defaultChecked={Boolean(input.value ?? defaultChecked)}
                className={`order-first ${className}`}
                {...attributes}
            />
        </InputWrapper>
    );
}
