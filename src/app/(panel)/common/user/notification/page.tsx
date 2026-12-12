import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceAction from '@/components/resource/buttons/ResourceAction';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import BooleanValue from '@/components/values/BooleanValue';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import LongTextValue from '@/components/values/LongTextValue';
import type { Notification } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function NotificationIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'common/user/notification';
    const params = await searchParams;
    const notifications = await get<Paginated<Notification>>(url, params);

    return (
        <>
            <PageHeader title={__('Уведомления')}>
                <ResourceAction method="PATCH" url={`${url}/mark-all-seen`}>
                    {__('Прочитать все')}
                </ResourceAction>
            </PageHeader>

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <EnumSelectInput module="User" enumName="NotificationType" name="filter.type" emptyText="Все" />
                <SelectInput name="filter.is_seen" emptyText="Все" options={{ '0': 'Нет', '1': 'Да' }} />
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={notifications.data}
                columns={{
                    'created_at': (notification) => <DateTimeValue value={notification.created_at} />,
                    'type': (notification) => (
                        <EnumValue value={notification.type} module="User" enumName="NotificationType" />
                    ),
                    'text': (notification) => <LongTextValue value={notification.text} />,
                    'is_seen': (notification) => <BooleanValue value={notification.is_seen} />,
                }}
                actions={(notification) => (
                    <Button href={`/${url}/${notification.id}/show`} color="link" title={__('Открыть')}>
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
                )}
            />

            <ResourcePagination params={params} meta={notifications.meta} />
        </>
    );
}
