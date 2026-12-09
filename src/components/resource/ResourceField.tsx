import type { ReactNode } from 'react';
import FieldLabel from '@/components/elements/FieldLabel';

interface Props {
    name: string;
    className?: string;
    children: ReactNode;
}

export default function ResourceField({ name, className = '', children }: Props): ReactNode {
    return (
        <div className={`min-w-0 space-y-1.5 ${className}`}>
            <div className="text-gray-600">
                <FieldLabel name={name} />
            </div>
            <div className="wrap-anywhere empty:before:content-['—']">{children}</div>
        </div>
    );
}
