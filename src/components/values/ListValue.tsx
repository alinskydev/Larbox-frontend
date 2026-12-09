import type { ReactNode } from 'react';
import BadgeValue from '@/components/values/particles/BadgeValue';
import type { ValueProps } from '@/lib/types/props';

export default function ListValue({ value }: ValueProps<(string | number)[]>): ReactNode {
    if (!value?.length) return null;

    return (
        <div className="flex flex-wrap gap-1">
            {value.map((item) => (
                <BadgeValue key={item} value={item} />
            ))}
        </div>
    );
}
