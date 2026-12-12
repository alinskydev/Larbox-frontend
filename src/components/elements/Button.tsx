import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import LinkStatus from '@/components/elements/LinkStatus';

export type ButtonColor = 'primary' | 'secondary' | 'link' | 'danger';

type ButtonProps = ComponentProps<'button'> & { href?: undefined };
type Props = (ButtonProps | ComponentProps<typeof Link>) & { color?: ButtonColor };

const colors: Record<ButtonColor, string> = {
    primary: 'border-teal-700 bg-teal-700 text-white shadow-xs hover:bg-teal-800',
    secondary: 'border-gray-300 bg-white shadow-xs hover:bg-gray-50',
    link: 'border-transparent text-teal-700 hover:bg-teal-50',
    danger: 'border-transparent text-red-700 hover:bg-red-50',
};

export default function Button({ color = 'secondary', className = '', children, ...attributes }: Props): ReactNode {
    const buttonClass = `inline-block rounded-lg border align-middle px-3 py-2 font-medium text-nowrap disabled:opacity-60 ${colors[color]} ${className}`;

    if (attributes.href === undefined) {
        return (
            <button type="button" className={buttonClass} {...attributes}>
                {children}
            </button>
        );
    }

    return (
        <Link className={buttonClass} {...attributes}>
            <LinkStatus>{children}</LinkStatus>
        </Link>
    );
}
