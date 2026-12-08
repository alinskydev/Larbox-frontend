import type { ReactNode } from 'react';
import type { ValueProps } from '@/types/props';

export default function LongTextValue({ value }: ValueProps<string>): ReactNode {
    if (!value) return null;

    return (
        <span title={value} className="line-clamp-2 min-w-48">
            {value}
        </span>
    );
}
