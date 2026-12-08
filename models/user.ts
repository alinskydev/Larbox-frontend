import type { Model } from '@/models/base';

export interface User extends Model {
    username: string;
}

export interface CurrentUser extends User {
    all_role_routes: Record<string, string>;
}
