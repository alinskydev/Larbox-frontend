import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import TextValue from '@/components/values/TextValue';
import type { Sale } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale';
    const params = await searchParams;
    const sales = await get<Paginated<Sale>>(url, { ...params, 'with[]': ['stock', 'creator.profile'] });

    return (
        <>
            <PageHeader title={__('Продажи')}>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <RecordInput name="filter.stock_id" url="common/record/stock" urlField="value" />
                <EnumSelectInput name="filter.status" module="Trade" enumName="SaleStatus" emptyText="Все" />
                <RecordInput
                    name="filter.creator_id"
                    url="common/record/user"
                    urlField="value"
                    urlFallbackField="username"
                />
                <DateInput name="filter.created_at.0" label="Дата создания с" />
                <DateInput name="filter.created_at.1" label="Дата создания по" />
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={sales.data}
                columns={{
                    'id': (sale) => <TextValue value={sale.id} />,
                    'status': (sale) => (
                        <EnumValue
                            value={sale.status}
                            module="Trade"
                            enumName="SaleStatus"
                            colors={{ 'completed': 'green', 'partially_cancelled': 'yellow', 'fully_cancelled': 'red' }}
                        />
                    ),
                    'stock_id': (sale) => <TextValue value={sale.stock?.name} />,
                    'creator_id': (sale) => (
                        <TextValue value={sale.creator?.profile?.full_name || sale.creator?.username} />
                    ),
                    'created_at': (sale) => <DateTimeValue value={sale.created_at} />,
                }}
                actions={(sale) => <ResourceShowButton url={url} record={sale} />}
            />

            <ResourcePagination params={params} meta={sales.meta} />
        </>
    );
}
