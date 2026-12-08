import type { ReactNode } from 'react';
import NumberValue from '@/components/values/NumberValue';
import type { ValueProps } from '@/types/props';

export default function MoneyValue({ value }: ValueProps<string | number>): ReactNode {
    return <NumberValue value={value} decimals={2} />;
}
