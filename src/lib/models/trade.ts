import type { Model } from '@/lib/models/base';
import type { Company } from '@/lib/models/company';
import type { Product } from '@/lib/models/product';
import type { Batch, Stock } from '@/lib/models/stock';
import type { User } from '@/lib/models/user';

export interface Purchase extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    stock_id: number;
    batch_id: number | null;
    status: string;
    created_at: string;
    updated_at: string;

    creator?: User;
    company?: Company;
    stock?: Stock;
    batch?: Batch | null;
    products?: PurchaseProduct[];
}

export interface PurchaseProduct extends Model {
    id: number;
    company_id: number;
    purchase_id: number;
    product_id: number;
    purchase_price: number;
    sale_price: number;
    quantity: number;

    company?: Company;
    purchase?: Purchase;
    product?: Product;
}

export interface RecalculationProduct extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    product_id: number;
    price: number;
    created_at: string;

    creator?: User;
    company?: Company;
    product?: Product;
}

export interface Sale extends Model {
    id: number;
    creator_id: number;
    company_id: number;
    stock_id: number;
    status: string;
    created_at: string;
    updated_at: string;

    creator?: User;
    company?: Company;
    stock?: Stock;
    products?: SaleProduct[];
}

export interface SaleProduct extends Model {
    id: number;
    company_id: number;
    sale_id: number;
    batch_id: number;
    product_id: number;
    purchase_price: number;
    sale_price: number;
    sold_quantity: number;
    returned_quantity: number;
    product_snapshot: { id: number; name: string; full_name: string; barcode: string };

    company?: Company;
    sale?: Sale;
    batch?: Batch;
    product?: Product;
}

export interface SaleTransaction extends Model {
    id: number;
    company_id: number;
    sale_id: number;
    type: string;
    payment_type: string;
    amount: number;
    created_at: string;
    updated_at: string;

    company?: Company;
    sale?: Sale;
}
