import type { Model } from '@/lib/models/base';
import type { Image } from '@/lib/types/image';

export interface Language extends Model {
    id: number;
    name: string;
    code: string;
    image: Image | null;
    is_active: boolean;
    is_main: boolean;
    created_at: string;
    updated_at: string;
}

export interface Settings {
    admin_email: string;
    favicon: string | null;
    logo: string | null;
    project_name: string;
}
