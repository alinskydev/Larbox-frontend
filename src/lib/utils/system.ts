import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { tokenCookie } from '@/lib/config/app';
import { request } from '@/lib/utils/api';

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
    const isGuest = !cookieStore.get(tokenCookie.name)?.value;

    if (isGuest) return emptySystem;

    const { ok, status, data } = await request<System>('GET', 'common/system');

    if (ok) return data;

    if (status === 401) redirect('/common/auth/login');

    return { ...emptySystem, isFailed: true };
}
