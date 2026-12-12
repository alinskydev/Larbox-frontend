import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateTimeInput from '@/components/inputs/DateTimeInput';
import RecordInput from '@/components/inputs/RecordInput';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import TextValue from '@/components/values/TextValue';
import type { StoreHttpLog } from '@/lib/models/history';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function StoreHttpLogIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/history/store-http-log';
    const params = await searchParams;
    const [logs, dictionary] = await Promise.all([
        get<Paginated<StoreHttpLog>>(url, { ...params, 'with[]': ['creator.profile'] }),
        get<{ enums: { request_paths: { store: Record<string, string> } } }>('admin/history/dictionary'),
    ]);

    return (
        <>
            <PageHeader title={__('Запросы к Store')} />

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <SelectInput
                    name="filter.request_path"
                    emptyText="Все"
                    options={dictionary.enums.request_paths.store}
                />
                <TextInput name="filter.response_status" type="number" />
                <RecordInput name="filter.company_id" url="common/record/company" urlField="value" />
                <RecordInput
                    name="filter.creator_id"
                    url="common/record/user"
                    urlField="value"
                    urlFallbackField="username"
                />
                <DateTimeInput name="filter.created_at.0" label="Дата создания с" />
                <DateTimeInput name="filter.created_at.1" label="Дата создания по" />
                <TextInput name="filter.product_create___name" label="Название товара" />
                <TextInput name="filter.product_create___brand_name" label="Название бренда" />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={logs.data}
                columns={{
                    id: (log) => <TextValue value={log.id} />,
                    request_path: (log) => <TextValue value={log.request_path} />,
                    response_status: (log) => <TextValue value={log.response_status} />,
                    company_id: (log) => <TextValue value={log.company_id} />,
                    creator_id: (log) => <TextValue value={log.creator?.profile?.full_name || log.creator?.username} />,
                    ip: (log) => <TextValue value={log.ip} />,
                    created_at: (log) => <DateTimeValue value={log.created_at} />,
                }}
                actions={(log) => (
                    <ResourceShowButton
                        url={url}
                        record={log}
                        params={{ 'filter.created_at.0': log.created_at, 'filter.created_at.1': log.created_at }}
                        isSuperadminOnly
                    />
                )}
            />

            <ResourcePagination params={params} meta={logs.meta} />
        </>
    );
}
