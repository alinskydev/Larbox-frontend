import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import RecordInput from '@/components/inputs/RecordInput';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceDeleteButton from '@/components/resource/buttons/ResourceDeleteButton';
import ResourceDownloadButton from '@/components/resource/buttons/ResourceDownloadButton';
import ResourceRestoreButton from '@/components/resource/buttons/ResourceRestoreButton';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import ResourceDeletedFilter from '@/components/resource/filters/ResourceDeletedFilter';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import ImageValue from '@/components/values/ImageValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { Product } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function ProductIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/product';
    const params = await searchParams;
    const products = await get<Paginated<Product>>(url, {
        ...params,
        'with[]': ['category.ancestors', 'brand', 'price'],
    });

    return (
        <>
            <PageHeader title={__('Товары')}>
                <ResourceDownloadButton url={url} params={{ ...params, format: 'excel' }}>
                    {__('Экспорт в Excel')}
                </ResourceDownloadButton>
                <Can permission={`${url}/excel-import/process`}>
                    <Button href={`/${url}/excel-import`}>{__('Импорт из Excel')}</Button>
                </Can>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.search" label="Название или штрихкод" />
                <RecordInput name="filter.category_id" url="common/record/product_category_list" urlField="value" />
                <RecordInput name="filter.brand_id" url="common/record/product_brand" urlField="value" />
                <SelectInput
                    name="filter.parent_id"
                    label="Вариации"
                    emptyText="Вместе с вариациями"
                    options={{ none: 'Без вариаций' }}
                />
                <TextInput name="filter.price.price.0" label="Цена от" type="number" />
                <TextInput name="filter.price.price.1" label="Цена до" type="number" />
                <RecordInput
                    name="filter.creator_id"
                    url="common/record/user"
                    urlField="value"
                    urlFallbackField="username"
                />
                <DateInput name="filter.created_at.0" label="Дата создания с" />
                <DateInput name="filter.created_at.1" label="Дата создания по" />
                <ResourceDeletedFilter url={url} />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={products.data}
                columns={{
                    id: (product) => <TextValue value={product.id} />,
                    image_list: (product) => (
                        <ImageValue value={product.image_list_thumbs[0]} path="scaleDown_100.raw" />
                    ),
                    name: (product) => <TextValue value={product.full_name} />,
                    category_id: (product) => <TextValue value={product.category?.full_localized_name} />,
                    brand_id: (product) => <TextValue value={product.brand?.name} />,
                    barcode: (product) => <TextValue value={product.barcode} />,
                    price: (product) => <NumberValue value={product.price?.price} decimals={2} />,
                    created_at: (product) => <DateTimeValue value={product.created_at} />,
                }}
                actions={(product) => (
                    <>
                        <ResourceShowButton url={url} record={product} />
                        <ResourceUpdateButton url={url} record={product} />
                        <ResourceDeleteButton url={url} record={product} />
                        <ResourceRestoreButton url={url} record={product} />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={products.meta} />
        </>
    );
}
