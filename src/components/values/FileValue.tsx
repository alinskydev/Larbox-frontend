'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import LinkValue from '@/components/values/LinkValue';
import type { ValueProps } from '@/lib/types/props';

interface Props extends ValueProps<string> {
    number?: number;
}

export default function FileValue({ value, number }: Props): ReactNode {
    const { __ } = useLocale();
    const text = number ? __('Ссылка №:number', { number }) : __('Ссылка');

    if (!value) return null;

    return <LinkValue value={text} href={value} target="_blank" />;
}
