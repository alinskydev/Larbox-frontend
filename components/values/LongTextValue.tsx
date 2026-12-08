import type { ValueProps } from '@/types/props';

export default function LongTextValue({ value }: ValueProps<string>) {
    if (!value) return null;

    return (
        <span title={value} className="line-clamp-2 min-w-48">
            {value}
        </span>
    );
}
