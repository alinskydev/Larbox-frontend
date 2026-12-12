import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import TextValue from '@/components/values/TextValue';
import type { Purchase } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function PurchaseIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/purchase';
    const params = await searchParams;
    const purchases = await get<Paginated<Purchase>>(url, { ...params, 'with[]': ['stock', 'creator.profile'] });

    return (
        <>
            <PageHeader title={__('Оприходования')}>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <RecordInput name="filter.stock_id" url="common/record/stock" urlField="value" />
                <TextInput name="filter.batch_id" type="number" />
                <EnumSelectInput name="filter.status" module="Trade" enumName="PurchaseStatus" emptyText="Все" />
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
                records={purchases.data}
                columns={{
                    'id': (purchase) => <TextValue value={purchase.id} />,
                    'status': (purchase) => (
                        <EnumValue
                            value={purchase.status}
                            module="Trade"
                            enumName="PurchaseStatus"
                            colors={{ 'pending': 'yellow', 'completed': 'green', 'cancelled': 'red' }}
                        />
                    ),
                    'stock_id': (purchase) => <TextValue value={purchase.stock?.name} />,
                    'creator_id': (purchase) => (
                        <TextValue value={purchase.creator?.profile?.full_name || purchase.creator?.username} />
                    ),
                    'created_at': (purchase) => <DateTimeValue value={purchase.created_at} />,
                }}
                actions={(purchase) => (
                    <>
                        <ResourceShowButton url={url} record={purchase} />
                        {purchase.status === 'pending' && <ResourceUpdateButton url={url} record={purchase} />}
                    </>
                )}
            />

            <ResourcePagination params={params} meta={purchases.meta} />
        </>
    );
}
