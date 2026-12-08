import type { Params } from '@/utils/query';

export interface PageProps {
    params: Promise<{ id: string }>;
    searchParams: Promise<Params>;
}

export interface ValueProps<T> {
    value?: T | null;
}
