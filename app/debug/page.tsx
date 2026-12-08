import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import DebugList from '@/components/debug/DebugList';
import { type DebugEntry, entries } from '@/utils/debug';

async function loadEntries(count: number): Promise<DebugEntry[]> {
    'use server';

    return entries.slice(0, count);
}

async function clearEntries(): Promise<void> {
    'use server';

    entries.length = 0;
}

export default function DebugPage(): ReactNode {
    if (process.env.NODE_ENV !== 'development') notFound();

    return <DebugList loadEntries={loadEntries} clearEntries={clearEntries} />;
}
