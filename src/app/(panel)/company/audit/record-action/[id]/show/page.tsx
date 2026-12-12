import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import JsonValue from '@/components/values/JsonValue';
import TextValue from '@/components/values/TextValue';
import type { RecordAction } from '@/lib/models/audit';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RecordActionShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/audit/record-action';
    const { id } = await params;
    const recordAction = await get<RecordAction>(`${url}/${id}`, { 'with[]': ['creator.profile'] });

    return (
        <>
            <PageHeader title={__('Действие №:id', { id })} backUrl={`/${url}`} />

            <FormSection title="Основное">
                <ResourceField name="type">
                    <EnumValue value={recordAction.type} module="Audit" enumName="RecordActionType" />
                </ResourceField>
                <ResourceField name="auditable_id">
                    <TextValue value={recordAction.auditable_id} />
                </ResourceField>
                <ResourceField name="creator_id">
                    <TextValue
                        value={recordAction.creator?.profile?.full_name.trim() || recordAction.creator?.username}
                    />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={recordAction.created_at} />
                </ResourceField>
            </FormSection>

            <FormSection title="Изменения">
                <ResourceField name="old_values">
                    <JsonValue value={recordAction.old_values} />
                </ResourceField>
                <ResourceField name="new_values">
                    <JsonValue value={recordAction.new_values} />
                </ResourceField>
            </FormSection>
        </>
    );
}
