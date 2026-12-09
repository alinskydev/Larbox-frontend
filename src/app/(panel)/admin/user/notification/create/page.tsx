import type { ReactNode } from 'react';
import UserTypeInput from '@/app/(panel)/admin/user/_components/UserTypeInput';
import NotificationForm from '@/app/(panel)/admin/user/notification/_components/NotificationForm';
import NotificationTypeInput from '@/app/(panel)/admin/user/notification/_components/NotificationTypeInput';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import RecordInput from '@/components/inputs/RecordInput';
import TextareaInput from '@/components/inputs/TextareaInput';
import { getTranslator } from '@/lib/utils/locale';

export default async function NotificationCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/notification';

    return (
        <>
            <PageHeader title={__('Новое уведомление')} backUrl="/admin/user/user" />

            <NotificationForm url={url} redirectUrl="/admin/user/user">
                <FormSection title="Основное">
                    <NotificationTypeInput name="type" />
                    <TextareaInput name="text" className="col-span-full" />
                </FormSection>

                <FormSection title="Получатели" hint="Без фильтров уведомление получат все пользователи">
                    <UserTypeInput name="filter.type" emptyText="Все" />
                    <RecordInput name="filter.company_id" url="common/record/company" urlField="value" />
                </FormSection>

                <SubmitButton>{__('Отправить')}</SubmitButton>
            </NotificationForm>
        </>
    );
}
