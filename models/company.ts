import type { Model } from '@/models/base';
import type { User } from '@/models/user';
import type { Image } from '@/types/image';

export interface Company extends Model {
    name: string;
    logo: Image | null;
    address: string;
    parent?: Company;
    subscription?: Subscription;
    director?: User;
}

export interface Subscription extends Model {
    name: string;
    description: string | null;
}
