import type { ReactNode } from 'react';

interface Props {
    name: string;
    value: string | number;
    text: string;
    isDisabled?: boolean;
    onRemove: () => void;
}

export default function Chip({ name, value, text, isDisabled = false, onRemove }: Props): ReactNode {
    return (
        <button
            type="button"
            className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 enabled:hover:bg-teal-100"
            disabled={isDisabled}
            onClick={onRemove}
        >
            <input type="hidden" name={name} value={value} disabled={isDisabled} />
            {text} ×
        </button>
    );
}
