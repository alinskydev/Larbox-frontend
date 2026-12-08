import type { ReactNode } from 'react';
import LinkValue from '@/components/values/LinkValue';
import type { ValueProps } from '@/types/props';

export default function EmailValue({ value }: ValueProps<string>): ReactNode {
    return <LinkValue value={value} href={`mailto:${value}`} />;
}
