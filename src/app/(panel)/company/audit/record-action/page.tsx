import type { ReactNode } from 'react';
import RecordActionTypeInput from '@/app/(panel)/company/audit/record-action/_components/RecordActionTypeInput';
import RecordActionTypeValue from '@/app/(panel)/company/audit/record-action/_components/RecordActionTypeValue';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import TextValue from '@/components/values/TextValue';
import type { RecordAction } from '@/lib/models/audit';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RecordActionIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/audit/record-action';
    const params = await searchParams;
    const recordActions = await get<Paginated<RecordAction>>(url, { ...params, 'with[]': ['creator.profile'] });

    return (
        <>
            <PageHeader title={__('Журнал действий')} />

            <ResourceFilters params={params}>
                <SelectInput
                    name="filter.auditable_type"
                    emptyText="Все"
                    options={{ 'product': 'Товар', 'product_specification': 'Характеристика', 'user': 'Пользователь' }}
                />
                <TextInput name="filter.auditable_id" type="number" />
                <RecordActionTypeInput name="filter.type" />
                <DateInput name="filter.created_at.0" label="Дата от" />
                <DateInput name="filter.created_at.1" label="Дата до" />
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={recordActions.data}
                columns={{
                    'type': (recordAction) => <RecordActionTypeValue value={recordAction.type} />,
                    'auditable_id': (recordAction) => <TextValue value={recordAction.auditable_id} />,
                    'creator_id': (recordAction) => <TextValue value={recordAction.creator?.profile?.full_name} />,
                    'created_at': (recordAction) => <DateTimeValue value={recordAction.created_at} />,
                }}
                actions={(recordAction) => <ResourceShowButton url={url} record={recordAction} />}
            />

            <ResourcePagination params={params} meta={recordActions.meta} />
        </>
    );
}
