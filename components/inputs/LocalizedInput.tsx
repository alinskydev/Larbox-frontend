'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';
import type { InputProps } from '@/components/inputs/particles/InputWrapper';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextEditorInput from '@/components/inputs/TextEditorInput';
import TextInput from '@/components/inputs/TextInput';
import { useLocale } from '@/components/layout/LocaleProvider';
import { languages } from '@/config/app';

interface Props extends InputProps {
    isMultiline?: boolean;
    isHtml?: boolean;
}

export default function LocalizedInput({ name, label, hint, isMultiline = false, isHtml = false }: Props): ReactNode {
    const { __ } = useLocale();
    const input = useInput<unknown>(name);

    const text = __(label ?? input.label);
    const PlainInput = isMultiline ? TextareaInput : TextInput;
    const LanguageInput = isHtml ? TextEditorInput : PlainInput;

    return Object.keys(languages).map((code) => (
        <LanguageInput key={code} name={`${name}.${code}`} label={`${text} (${code.toUpperCase()})`} hint={hint} />
    ));
}
