import type { ReactNode } from 'react';
import Button from '@/components/layout/Button';
import PageHeader from '@/components/layout/PageHeader';
import ResourceFilters from '@/components/resource/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceRowActions from '@/components/resource/ResourceRowActions';
import ResourceTable, { type TableProps } from '@/components/resource/ResourceTable';
import type { Model } from '@/models/base';
import type { PageProps } from '@/types/props';
import type { Paginated } from '@/types/response';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';
import { getPermissions } from '@/utils/user';

interface Props<T> extends TableProps<T> {
    searchParams: PageProps['searchParams'];
    url: string;
    title: string;
    relations?: string[];
    filters: ReactNode;
}

export default async function ResourceIndex<T extends Model>({
    searchParams,
    url,
    title,
    relations = [],
    filters,
    columns,
    actions = (record) => <ResourceRowActions url={url} record={record} />,
}: Props<T>): Promise<ReactNode> {
    const __ = await getTranslator();
    const can = await getPermissions();

    const params = await searchParams;
    const { data, meta } = await get<Paginated<T>>(url, { ...params, 'with[]': relations });

    return (
        <>
            <PageHeader title={__(title)}>
                {can(`${url}/create`) && (
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                )}
            </PageHeader>

            <ResourceFilters url={url} params={params}>
                {filters}
            </ResourceFilters>
            <ResourceTable records={data} columns={columns} actions={actions} />
            <ResourcePagination params={params} meta={meta} />
        </>
    );
}
