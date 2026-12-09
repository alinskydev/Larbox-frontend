import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { StockProduct } from '@/lib/models/stock';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function StockProductShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/stock/product';
    const { id } = await params;
    const product = await get<StockProduct>(`${url}/${id}`, { 'with[]': ['stock', 'product'] });

    return (
        <>
            <PageHeader title={__('Остаток №:id', { id })} backUrl={`/${url}`} />

            <FormSection title="Основное">
                <ResourceField name="stock_id">
                    <TextValue value={product.stock?.name} />
                </ResourceField>
                <ResourceField name="product_id">
                    <TextValue value={product.product?.full_name} />
                </ResourceField>
                <ResourceField name="batch_id">
                    <TextValue value={product.batch_id} />
                </ResourceField>
                <ResourceField name="purchase_price">
                    <NumberValue value={product.purchase_price} decimals={2} />
                </ResourceField>
                <ResourceField name="quantity">
                    <NumberValue value={product.quantity} decimals={2} />
                </ResourceField>
            </FormSection>
        </>
    );
}
