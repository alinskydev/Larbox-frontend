'use client';

import { type ReactNode, useEffect, useState } from 'react';
import Button from '@/components/layout/Button';
import PageTitle from '@/components/layout/PageTitle';
import BadgeValue, { type BadgeColor } from '@/components/values/particles/BadgeValue';
import type { DebugEntry } from '@/utils/debug';

interface Props {
    loadEntries: (count: number) => Promise<DebugEntry[]>;
    clearEntries: () => Promise<void>;
}

const pageSize = 50;

const methodColors: Record<string, BadgeColor> = {
    'GET': 'gray',
    'POST': 'blue',
    'PUT': 'blue',
    'PATCH': 'blue',
    'DELETE': 'red',
};

const rowClass = 'grid grid-cols-[4rem_3rem_4.5rem_1fr_auto] items-center justify-items-start gap-3 px-4 py-3';
const codeClass = 'max-h-96 overflow-auto rounded-lg bg-gray-100 p-3 text-xs';

export default function DebugList({ loadEntries, clearEntries }: Props): ReactNode {
    const [entries, setEntries] = useState<DebugEntry[]>([]);
    const [count, setCount] = useState(pageSize);

    useEffect(() => {
        load();
        window.addEventListener('focus', load);

        return () => window.removeEventListener('focus', load);
    }, [count]);

    async function load(): Promise<void> {
        setEntries(await loadEntries(count));
    }

    async function clear(): Promise<void> {
        await clearEntries();
        setEntries([]);
        setCount(pageSize);
    }

    return (
        <main className="mx-auto max-w-7xl space-y-5 p-4 md:p-8">
            <header className="flex items-center gap-3">
                <PageTitle>Запросы к API</PageTitle>
                <Button onClick={clear}>Очистить</Button>
            </header>

            <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white shadow-xs">
                {entries.map(({ id, time, method, path, params, status, duration, response }) => (
                    <details key={id}>
                        <summary className={`${rowClass} cursor-pointer hover:bg-gray-50`}>
                            <span className="text-gray-600">{time}</span>
                            <BadgeValue value={status} color={status < 400 ? 'green' : 'red'} />
                            <BadgeValue value={method} color={methodColors[method]} />
                            <span className="wrap-anywhere">{path}</span>
                            <span className="text-gray-600">{duration} мс</span>
                        </summary>

                        <div className="grid gap-3 px-4 pb-4">
                            {params && <pre className={codeClass}>{params}</pre>}
                            <pre className={codeClass}>{response}</pre>
                        </div>
                    </details>
                ))}

                {entries.length === 0 && <p className="p-12 text-center text-gray-600">Запросов пока нет</p>}
            </div>

            {entries.length === count && <Button onClick={() => setCount(count + pageSize)}>Показать ещё</Button>}
        </main>
    );
}
