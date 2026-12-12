import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextareaInput from '@/components/inputs/TextareaInput';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function NotificationCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/user/notification';

    return (
        <>
            <PageHeader title={__('Новое уведомление')} backUrl="/admin/user/user" />

            <Form
                action={sendRequest.bind(null, 'POST', url)}
                redirectUrl="/admin/user/user"
                successText="Уведомления отправлены"
            >
                <FormSection title="Основное">
                    <EnumSelectInput
                        name="type"
                        module="User"
                        enumName="NotificationType"
                        values={['announcement', 'message']}
                    />
                    <TextareaInput name="text" className="col-span-full" />
                </FormSection>

                <FormSection title="Получатели" hint="Без фильтров уведомление получат все пользователи">
                    <EnumSelectInput
                        module="User"
                        enumName="UserType"
                        name="filter.type"
                        emptyText="Все"
                        data-skip-empty
                    />
                    <RecordInput
                        name="filter.company_id"
                        url="common/record/company"
                        urlField="value"
                        data-skip-empty
                    />
                </FormSection>

                <SubmitButton>{__('Отправить')}</SubmitButton>
            </Form>
        </>
    );
}
