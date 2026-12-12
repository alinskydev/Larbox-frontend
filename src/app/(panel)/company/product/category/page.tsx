import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceDeleteButton from '@/components/resource/buttons/ResourceDeleteButton';
import ResourceRestoreButton from '@/components/resource/buttons/ResourceRestoreButton';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import ResourceDeletedFilter from '@/components/resource/filters/ResourceDeletedFilter';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import TextValue from '@/components/values/TextValue';
import type { Category } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CategoryIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/category';
    const params = await searchParams;
    const categories = await get<Paginated<Category>>(url, params);

    return (
        <>
            <PageHeader title={__('Категории')}>
                <Can permission={`${url}/tree`}>
                    <Button href={`/${url}/tree`}>{__('Дерево категорий')}</Button>
                </Can>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.name" />
                <RecordInput name="filter.parent_id" url="common/record/product_category_list" urlField="value" />
                <RecordInput
                    name="filter.creator_id"
                    url="common/record/user"
                    urlField="value"
                    urlFallbackField="username"
                />
                <ResourceDeletedFilter url={url} />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={categories.data}
                columns={{
                    id: (category) => <TextValue value={category.id} />,
                    name: (category) => <TextValue value={category.full_localized_name} />,
                    created_at: (category) => <DateTimeValue value={category.created_at} />,
                }}
                actions={(category) => (
                    <>
                        <ResourceShowButton url={url} record={category} />
                        <ResourceUpdateButton url={url} record={category} />
                        <ResourceDeleteButton url={url} record={category} />
                        <ResourceRestoreButton url={url} record={category} />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={categories.meta} />
        </>
    );
}
