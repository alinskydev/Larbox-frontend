import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import JsonValue from '@/components/values/JsonValue';
import TextValue from '@/components/values/TextValue';
import type { StoreHttpLog } from '@/lib/models/history';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';

export default async function StoreHttpLogShowPage({ params, searchParams }: PageProps): Promise<ReactNode> {
    const url = 'admin/history/store-http-log';
    const { id } = await params;
    const log = await get<StoreHttpLog>(`${url}/${id}`, { ...(await searchParams), 'with[]': ['creator.profile'] });

    return (
        <>
            <PageHeader title={log.request_path} backUrl={`/${url}`} />

            <FormSection title="Основное">
                <ResourceField name="request_path">
                    <TextValue value={log.request_path} />
                </ResourceField>
                <ResourceField name="request_path_type">
                    <TextValue value={log.request_path_type} />
                </ResourceField>
                <ResourceField name="response_status">
                    <TextValue value={log.response_status} />
                </ResourceField>
                <ResourceField name="company_id">
                    <TextValue value={log.company_id} />
                </ResourceField>
                <ResourceField name="creator_id">
                    <TextValue value={log.creator?.profile?.full_name || log.creator?.username} />
                </ResourceField>
                <ResourceField name="ip">
                    <TextValue value={log.ip} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={log.created_at} />
                </ResourceField>
            </FormSection>

            <FormSection title="Данные">
                <ResourceField name="request_body" className="col-span-full">
                    <JsonValue value={log.request_body} />
                </ResourceField>
                <ResourceField name="response_body" className="col-span-full">
                    <JsonValue value={log.response_body} />
                </ResourceField>
                <ResourceField name="additional" className="col-span-full">
                    <JsonValue value={log.additional} />
                </ResourceField>
            </FormSection>
        </>
    );
}
