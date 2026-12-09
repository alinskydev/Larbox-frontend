import type { Params } from '@/lib/utils/query';

export interface PageProps {
    params: Promise<{ id: string }>;
    searchParams: Promise<Params>;
}

export interface ValueProps<T> {
    value?: T | null;
}
