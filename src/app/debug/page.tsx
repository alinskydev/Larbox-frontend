import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import DebugList from '@/app/debug/_components/DebugList';
import { type DebugEntry, entries } from '@/lib/utils/debug';

export default function DebugPage(): ReactNode {
    if (process.env.NODE_ENV !== 'development') notFound();

    return <DebugList loadEntries={loadEntries} clearEntries={clearEntries} />;
}

async function loadEntries(count: number): Promise<DebugEntry[]> {
    'use server';

    return entries.slice(0, count);
}

async function clearEntries(): Promise<void> {
    'use server';

    entries.length = 0;
}
