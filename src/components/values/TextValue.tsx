import type { ReactNode } from 'react';
import type { ValueProps } from '@/lib/types/props';

export default function TextValue({ value }: ValueProps<string | number>): ReactNode {
    if (!value && value !== 0) return null;

    return <span className="whitespace-pre-wrap">{value}</span>;
}
