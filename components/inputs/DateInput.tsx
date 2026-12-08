'use client';

import { type ChangeEvent, type ReactNode, useRef, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import InputWrapper, { type NativeInputProps } from '@/components/inputs/particles/InputWrapper';
import { useLocale } from '@/components/layout/LocaleProvider';

type Props = NativeInputProps & { hasTime?: boolean };

const datePattern = '(0[1-9]|[12][0-9]|3[01])[.](0[1-9]|1[0-2])[.][0-9]{4}';
const timePattern = '([01][0-9]|2[0-3]):[0-5][0-9]';

export default function DateInput({
    name,
    label,
    hint,
    defaultValue = '',
    hasTime = false,
    ...attributes
}: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<string>(name);
    const picker = useRef<HTMLInputElement>(null);

    const format = hasTime ? 'ДД.ММ.ГГГГ ЧЧ:мм' : 'ДД.ММ.ГГГГ';
    const initialValue = String(input.value ?? defaultValue).slice(0, format.length);

    const [text, setText] = useState(reverseDate(initialValue, '-', '.'));

    const value = reverseDate(text, '.', '-');
    const isComplete = text.length === format.length;

    function change({ target }: ChangeEvent<HTMLInputElement>): void {
        const isErasing = text.startsWith(target.value);
        const isCursorAtEnd = target.selectionEnd === target.value.length;

        setText(isCursorAtEnd && !isErasing ? applyFormat(target.value, format) : target.value);
    }

    function pick({ target }: ChangeEvent<HTMLInputElement>): void {
        setText(reverseDate(target.value.replace('T', ' '), '-', '.'));
    }

    return (
        <InputWrapper name={name} label={label} hint={hint}>
            <div className="relative w-full">
                <input
                    ref={picker}
                    type={hasTime ? 'datetime-local' : 'date'}
                    value={isComplete ? value.replace(' ', 'T') : ''}
                    tabIndex={-1}
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0"
                    onChange={pick}
                />
                <input
                    id={input.name}
                    value={text}
                    pattern={hasTime ? `${datePattern} ${timePattern}` : datePattern}
                    placeholder={__(format)}
                    title={__(format)}
                    inputMode="numeric"
                    autoComplete="off"
                    className="relative pr-10"
                    onChange={change}
                    {...attributes}
                />
                <input type="hidden" name={input.name} value={value} disabled={attributes.disabled} />

                <button
                    type="button"
                    title={__('Открыть календарь')}
                    disabled={attributes.disabled}
                    className="absolute inset-y-0 right-0 px-3 text-gray-600 enabled:hover:text-gray-900"
                    onClick={() => picker.current?.showPicker()}
                >
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
                        <path d="M2 3.5h12v10.5H2zM2 7h12M5 1.5v3M11 1.5v3" />
                    </svg>
                </button>
            </div>
        </InputWrapper>
    );
}

function reverseDate(text: string, from: string, to: string): string {
    const [date = '', ...time] = text.split(' ');

    return [date.split(from).reverse().join(to), ...time].join(' ');
}

function applyFormat(text: string, format: string): string {
    const digits = text.replace(/(?<![0-9])[0-9](?=[^0-9])/g, '0$&').replace(/[^0-9]/g, '');
    let result = '';

    for (const digit of digits) {
        if (result.length === format.length) break;

        const separator = format.charAt(result.length);

        if ('.: '.includes(separator)) result += separator;
        result += digit;
    }

    return result;
}
