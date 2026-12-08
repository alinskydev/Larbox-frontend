import { cache } from 'react';
import { get } from '@/utils/api';

export interface System {
    enums: Record<string, Record<string, Record<string, string>>>;
    translations: {
        fields: Record<string, string>;
    };
}

export const getSystem: () => Promise<System> = cache(() => get<System>('common/system'));
