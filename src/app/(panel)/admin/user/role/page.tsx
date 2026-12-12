import type { ReactNode } from 'react';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceDeleteButton from '@/components/resource/buttons/ResourceDeleteButton';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceUpdateButton from '@/components/resource/buttons/ResourceUpdateButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import LongTextValue from '@/components/values/LongTextValue';
import TextValue from '@/components/values/TextValue';
import type { Role } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RoleIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/role';
    const params = await searchParams;
    const roles = await get<Paginated<Role>>(url, params);

    return (
        <>
            <PageHeader title={__('Роли')}>
                <SuperadminOnly>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </SuperadminOnly>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.name" />
                <EnumSelectInput
                    module="User"
                    enumName="UserType"
                    name="filter.type"
                    values={['admin', 'company_director']}
                    emptyText="Все"
                />
                <RecordInput
                    name="filter.creator_id"
                    url="common/record/user"
                    urlField="value"
                    urlFallbackField="username"
                />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={roles.data}
                columns={{
                    id: (role) => <TextValue value={role.id} />,
                    name: (role) => <TextValue value={role.name} />,
                    type: (role) => <EnumValue value={role.type} module="User" enumName="UserType" />,
                    description: (role) => <LongTextValue value={role.description} />,
                    created_at: (role) => <DateTimeValue value={role.created_at} />,
                }}
                actions={(role) => (
                    <>
                        <ResourceShowButton url={url} record={role} isSuperadminOnly />
                        <ResourceUpdateButton url={url} record={role} isSuperadminOnly />
                        <ResourceDeleteButton url={url} record={role} isSuperadminOnly />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={roles.meta} />
        </>
    );
}
