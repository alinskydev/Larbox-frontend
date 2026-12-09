import type { ReactNode } from 'react';
import type { ValueProps } from '@/lib/types/props';

export default function JsonValue({ value }: ValueProps<object>): ReactNode {
    if (!value) return null;

    return (
        <pre className="max-h-40 max-w-md overflow-auto rounded-lg bg-gray-100 p-3 text-xs">
            {JSON.stringify(value, null, 4)}
        </pre>
    );
}
