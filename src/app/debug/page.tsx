import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import DebugList from '@/app/debug/_components/DebugList';
import { clearEntries, type DebugEntry, getEntries } from '@/lib/utils/debug';

export default function DebugPage(): ReactNode {
    if (process.env.NODE_ENV !== 'development') notFound();

    return <DebugList loadEntries={loadEntries} clearEntries={removeEntries} />;
}

async function loadEntries(count: number): Promise<DebugEntry[]> {
    'use server';

    return getEntries().slice(0, count);
}

async function removeEntries(): Promise<void> {
    'use server';

    clearEntries();
}
