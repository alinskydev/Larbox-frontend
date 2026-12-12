import type { ReactNode } from 'react';
import NewPasswordInput from '@/app/(panel)/admin/company/company/_components/NewPasswordInput';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import TextInput from '@/components/inputs/TextInput';
import type { Company } from '@/lib/models/company';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CompanyUpdateCredentialPage({
    params,
}: PageProps<'/admin/company/company/[id]/update-credential'>): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/company';
    const { id } = await params;
    const company = await get<Company>(`${url}/${id}`, { 'with[]': ['credential'] });

    return (
        <>
            <PageHeader title={company.name} backUrl={`/${url}/${id}/show`} />

            <Form
                key={company.updated_at}
                action={sendRequest.bind(null, 'PATCH', `${url}/${id}/update-credential`)}
                redirectUrl={`/${url}/${id}/show`}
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
