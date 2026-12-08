'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import type { InputProps } from '@/components/inputs/InputWrapper';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';
import { useLocale } from '@/components/layout/LocaleProvider';
import { languages } from '@/config/app';

interface Props extends InputProps {
    isMultiline?: boolean;
}

export default function LocalizedInput({ name, label, isMultiline = false }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<unknown>(name);

    const text = __(label ?? input.label);
    const LanguageInput = isMultiline ? TextareaInput : TextInput;

    return Object.keys(languages).map((code) => (
        <LanguageInput key={code} name={`${name}.${code}`} label={`${text} (${code.toUpperCase()})`} />
    ));
}
