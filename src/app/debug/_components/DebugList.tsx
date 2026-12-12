'use client';

import { type ReactNode, useEffect, useState } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import BadgeValue, { type BadgeColor } from '@/components/values/particles/BadgeValue';
import type { DebugEntry } from '@/lib/utils/debug';

interface Props {
    loadEntries: (count: number) => Promise<DebugEntry[]>;
    clearEntries: () => Promise<void>;
}

const methodColors: Record<string, BadgeColor> = {
    'GET': 'gray',
    'POST': 'blue',
    'PUT': 'blue',
    'PATCH': 'blue',
    'DELETE': 'red',
};

export default function DebugList({ loadEntries, clearEntries }: Props): ReactNode {
    const pageSize = 50;
    const rowClass = 'grid grid-cols-[4rem_3rem_4.5rem_1fr_auto] items-center justify-items-start gap-3 px-4 py-3';
    const systemClass = 'bg-teal-50 font-medium';
    const { __ } = useLocale();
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
            <PageHeader title={__('Запросы к API')}>
                <Button onClick={clear}>{__('Очистить')}</Button>
            </PageHeader>

            <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white shadow-xs">
                {entries.map((entry) => (
                    <details key={entry.id}>
                        <summary
                            className={`${rowClass} cursor-pointer hover:bg-gray-50 ${entry.path === 'common/system' ? systemClass : ''}`}
                        >
                            <span className="text-gray-600">{entry.time}</span>
                            <BadgeValue value={entry.status} color={entry.status < 400 ? 'green' : 'red'} />
                            <BadgeValue value={entry.method} color={methodColors[entry.method]} />
                            <span className="wrap-anywhere">{entry.path}</span>
                            <span className="text-gray-600">{__(':duration мс', { duration: entry.duration })}</span>
                        </summary>

                        <div className="grid gap-3 px-4 pb-4">
                            <DebugBlock title="Заголовки запроса" text={entry.requestHeaders} />
                            <DebugBlock title="Параметры" text={entry.params} />
                            <DebugBlock title="Заголовки ответа" text={entry.responseHeaders} />
                            <DebugBlock title="Ответ" text={entry.response} />
                        </div>
                    </details>
                ))}

                {entries.length === 0 && <p className="p-12 text-center text-gray-600">{__('Запросов пока нет')}</p>}
            </div>

            {entries.length === count && (
                <Button onClick={() => setCount(count + pageSize)}>{__('Показать ещё')}</Button>
            )}
        </main>
    );
}

function DebugBlock({ title, text }: { title: string; text: string }): ReactNode {
    const { __ } = useLocale();

    if (!text) return null;

    return (
        <div className="min-w-0 space-y-1">
            <p className="text-gray-600">{__(title)}</p>
            <pre className="max-h-96 overflow-auto rounded-lg bg-gray-100 p-3 text-xs">{text}</pre>
        </div>
    );
}
