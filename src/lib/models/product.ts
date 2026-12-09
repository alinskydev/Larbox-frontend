import type { Model } from '@/lib/models/base';
import type { Company } from '@/lib/models/company';
import type { User } from '@/lib/models/user';

export interface Thumbs {
    original: { raw: string };
    scaleDown_100: { raw: string };
    scaleDown_500: { raw: string };
}

export type SeoMeta = Record<string, Record<string, string>[]>;

export interface Brand extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    name: string;
    slug: string;
    image: string | null;
    image_thumbs: Thumbs | [];
    seo_meta_as_array?: SeoMeta;
    created_at: string;
    updated_at: string;

    creator?: User;
    company?: Company;
}

export interface Category extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    parent_id: number | null;
    lft: number;
    rgt: number;
    name: Record<string, string>;
    slug: string;
    localized_name: string;
    full_localized_name?: string;
    seo_meta_as_array?: SeoMeta;
    created_at: string;
    updated_at: string;

    creator?: User;
    company?: Company;
    ancestors?: Category[];
    children?: Category[];
}

export interface Specification extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    name: Record<string, string>;
    description: Record<string, string | null>;
    created_at: string;
    updated_at: string;

    creator?: User;
    company?: Company;
    options?: Option[];
}

export interface Option extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    specification_id: number;
    name: Record<string, string>;
    created_at: string;
    updated_at: string;

    creator?: User;
    company?: Company;
    specification?: Specification;
}

export interface Price extends Model {
    id: number;
    company_id: number;
    product_id: number;
    price: number;
    updated_at: string;
}

export interface Product extends Model {
    id: number;
    parent_id: number | null;
    creator_id: number;
    company_id: number;
    category_id: number;
    brand_id: number;
    name: string;
    full_name: string;
    slug: string;
    description: string | null;
    barcode: string;
    image_list: string[];
    image_list_thumbs: Thumbs[];
    stock_quantity?: number;
    seo_meta_as_array?: SeoMeta;
    created_at: string;
    updated_at: string;

    parent?: Product | null;
    creator?: User;
    company?: Company;
    category?: Category;
    brand?: Brand;
    options?: Option[];
    price?: Price | null;
}
