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
import LinkValue from '@/components/values/LinkValue';
import TextValue from '@/components/values/TextValue';
import type { User } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function EmployeeIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/user/employee';
    const params = await searchParams;
    const employees = await get<Paginated<User>>(url, { ...params, 'with[]': ['profile', 'company'] });

    return (
        <>
            <PageHeader title={__('Сотрудники')}>
                <Can permission={`${url}/create`}>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </Can>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.username_or_phone" />
                <TextInput name="filter.full_name" />
                <RecordInput name="filter.company_id" url="common/record/company" urlField="value" />
                <RecordInput
                    name="filter.roles.id"
                    url="common/record/user_role"
                    urlField="value"
                    params={{ 'filter.type': 'company_employee' }}
                    isMultiple
                />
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
                records={employees.data}
                columns={{
                    id: (employee) => <TextValue value={employee.id} />,
                    username: (employee) => (
                        <LinkValue value={employee.username} href={`mailto:${employee.username}`} />
                    ),
                    'profile.full_name': (employee) => <TextValue value={employee.profile?.full_name} />,
                    'profile.position': (employee) => <TextValue value={employee.profile?.position} />,
                    phone: (employee) => <LinkValue value={employee.phone} href={`tel:+${employee.phone}`} />,
                    company_id: (employee) => <TextValue value={employee.company?.name} />,
                    created_at: (employee) => <DateTimeValue value={employee.created_at} />,
                }}
                actions={(employee) => (
                    <>
                        <ResourceShowButton url={url} record={employee} />
                        <ResourceUpdateButton url={url} record={employee} />
                        <ResourceDeleteButton url={url} record={employee} />
                        <ResourceRestoreButton url={url} record={employee} />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={employees.meta} />
        </>
    );
}
