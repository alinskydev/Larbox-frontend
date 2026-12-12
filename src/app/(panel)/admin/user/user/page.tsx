import type { ReactNode } from 'react';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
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
import EnumValue from '@/components/values/EnumValue';
import LinkValue from '@/components/values/LinkValue';
import TextValue from '@/components/values/TextValue';
import type { User } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function UserIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/user';
    const params = await searchParams;
    const users = await get<Paginated<User>>(url, { ...params, 'with[]': ['profile', 'company'] });

    return (
        <>
            <PageHeader title={__('Пользователи')}>
                <SuperadminOnly>
                    <Button href="/admin/user/notification/create">{__('Отправить уведомление')}</Button>
                    <Button href={`/${url}/create`} color="primary">
                        {__('Добавить')}
                    </Button>
                </SuperadminOnly>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.username_or_phone" />
                <TextInput name="filter.full_name" />
                <EnumSelectInput module="User" enumName="UserType" name="filter.type" emptyText="Все" />
                <RecordInput name="filter.company_id" url="common/record/company" urlField="value" />
                <RecordInput name="filter.roles.id" url="common/record/user_role" urlField="value" isMultiple />
                <RecordInput
                    name="filter.responsible_companies.id"
                    url="common/record/company"
                    urlField="value"
                    isMultiple
                />
                <RecordInput
                    name="filter.creator_id"
                    url="common/record/user"
                    urlField="value"
                    urlFallbackField="username"
                />
                <ResourceDeletedFilter url={url} isSuperadminOnly />
                <Button type="submit">{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={users.data}
                columns={{
                    id: (user) => <TextValue value={user.id} />,
                    username: (user) => <LinkValue value={user.username} href={`mailto:${user.username}`} />,
                    'profile.full_name': (user) => <TextValue value={user.profile?.full_name} />,
                    phone: (user) => <LinkValue value={user.phone} href={`tel:+${user.phone}`} />,
                    type: (user) => <EnumValue value={user.type} module="User" enumName="UserType" />,
                    company_id: (user) => <TextValue value={user.company?.name} />,
                    created_at: (user) => <DateTimeValue value={user.created_at} />,
                }}
                actions={(user) => (
                    <>
                        <ResourceShowButton url={url} record={user} isSuperadminOnly />
                        <ResourceUpdateButton url={url} record={user} isSuperadminOnly />
                        <ResourceDeleteButton url={url} record={user} isSuperadminOnly />
                        <ResourceRestoreButton url={url} record={user} isSuperadminOnly />
                    </>
                )}
            />

            <ResourcePagination params={params} meta={users.meta} />
        </>
    );
}
