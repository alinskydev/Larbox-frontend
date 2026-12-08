import type { ReactNode } from 'react';
import LinkValue from '@/components/values/LinkValue';
import type { ValueProps } from '@/types/props';

export default function FileValue({ value }: ValueProps<string>): ReactNode {
    if (!value) return null;

    const name = decodeURIComponent(value.slice(value.lastIndexOf('/') + 1));

    return <LinkValue value={name} href={value} target="_blank" />;
}
