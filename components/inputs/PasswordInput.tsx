'use client';

import { type ReactNode, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/particles/InputWrapper';
import { useLocale } from '@/components/providers/LocaleProvider';

export default function PasswordInput({
    name,
    label,
    hint,
    className,
    defaultValue,
    ...attributes
}: NativeInputProps): ReactNode {
    const { __ } = useLocale();
    const input = useInput<string>(name);
    const [isVisible, setIsVisible] = useState(false);

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <div className="relative w-full">
                <input
                    id={input.name}
                    name={input.name}
                    type={isVisible ? 'text' : 'password'}
                    defaultValue={input.value ?? defaultValue}
                    autoComplete="new-password"
                    data-skip-empty
                    className="pr-10 [&::-ms-reveal]:hidden"
                    {...attributes}
                />

                <button
                    type="button"
                    title={__(isVisible ? 'Скрыть пароль' : 'Показать пароль')}
                    disabled={attributes.disabled}
                    className="absolute inset-y-0 right-0 px-3 text-gray-600 enabled:hover:text-gray-900"
                    onClick={() => setIsVisible(!isVisible)}
                >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
                        <path d="M1 8q7-9 14 0q-7 9-14 0z" />
                        <circle cx="8" cy="8" r="2" />
                        {isVisible && <path d="M2 14L14 2" />}
                    </svg>
                </button>
            </div>
        </InputWrapper>
    );
}
