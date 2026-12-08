'use client';

import type { ReactNode } from 'react';
import { useInput } from '@/components/form/FormScope';

interface Props {
    name: string;
    defaultValue?: string | number;
}

export default function HiddenInput({ name, defaultValue }: Props): ReactNode {
    const input = useInput<string | number>(name);
    const value = input.value ?? defaultValue;

    return value !== undefined && <input type="hidden" name={input.name} value={value} />;
}
