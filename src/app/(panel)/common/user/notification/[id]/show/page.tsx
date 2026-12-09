import type { ReactNode } from 'react';
import NotificationTypeValue from '@/app/(panel)/common/user/notification/_components/NotificationTypeValue';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceDownloadButton from '@/components/resource/buttons/ResourceDownloadButton';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import TextValue from '@/components/values/TextValue';
import type { Notification } from '@/lib/models/user';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function NotificationShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'common/user/notification';
    const { id } = await params;
    const notification = await get<Notification>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={__('Уведомление')} backUrl={`/${url}`}>
                {notification.type === 'excel_export_completed' && (
                    <ResourceDownloadButton url={`${url}/${id}/download`} color="primary">
                        {__('Скачать файл')}
                    </ResourceDownloadButton>
                )}
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="type">
                    <NotificationTypeValue value={notification.type} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={notification.created_at} />
                </ResourceField>
                <ResourceField name="text" className="col-span-full">
                    <TextValue value={notification.text} />
                </ResourceField>
            </FormSection>
        </>
    );
}
