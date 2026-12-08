import type { Model } from '@/models/base';
import type { User } from '@/models/user';
import type { Image } from '@/types/image';

export interface Company extends Model {
    id: number;
    parent_id: number | null;
    creator_id: number;
    subscription_id: number;
    name: string;
    logo: Image | null;
    address: string;
    created_at: string;
    updated_at: string;

    parent?: Company | null;
    subscription?: Subscription;
    credential?: Credential;
    director?: User;
}

export interface Credential {
    telegram_chats: { name: string; chat_id: number }[];
    store?: { username: string | null; password: boolean };
}

export interface Subscription extends Model {
    id: number;
    creator_id: number;
    name: string;
    description: string | null;
    record_limits: Record<string, number>;
    created_at: string;
    updated_at: string;
}
