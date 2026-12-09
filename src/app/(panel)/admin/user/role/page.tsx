import type { ReactNode } from 'react';
import SuperadminOnly from '@/components/access/SuperadminOnly';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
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
                <TextInput name="filter.name" />
                <EnumSelectInput
                    module="User"
                    enumName="UserType"
                    name="filter.type"
                    values={['admin', 'company_director']}
                    emptyText="Все"
                />
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={roles.data}
                columns={{
                    'name': (role) => <TextValue value={role.name} />,
                    'type': (role) => <EnumValue value={role.type} module="User" enumName="UserType" />,
                    'description': (role) => <LongTextValue value={role.description} />,
                    'created_at': (role) => <DateTimeValue value={role.created_at} />,
                }}
                actions={(role) => (
                    <SuperadminOnly>
                        <Button href={`/${url}/${role.id}/show`} color="link" title={__('Открыть')}>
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
                        <Button href={`/${url}/${role.id}/update`} color="link" title={__('Изменить')}>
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
                            url={`${url}/${role.id}`}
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
                    </SuperadminOnly>
                )}
            />

            <ResourcePagination params={params} meta={roles.meta} />
        </>
    );
}
