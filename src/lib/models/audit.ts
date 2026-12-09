import type { Model } from '@/lib/models/base';
import type { User } from '@/lib/models/user';

export interface RecordAction extends Model {
    id: number;
    creator_id: number | null;
    company_id: number;
    auditable_id: number;
    type: string;
    old_values?: object;
    new_values?: object;
    created_at: string;

    creator?: User | null;
}
