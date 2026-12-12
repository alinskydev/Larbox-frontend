import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import LinkValue from '@/components/values/LinkValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { SaleProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleProductShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale-product';
    const { id } = await params;
    const product = await get<SaleProduct>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={__('Товар продажи №:id', { id })} backUrl={`/${url}`} />

            <FormSection title="Основное">
                <ResourceField name="sale_id">
                    <LinkValue value={product.sale_id} href={`/company/trade/sale/${product.sale_id}/show`} />
                </ResourceField>
                <ResourceField name="product_id">
                    <TextValue value={product.product_snapshot.full_name} />
                </ResourceField>
                <ResourceField name="barcode">
                    <TextValue value={product.product_snapshot.barcode} />
                </ResourceField>
                <ResourceField name="batch_id">
                    <TextValue value={product.batch_id} />
                </ResourceField>
                <ResourceField name="purchase_price">
                    <NumberValue value={product.purchase_price} decimals={2} />
                </ResourceField>
                <ResourceField name="sale_price">
                    <NumberValue value={product.sale_price} decimals={2} />
                </ResourceField>
                <ResourceField name="sold_quantity">
                    <NumberValue value={product.sold_quantity} decimals={2} />
                </ResourceField>
                <ResourceField name="returned_quantity">
                    <NumberValue value={product.returned_quantity} decimals={2} />
                </ResourceField>
            </FormSection>
        </>
    );
}
