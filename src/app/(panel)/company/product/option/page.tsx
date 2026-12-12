import type { ReactNode } from 'react';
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
import LocalizedValue from '@/components/values/LocalizedValue';
import TextValue from '@/components/values/TextValue';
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
            <PageHeader title={__('Опции')} />

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.name" />
                <RecordInput
                    name="filter.specification_id"
                    url="common/record/product_specification"
                    urlField="value"
                />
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
                records={options.data}
                columns={{
                    id: (option) => <TextValue value={option.id} />,
                    name: (option) => <LocalizedValue value={option.name} />,
                    specification_id: (option) => <LocalizedValue value={option.specification?.name} />,
                    created_at: (option) => <DateTimeValue value={option.created_at} />,
                }}
                actions={(option) => <ResourceShowButton url={url} record={option} />}
            />

            <ResourcePagination params={params} meta={options.meta} />
        </>
    );
}
