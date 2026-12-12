import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceDeleteButton from '@/components/resource/buttons/ResourceDeleteButton';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import LongTextValue from '@/components/values/LongTextValue';
import TextValue from '@/components/values/TextValue';
import type { Subscription } from '@/lib/models/company';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SubscriptionIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/subscription';
    const params = await searchParams;
    const subscriptions = await get<Paginated<Subscription>>(url, params);

    return (
        <>
            <PageHeader title={__('Уровни подписки')}>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.name" />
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
                records={subscriptions.data}
                columns={{
                    id: (subscription) => <TextValue value={subscription.id} />,
                    name: (subscription) => <TextValue value={subscription.name} />,
                    description: (subscription) => <LongTextValue value={subscription.description} />,
                    created_at: (subscription) => <DateTimeValue value={subscription.created_at} />,
                }}
                actions={(subscription) => (
                    <>
                        <ResourceShowButton url={url} record={subscription} />
                        <ResourceUpdateButton url={url} record={subscription} />
                        <ResourceDeleteButton url={url} record={subscription} />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={subscriptions.meta} />
        </>
    );
}
