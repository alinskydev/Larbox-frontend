import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import LinkStatus from '@/components/elements/LinkStatus';

export default function TextLink({ className = '', children, ...attributes }: ComponentProps<typeof Link>): ReactNode {
    return (
        <Link className={`block font-medium text-teal-700 hover:underline ${className}`} {...attributes}>
            <LinkStatus>{children}</LinkStatus>
        </Link>
    );
}
