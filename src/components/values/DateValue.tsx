import type { ReactNode } from 'react';
import type { ValueProps } from '@/lib/types/props';
import { reverseDate } from '@/lib/utils/date';

interface Props extends ValueProps<string> {
    hasTime?: boolean;
}

export default function DateValue({ value, hasTime = false }: Props): ReactNode {
    if (!value) return null;

    const text = value.slice(0, hasTime ? 19 : 10);

    return <span className="text-nowrap">{reverseDate(text, '-', '.')}</span>;
}
