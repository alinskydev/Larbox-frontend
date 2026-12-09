import type { ReactNode } from 'react';
import type { ValueProps } from '@/lib/types/props';

export type BadgeColor = 'gray' | 'green' | 'yellow' | 'red' | 'blue';

interface Props extends ValueProps<string | number> {
    color?: BadgeColor;
}

const colors: Record<BadgeColor, string> = {
    'gray': 'bg-gray-100 text-gray-700',
    'green': 'bg-green-100 text-green-800',
    'yellow': 'bg-yellow-100 text-yellow-800',
    'red': 'bg-red-100 text-red-800',
    'blue': 'bg-blue-100 text-blue-800',
};

export default function BadgeValue({ value, color = 'gray' }: Props): ReactNode {
    if (!value && value !== 0) return null;

    return (
        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[color]}`}>{value}</span>
    );
}
