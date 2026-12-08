import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import PasswordInput from '@/components/inputs/PasswordInput';
import TextInput from '@/components/inputs/TextInput';
import PageHeader from '@/components/layout/PageHeader';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';
import { sendRequest } from '@/utils/actions';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';

export default async function CompanyUpdateCredentialPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const __ = await getTranslator();
    const url = `admin/company/company/${id}`;
    const company = await get<Company>(url);

    return (
        <>
            <PageHeader title={company.name} backUrl={`/${url}/show`} />

            <Form
                action={sendRequest.bind(null, 'PATCH', `${url}/update-credential`)}
                redirectUrl={`/${url}/show`}
                record={company}
            >
                <FormSection
                    title="Доступ к Store"
                    hint="Текущие данные не показываются. Пустой пароль оставит прежний."
                >
                    <TextInput name="credential.store.username" required />
                    <PasswordInput name="credential.store.new_password" />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </>
    );
}
