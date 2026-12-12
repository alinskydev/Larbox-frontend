import Link from 'next/link';
import type { ReactNode } from 'react';
import LinkStatus from '@/components/elements/LinkStatus';
import type { ValueProps } from '@/lib/types/props';

interface Props extends ValueProps<string | number> {
    href: string;
    target?: string;
}

export default function LinkValue({ value, href, target }: Props): ReactNode {
    if (!value) return null;

    return (
        <Link href={href} target={target} className="text-teal-700 hover:underline">
            <LinkStatus>{value}</LinkStatus>
        </Link>
    );
}
