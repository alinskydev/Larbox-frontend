import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceDeleteButton from '@/components/resource/buttons/ResourceDeleteButton';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import LocalizedValue from '@/components/values/LocalizedValue';
import type { Option } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function OptionIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/option';
    const params = await searchParams;
    const options = await get<Paginated<Option>>(url, { ...params, 'with[]': ['specification'] });

    return (
        <>
            <PageHeader title={__('Опции')}>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.name" />
                <RecordInput
                    name="filter.specification_id"
                    url="common/record/product_specification"
                    urlField="value"
                />
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={options.data}
                columns={{
                    'name': (option) => <LocalizedValue value={option.name} />,
                    'specification_id': (option) => <LocalizedValue value={option.specification?.name} />,
                    'created_at': (option) => <DateTimeValue value={option.created_at} />,
                }}
                actions={(option) => (
                    <>
                        <ResourceShowButton url={url} record={option} />
                        <ResourceUpdateButton url={url} record={option} />
                        <ResourceDeleteButton url={url} record={option} />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={options.meta} />
        </>
    );
}
