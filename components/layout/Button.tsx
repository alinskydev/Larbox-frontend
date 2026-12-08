import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonColor = 'primary' | 'secondary' | 'link' | 'danger';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    href?: string;
    color?: ButtonColor;
}

const colors: Record<ButtonColor, string> = {
    'primary': 'border-teal-700 bg-teal-700 text-white shadow-xs hover:bg-teal-800',
    'secondary': 'border-gray-300 bg-white shadow-xs hover:bg-gray-50',
    'link': 'border-transparent text-teal-700 hover:bg-teal-50',
    'danger': 'border-transparent text-red-700 hover:bg-red-50',
};

export default function Button({ href, color = 'secondary', children, ...attributes }: Props): ReactNode {
    const className = `inline-block rounded-lg border px-3 py-2 font-medium text-nowrap disabled:opacity-60 ${colors[color]}`;

    if (href) {
        return (
            <Link href={href} className={className}>
                {children}
            </Link>
        );
    }

    return (
        <button className={className} {...attributes}>
            {children}
        </button>
    );
}
