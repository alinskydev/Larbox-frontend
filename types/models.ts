import type { Image } from '@/types/image';

export interface Model {
    id: number;
    created_at: string;
    updated_at: string;
    is_deleted?: boolean;
}

export interface User extends Model {
    username: string;
}

export interface Profile extends User {
    all_role_routes: Record<string, string>;
}

export interface Subscription extends Model {
    name: string;
    description: string | null;
}

export interface Company extends Model {
    name: string;
    logo: Image | null;
    address: string;
    parent?: Company;
    subscription?: Subscription;
    director?: User;
}
