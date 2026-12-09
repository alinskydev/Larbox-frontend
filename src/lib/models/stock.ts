import type { Model } from '@/lib/models/base';
import type { Company } from '@/lib/models/company';
import type { Product } from '@/lib/models/product';
import type { User } from '@/lib/models/user';

export interface Stock extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    name: string;
    product_quantity?: string;
    created_at: string;
    updated_at: string;

    creator?: User;
    company?: Company;
}

export interface Batch extends Model {
    id: number;
    company_id: number;
    stock_id: number;
    created_at: string;
}

export interface StockProduct extends Model {
    id: number;
    company_id: number;
    stock_id: number;
    batch_id: number;
    product_id: number;
    purchase_price: number;
    quantity: number;

    company?: Company;
    stock?: Stock;
    batch?: Batch;
    product?: Product;
}
