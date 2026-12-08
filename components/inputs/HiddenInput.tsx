'use client';

import { useInput } from '@/components/form/FormScope';

interface Props {
    name: string;
    defaultValue?: string | number;
}

export default function HiddenInput({ name, defaultValue }: Props) {
    const input = useInput<string | number>(name);
    const value = input.value ?? defaultValue;

    return value !== undefined && <input type="hidden" name={input.name} value={value} />;
}
