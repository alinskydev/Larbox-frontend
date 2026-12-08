import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

export default function TextLink({ className = '', ...attributes }: ComponentProps<typeof Link>): ReactNode {
    return <Link className={`block font-medium text-teal-700 hover:underline ${className}`} {...attributes} />;
}
