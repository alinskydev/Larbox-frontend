'use client';

import type { InputHTMLAttributes, ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import { useLocale } from '@/components/layout/LocaleProvider';

export interface InputProps {
    name: string;
    label?: string;
}

export type NativeInputProps = InputProps & InputHTMLAttributes<HTMLInputElement>;

interface Props extends InputProps {
    children: ReactNode;
}

export default function InputWrapper({ name, label, children }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<unknown>(name);

    return (
        <div className={`flex flex-wrap content-start gap-1.5 ${input.error ? '*:border-red-700' : ''}`}>
            <label id={`${input.name}_label`} htmlFor={input.name} className="font-medium">
                {__(label ?? input.label)}
            </label>
            {children}
            {input.error && <span className="w-full text-red-700">{input.error}</span>}
        </div>
    );
}
