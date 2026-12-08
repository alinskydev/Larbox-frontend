'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/particles/InputWrapper';

type Props = NativeInputProps & { inputClass?: string };

export default function CheckboxInput({
    name,
    label,
    hint,
    className,
    defaultChecked = false,
    inputClass = 'my-0.5 size-4',
    ...attributes
}: Props): ReactNode {
    const input = useInput<boolean | number>(name);

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <input type="hidden" name={input.name} value="0" disabled={attributes.disabled} />
            <input
                id={input.name}
                name={input.name}
                type="checkbox"
                value="1"
                defaultChecked={Boolean(input.value ?? defaultChecked)}
                className={`order-first ${inputClass}`}
                {...attributes}
            />
        </InputWrapper>
    );
}
