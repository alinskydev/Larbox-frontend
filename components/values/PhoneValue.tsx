import type { ReactNode } from 'react';
import LinkValue from '@/components/values/LinkValue';
import type { ValueProps } from '@/types/props';

export default function PhoneValue({ value }: ValueProps<string>): ReactNode {
    return <LinkValue value={value} href={`tel:+${value}`} />;
}
