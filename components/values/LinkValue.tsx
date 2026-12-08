import Link from 'next/link';
import type { ValueProps } from '@/types/props';

interface Props extends ValueProps<string | number> {
    href: string;
    target?: string;
}

export default function LinkValue({ value, href, target }: Props) {
    if (!value) return null;

    return (
        <Link href={href} target={target} className="text-teal-700 hover:underline">
            {value}
        </Link>
    );
}
