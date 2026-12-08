'use client';

import type { InputHTMLAttributes, ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import { useLocale } from '@/components/layout/LocaleProvider';

export interface InputProps {
    name: string;
    label?: string;
    hint?: string;
}

export type NativeInputProps = InputProps & InputHTMLAttributes<HTMLInputElement>;

interface Props extends InputProps {
    isWide?: boolean;
    children: ReactNode;
}

const errorClass = '*:border-red-700 [&>div>input]:border-red-700';

export default function InputWrapper({ name, label, hint, isWide = false, children }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<unknown>(name);
    const language = input.locale && ` (${input.locale.toUpperCase()})`;

    return (
        <div
            className={`flex flex-wrap content-start gap-1.5 ${isWide ? 'col-span-full' : ''} ${input.error ? errorClass : ''}`}
        >
            <label id={`${input.name}_label`} htmlFor={input.name} className="font-medium">
                {__(label ?? input.label)}
                {language}
            </label>
            {children}
            {hint && <span className="w-full text-gray-600">{__(hint)}</span>}
            {input.error && <span className="w-full text-red-700">{input.error}</span>}
        </div>
    );
}
