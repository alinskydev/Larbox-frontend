import BadgeValue from '@/components/values/BadgeValue';
import type { ValueProps } from '@/types/props';

export default function ListValue({ value }: ValueProps<(string | number)[]>) {
    if (!value?.length) return null;

    return (
        <div className="flex flex-wrap gap-1">
            {value.map((item) => (
                <BadgeValue key={item} value={item} />
            ))}
        </div>
    );
}
