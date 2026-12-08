import { notFound } from 'next/navigation';
import DebugList from '@/components/debug/DebugList';
import { entries } from '@/utils/debug';

async function loadEntries(count: number) {
    'use server';

    return entries.slice(0, count);
}

async function clearEntries() {
    'use server';

    entries.length = 0;
}

export default function DebugPage() {
    if (process.env.NODE_ENV !== 'development') notFound();

    return <DebugList loadEntries={loadEntries} clearEntries={clearEntries} />;
}
