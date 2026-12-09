import { cookies } from 'next/headers';
import { request } from '@/utils/api';

export type Enums = Record<string, Record<string, Record<string, string>>>;

interface System {
    enums: Enums;
    translations: {
        fields: Record<string, string>;
    };
    isFailed?: boolean;
}

export async function getSystem(): Promise<System> {
    const emptySystem: System = { enums: {}, translations: { fields: {} } };
    const cookieStore = await cookies();
    const isGuest = !cookieStore.has('token');

    if (isGuest) return emptySystem;

    const { ok, status, data } = await request<System>('GET', 'common/system');

    if (ok) return data;

    return { ...emptySystem, isFailed: status !== 401 };
}
