import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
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
import ImagesValue from '@/components/values/ImagesValue';
import TextValue from '@/components/values/TextValue';
import type { Brand } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { toArray } from '@/lib/utils/data';
import { getTranslator } from '@/lib/utils/locale';

export default async function BrandIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/brand';
    const params = await searchParams;
    const brands = await get<Paginated<Brand>>(url, params);

    return (
        <>
            <PageHeader title={__('Бренды')}>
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
                <ResourceDeletedFilter url={url} />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={brands.data}
                columns={{
                    id: (brand) => <TextValue value={brand.id} />,
                    image: (brand) => <ImagesValue value={toArray(brand.image_thumbs)} path="scaleDown_100.raw" />,
                    name: (brand) => <TextValue value={brand.name} />,
                    created_at: (brand) => <DateTimeValue value={brand.created_at} />,
                }}
                actions={(brand) => (
                    <>
                        <ResourceShowButton url={url} record={brand} />
                        <ResourceUpdateButton url={url} record={brand} />
                        <ResourceDeleteButton url={url} record={brand} />
                        <ResourceRestoreButton url={url} record={brand} />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={brands.meta} />
        </>
    );
}
