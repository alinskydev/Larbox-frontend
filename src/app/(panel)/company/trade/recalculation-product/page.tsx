import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { RecalculationProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RecalculationProductIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/recalculation-product';
    const params = await searchParams;
    const recalculations = await get<Paginated<RecalculationProduct>>(url, {
        ...params,
        'with[]': ['product', 'creator.profile'],
    });

    return (
        <>
            <PageHeader title={__('Переоценки товаров')}>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <RecordInput name="filter.product_id" url="common/record/product" urlField="value" />
                <TextInput name="filter.price.0" label="Цена от" type="number" />
                <TextInput name="filter.price.1" label="Цена до" type="number" />
                <RecordInput
                    name="filter.creator_id"
                    url="common/record/user"
                    urlField="value"
                    urlFallbackField="username"
                />
                <DateInput name="filter.created_at.0" label="Дата создания с" />
                <DateInput name="filter.created_at.1" label="Дата создания по" />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={recalculations.data}
                columns={{
                    id: (recalculation) => <TextValue value={recalculation.id} />,
                    product_id: (recalculation) => <TextValue value={recalculation.product?.full_name} />,
                    price: (recalculation) => <NumberValue value={recalculation.price} decimals={2} />,
                    creator_id: (recalculation) => (
                        <TextValue
                            value={recalculation.creator?.profile?.full_name || recalculation.creator?.username}
                        />
                    ),
                    created_at: (recalculation) => <DateTimeValue value={recalculation.created_at} />,
                }}
                actions={(recalculation) => <ResourceShowButton url={url} record={recalculation} />}
            />

            <ResourcePagination params={params} meta={recalculations.meta} />
        </>
    );
}
