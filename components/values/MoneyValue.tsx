import NumberValue from '@/components/values/NumberValue';
import type { ValueProps } from '@/types/props';

export default function MoneyValue({ value }: ValueProps<string | number>) {
    return <NumberValue value={value} decimals={2} />;
}
