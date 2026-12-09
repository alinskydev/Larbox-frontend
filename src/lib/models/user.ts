import type { Model } from '@/lib/models/base';
import type { Company } from '@/lib/models/company';

export interface User extends Model {
    id: number;
    creator_id: number;
    company_id: number | null;
    type: string;
    username: string;
    phone: string | null;
    is_excel_import_running: boolean;
    created_at: string;
    updated_at: string;

    profile?: Profile;
    roles?: Role[];
    company?: Company | null;
    responsible_companies?: Company[];
}

export interface Profile extends Model {
    first_name: string | null;
    last_name: string | null;
    position: string | null;
    full_name: string;
}

export interface Role extends Model {
    id: number;
    creator_id: number;
    company_id: number | null;
    type: string;
    name: string;
    description: string | null;
    routes: string[];
    created_at: string;
    updated_at: string;
}

export interface RouteTree {
    [name: string]: string | RouteTree;
}

export interface Notification extends Model {
    id: number;
    type: string;
    params: Record<string, unknown>;
    is_seen: boolean;
    text: string;
    created_at: string;
}

export interface CurrentUser extends User {
    all_role_routes: Record<string, string>;
}
