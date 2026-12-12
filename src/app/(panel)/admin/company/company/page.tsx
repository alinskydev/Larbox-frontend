import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import RecordInput from '@/components/inputs/RecordInput';
import SelectInput from '@/components/inputs/SelectInput';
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
import ImageValue from '@/components/values/ImageValue';
import LinkValue from '@/components/values/LinkValue';
import TextValue from '@/components/values/TextValue';
import type { Company } from '@/lib/models/company';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CompanyIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/company';
    const params = await searchParams;
    const companies = await get<Paginated<Company>>(url, {
        ...params,
        'with[]': ['parent', 'subscription', 'director.profile'],
    });

    return (
        <>
            <PageHeader title={__('Компании')}>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.name" />
                <RecordInput name="filter.parent_id" url="common/record/company" urlField="value" />
                <SelectInput
                    name="filter.is_root"
                    label="Головные и дочерние"
                    emptyText="Все"
                    options={{ '0': 'Только дочерние', '1': 'Только головные' }}
                />
                <RecordInput name="filter.subscription_id" url="common/record/company_subscription" urlField="value" />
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
                records={companies.data}
                columns={{
                    id: (company) => <TextValue value={company.id} />,
                    logo: (company) => <ImageValue value={company.logo} />,
                    name: (company) => <TextValue value={company.name} />,
                    parent_id: (company) => <TextValue value={company.parent?.name} />,
                    subscription_id: (company) => <TextValue value={company.subscription?.name} />,
                    'director.username': ({ director }) => (
                        <LinkValue value={director?.username} href={`mailto:${director?.username}`} />
                    ),
                    created_at: (company) => <DateTimeValue value={company.created_at} />,
                }}
                actions={(company) => (
                    <>
                        <ResourceShowButton url={url} record={company} />
                        <ResourceUpdateButton url={url} record={company} />
                        <ResourceDeleteButton url={url} record={company} />
                        <ResourceRestoreButton url={url} record={company} />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={companies.meta} />
        </>
    );
}
