import { cookies } from 'next/headers';
import { get } from '@/utils/api';

export type Enums = Record<string, Record<string, Record<string, string>>>;

interface System {
    enums: Enums;
    translations: {
        fields: Record<string, string>;
    };
}

const emptySystem: System = { enums: {}, translations: { fields: {} } };

export async function getSystem(): Promise<System> {
    const cookieStore = await cookies();
    const isGuest = !cookieStore.has('token');

    if (isGuest) return emptySystem;

    return get<System>('common/system').catch(() => emptySystem);
}
