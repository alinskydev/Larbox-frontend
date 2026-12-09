'use client';

import { type KeyboardEvent, type ReactNode, useState } from 'react';
import { useInput } from '@/components/form/FormScope';
import Chip from '@/components/inputs/particles/Chip';
import InputWrapper, { type InputProps } from '@/components/inputs/particles/InputWrapper';
import { useLocale } from '@/components/providers/LocaleProvider';
import { toArray } from '@/lib/utils/data';

export default function TagsInput({ name, label, hint, className }: InputProps): ReactNode {
    const { __ } = useLocale();
    const input = useInput<string | string[]>(name);
    const [tags, setTags] = useState(toArray(input.value));

    function add(event: KeyboardEvent<HTMLInputElement>): void {
        if (event.key !== 'Enter') return;

        event.preventDefault();
        const tag = event.currentTarget.value.trim();

        if (tag && !tags.includes(tag)) setTags([...tags, tag]);
        event.currentTarget.value = '';
    }

    function remove(tag: string): void {
        setTags(tags.filter((item) => item !== tag));
    }

    return (
        <InputWrapper name={name} label={label} hint={hint} className={className}>
            <input
                id={input.name}
                placeholder={__('Введите текст и нажмите Enter')}
                autoComplete="off"
                onKeyDown={add}
            />

            <div className="flex w-full flex-wrap gap-1.5 empty:hidden">
                {tags.map((tag) => (
                    <Chip key={tag} name={`${input.name}[]`} value={tag} text={tag} onRemove={() => remove(tag)} />
                ))}
            </div>
        </InputWrapper>
    );
}
