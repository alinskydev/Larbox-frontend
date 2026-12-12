import type { Model } from '@/lib/models/base';
import type { User } from '@/lib/models/user';

export interface StoreHttpLog extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    request_path: string;
    request_path_type: string;
    request_body: object;
    response_body: object;
    response_status: number;
    additional: object;
    ip: string | null;
    created_at: string;

    creator?: User;
}
