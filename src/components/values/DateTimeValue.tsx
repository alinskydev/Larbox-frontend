import type { ReactNode } from 'react';
import DateValue from '@/components/values/DateValue';
import type { ValueProps } from '@/lib/types/props';

export default function DateTimeValue({ value }: ValueProps<string>): ReactNode {
    return <DateValue value={value} hasTime />;
}
