import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import LinkValue from '@/components/values/LinkValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { PurchaseProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function PurchaseProductShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/purchase-product';
    const { id } = await params;
    const product = await get<PurchaseProduct>(`${url}/${id}`, { 'with[]': ['product'] });

    return (
        <>
            <PageHeader title={__('Товар оприходования №:id', { id })} backUrl={`/${url}`} />

            <FormSection title="Основное">
                <ResourceField name="purchase_id">
                    <LinkValue
                        value={product.purchase_id}
                        href={`/company/trade/purchase/${product.purchase_id}/show`}
                    />
                </ResourceField>
                <ResourceField name="product_id">
                    <TextValue value={product.product?.full_name} />
                </ResourceField>
                <ResourceField name="quantity">
                    <NumberValue value={product.quantity} decimals={2} />
                </ResourceField>
                <ResourceField name="purchase_price">
                    <NumberValue value={product.purchase_price} decimals={2} />
                </ResourceField>
                <ResourceField name="sale_price">
                    <NumberValue value={product.sale_price} decimals={2} />
                </ResourceField>
            </FormSection>
        </>
    );
}
