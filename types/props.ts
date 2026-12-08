import type { Params } from '@/utils/data';

export interface PageProps {
    params: Promise<{ id: string }>;
    searchParams: Promise<Params>;
}

export interface ValueProps<T> {
    value?: T | null;
}
