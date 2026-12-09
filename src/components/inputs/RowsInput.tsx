'use client';

import { type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import Button from '@/components/elements/Button';
import FormScope, { useInput } from '@/components/form/FormScope';
import { useLocale } from '@/components/providers/LocaleProvider';
import { toArray } from '@/lib/utils/data';

interface Props {
    name: string;
    className?: string;
    children: ReactNode;
}

export default function RowsInput({ name, className = '', children }: Props): ReactNode {
    const steps: Record<string, number> = { 'ArrowDown': 1, 'ArrowUp': -1 };
    const { __ } = useLocale();
    const input = useInput<object[]>(name);
    const [rows, setRows] = useState(toArray(input.value).map((record, key) => ({ key, record })));
    const [draggedKey, setDraggedKey] = useState<number | null>(null);
    const list = useRef<HTMLDivElement>(null);

    function add(): void {
        setRows([...rows, { key: Date.now(), record: {} }]);
    }

    function remove(key: number): void {
        setRows(rows.filter((row) => row.key !== key));
    }

    function move(from: number, to: number): void {
        const row = rows[from];

        if (row && rows[to] && from !== to) setRows(rows.toSpliced(from, 1).toSpliced(to, 0, row));
    }

    function press(event: KeyboardEvent<HTMLButtonElement>, index: number): void {
        const step = steps[event.key];

        if (!step) return;

        event.preventDefault();
        move(index, index + step);
    }

    function startDrag(event: PointerEvent<HTMLButtonElement>, key: number): void {
        if (event.button !== 0) return;

        list.current?.setPointerCapture(event.pointerId);
        setDraggedKey(key);
    }

    function drag({ currentTarget, clientY }: PointerEvent<HTMLDivElement>): void {
        if (draggedKey === null) return;

        const from = rows.findIndex(({ key }) => key === draggedKey);
        const rowsAbove = Array.from(currentTarget.children).filter((row, index) => {
            const { top, height } = row.getBoundingClientRect();

            return index !== from && top + height / 2 < clientY;
        });

        move(from, rowsAbove.length);
    }

    return (
        <div id={input.name} className={`col-span-full space-y-4 ${className}`}>
            <div
                ref={list}
                className={`space-y-4 empty:hidden ${draggedKey === null ? '' : 'cursor-grabbing select-none'}`}
                onPointerMove={drag}
                onLostPointerCapture={() => setDraggedKey(null)}
            >
                {rows.map(({ key, record }, index) => (
                    <div
                        key={key}
                        className={`flex flex-wrap items-end gap-2 ${key === draggedKey ? 'opacity-50' : ''}`}
                    >
                        <button
                            type="button"
                            title={__('Перетащите или нажмите ↑ ↓')}
                            className="cursor-grab touch-none rounded-lg px-1 py-3 text-gray-600 hover:text-gray-900 disabled:pointer-events-none disabled:opacity-60"
                            onPointerDown={(event) => startDrag(event, key)}
                            onKeyDown={(event) => press(event, index)}
                        >
                            <svg viewBox="0 0 16 16" fill="currentColor" className="size-4">
                                <path d="M4 2h3v3H4zM9 2h3v3H9zM4 6.5h3v3H4zM9 6.5h3v3H9zM4 11h3v3H4zM9 11h3v3H9z" />
                            </svg>
                        </button>

                        <div className="grid min-w-48 flex-1 gap-4 sm:grid-cols-2">
                            <FormScope record={record} prefix={`${input.name}.${index}.`} locale="">
                                {children}
                            </FormScope>
                        </div>

                        <Button type="button" onClick={() => remove(key)}>
                            {__('Убрать')}
                        </Button>
                    </div>
                ))}
            </div>

            <Button type="button" onClick={add}>
                {__('Добавить')}
            </Button>

            {input.error && <p className="text-red-700">{input.error}</p>}
        </div>
    );
}
