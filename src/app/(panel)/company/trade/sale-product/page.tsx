import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import LinkValue from '@/components/values/LinkValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { SaleProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleProductIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale-product';
    const params = await searchParams;
    const products = await get<Paginated<SaleProduct>>(url, params);

    return (
        <>
            <PageHeader title={__('Товары продаж')} />

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.sale_id" type="number" />
                <TextInput name="filter.batch_id" type="number" />
                <RecordInput name="filter.product_id" url="common/record/product" urlField="value" />
                <TextInput name="filter.purchase_price.0" label="Цена закупки от" type="number" />
                <TextInput name="filter.purchase_price.1" label="Цена закупки до" type="number" />
                <TextInput name="filter.sale_price.0" label="Цена продажи от" type="number" />
                <TextInput name="filter.sale_price.1" label="Цена продажи до" type="number" />
                <TextInput name="filter.sold_quantity.0" label="Продано от" type="number" />
                <TextInput name="filter.sold_quantity.1" label="Продано до" type="number" />
                <TextInput name="filter.returned_quantity.0" label="Возвращено от" type="number" />
                <TextInput name="filter.returned_quantity.1" label="Возвращено до" type="number" />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={products.data}
                columns={{
                    id: (product) => <TextValue value={product.id} />,
                    sale_id: (product) => (
                        <LinkValue value={product.sale_id} href={`/company/trade/sale/${product.sale_id}/show`} />
                    ),
                    product_id: (product) => <TextValue value={product.product_snapshot.full_name} />,
                    purchase_price: (product) => <NumberValue value={product.purchase_price} decimals={2} />,
                    sale_price: (product) => <NumberValue value={product.sale_price} decimals={2} />,
                    sold_quantity: (product) => <NumberValue value={product.sold_quantity} decimals={2} />,
                    returned_quantity: (product) => <NumberValue value={product.returned_quantity} decimals={2} />,
                }}
                actions={(product) => <ResourceShowButton url={url} record={product} />}
            />

            <ResourcePagination params={params} meta={products.meta} />
        </>
    );
}
