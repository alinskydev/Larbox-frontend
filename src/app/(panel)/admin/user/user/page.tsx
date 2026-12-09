import type { ReactNode } from 'react';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import RecordInput from '@/components/inputs/RecordInput';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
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
                <TextInput name="filter.username_or_phone" />
                <TextInput name="filter.full_name" />
                <EnumSelectInput module="User" enumName="UserType" name="filter.type" emptyText="Все" />
                <RecordInput name="filter.company_id" url="common/record/company" urlField="value" />
                <SuperadminOnly>
                    <SelectInput
                        name="show.0"
                        label="Удалённые записи"
                        emptyText="Без удалённых"
                        options={{ 'with_deleted': 'Вместе с удалёнными', 'only_deleted': 'Только удалённые' }}
                    />
                </SuperadminOnly>
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={users.data}
                columns={{
                    'username': (user) => <LinkValue value={user.username} href={`mailto:${user.username}`} />,
                    'profile.full_name': (user) => <TextValue value={user.profile?.full_name.trim()} />,
                    'phone': (user) => <TextValue value={user.phone} />,
                    'type': (user) => <EnumValue value={user.type} module="User" enumName="UserType" />,
                    'company_id': (user) => <TextValue value={user.company?.name} />,
                    'created_at': (user) => <DateTimeValue value={user.created_at} />,
                }}
                actions={(user) => (
                    <SuperadminOnly>
                        {user.is_deleted ? (
                            <ResourceAction
                                method="DELETE"
                                url={`${url}/${user.id}/restore`}
                                color="link"
                                title="Восстановить"
                            >
                                <svg
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                    className="size-5"
                                >
                                    <path d="M5 2L2 5l3 3M2 5h7.5a4 4 0 0 1 0 8.5H4" />
                                </svg>
                            </ResourceAction>
                        ) : (
                            <>
                                <Button href={`/${url}/${user.id}/show`} color="link" title={__('Открыть')}>
                                    <svg
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.25"
                                        className="size-5"
                                    >
                                        <path d="M1 8q7-9 14 0q-7 9-14 0z" />
                                        <circle cx="8" cy="8" r="2" />
                                    </svg>
                                </Button>
                                <Button href={`/${url}/${user.id}/update`} color="link" title={__('Изменить')}>
                                    <svg
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.25"
                                        className="size-5"
                                    >
                                        <path d="M2 14l1-4L11 2l3 3L6 13zM9 4l3 3" />
                                    </svg>
                                </Button>
                                <ResourceAction
                                    method="DELETE"
                                    url={`${url}/${user.id}`}
                                    color="danger"
                                    title="Удалить"
                                    confirmText="Удалить запись?"
                                >
                                    <svg
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.25"
                                        className="size-5"
                                    >
                                        <path d="M2 4h12M6 4V2h4v2M3.5 4l.5 10h8l.5-10M6.5 7v4M9.5 7v4" />
                                    </svg>
                                </ResourceAction>
                            </>
                        )}
                    </SuperadminOnly>
                )}
            />

            <ResourcePagination params={params} meta={users.meta} />
        </>
    );
}
