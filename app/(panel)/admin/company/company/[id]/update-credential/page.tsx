import type { ReactNode } from 'react';
import NewPasswordInput from '@/app/(panel)/admin/company/company/[id]/update-credential/NewPasswordInput';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import TextInput from '@/components/inputs/TextInput';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';
import { sendRequest } from '@/utils/actions';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';

export default async function CompanyUpdateCredentialPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const __ = await getTranslator();
    const url = `admin/company/company/${id}`;
    const company = await get<Company>(url, { 'with[]': ['credential'] });

    return (
        <>
            <PageHeader title={company.name} backUrl={`/${url}/show`} />

            <Form
                key={company.updated_at}
                action={sendRequest.bind(null, 'PATCH', `${url}/update-credential`)}
                redirectUrl={`/${url}/show`}
                record={company}
            >
                <FormSection title="Доступ к Store">
                    <TextInput name="credential.store.username" />
                    <NewPasswordInput
                        name="credential.store.new_password"
                        hasPassword={company.credential?.store?.password}
                    />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </>
    );
}
