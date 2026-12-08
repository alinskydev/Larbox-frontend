'use client';

import { type ChangeEvent, type ReactNode, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/particles/InputWrapper';

export default function PhoneInput({
    name,
    label,
    hint,
    className,
    defaultValue = '',
    ...attributes
}: NativeInputProps): ReactNode {
    const input = useInput<string>(name);
    const [text, setText] = useState(applyMask(String(input.value ?? defaultValue)));

    function change({ target }: ChangeEvent<HTMLInputElement>): void {
        const textBeforeCursor = target.value.slice(0, target.selectionEnd ?? undefined);
        const cursor = applyMask(textBeforeCursor).length;

        target.value = applyMask(target.value);
        target.setSelectionRange(cursor, cursor);
        setText(target.value);
    }

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <div className="relative w-full">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-600">
                    +998
                </span>
                <input
                    id={input.name}
                    type="tel"
                    value={text}
                    pattern="[0-9]{2} [0-9]{3} [0-9]{2} [0-9]{2}"
                    placeholder="__ ___ __ __"
                    title="+998 __ ___ __ __"
                    autoComplete="off"
                    className="pl-13"
                    onChange={change}
                    {...attributes}
                />
                <input
                    type="hidden"
                    name={input.name}
                    value={text && `998${text.replaceAll(' ', '')}`}
                    disabled={attributes.disabled}
                />
            </div>
        </InputWrapper>
    );
}

function applyMask(text: string): string {
    const digits = text
        .replace(/[^0-9]/g, '')
        .replace(/^998(?=[0-9]{9})/, '')
        .slice(0, 9);

    return digits.replace(/^(..)(.{0,3})(.{0,2})(.{0,2})$/, '$1 $2 $3 $4').trim();
}
