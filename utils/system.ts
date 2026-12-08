import { cache } from 'react';
import { get } from '@/utils/api';

interface System {
    enums: {
        Company: {
            SubscriptionRecordLimit: Record<string, string>;
        };
    };
    translations: {
        fields: Record<string, string>;
    };
}

export const getSystem = cache(() => get<System>('common/system'));
