import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceField from '@/components/resource/ResourceField';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { Sale, SaleProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleShowPage({ params, searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale';
    const productUrl = 'company/trade/sale-product';
    const { id } = await params;
    const productParams = await searchParams;
    const [sale, products] = await Promise.all([
        get<Sale>(`${url}/${id}`, { 'with[]': ['stock', 'creator.profile'] }),
        get<Paginated<SaleProduct>>(productUrl, { ...productParams, 'filter.sale_id': id }),
    ]);

    return (
        <>
            <PageHeader title={__('Продажа №:id', { id })} backUrl={`/${url}`}>
                <Can permission="company/trade/sale-transaction/index">
                    <Button href={`/company/trade/sale-transaction?filter.sale_id=${id}`}>{__('Транзакции')}</Button>
                </Can>
                <Can permission={`${url}/return`}>
                    <Button href={`/${url}/${id}/return`} color="primary">
                        {__('Возврат')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="status">
                    <EnumValue
                        value={sale.status}
                        module="Trade"
                        enumName="SaleStatus"
                        colors={{ 'completed': 'green', 'partially_cancelled': 'yellow', 'fully_cancelled': 'red' }}
                    />
                </ResourceField>
                <ResourceField name="stock_id">
                    <TextValue value={sale.stock?.name} />
                </ResourceField>
                <ResourceField name="creator_id">
                    <TextValue value={sale.creator?.username} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={sale.created_at} />
                </ResourceField>
                <ResourceField name="updated_at">
                    <DateTimeValue value={sale.updated_at} />
                </ResourceField>
            </FormSection>

            <h2 className="text-base font-semibold">{__('Товары')}</h2>

            <ResourceTable
                records={products.data}
                columns={{
                    'product_id': (product) => <TextValue value={product.product_snapshot.name} />,
                    'sale_price': (product) => <NumberValue value={product.sale_price} decimals={2} />,
                    'sold_quantity': (product) => <NumberValue value={product.sold_quantity} decimals={2} />,
                    'returned_quantity': (product) => <NumberValue value={product.returned_quantity} decimals={2} />,
                }}
                actions={(product) => <ResourceShowButton url={productUrl} record={product} />}
            />

            <ResourcePagination params={productParams} meta={products.meta} />
        </>
    );
}
