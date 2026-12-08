import type { ReactNode } from 'react';
import type { ValueProps } from '@/types/props';

export default function TextValue({ value }: ValueProps<string | number>): ReactNode {
    return value;
}
