import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import ImageInput from '@/components/inputs/ImageInput';
import TextInput from '@/components/inputs/TextInput';
import Can from '@/components/layout/Can';
import PageHeader from '@/components/layout/PageHeader';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';
import { sendRequest } from '@/utils/actions';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';

const url = 'company/company/company';

export default async function CompanyUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const __ = await getTranslator();
    const company = await get<Company>(`${url}/${id}`);

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={company.name} backUrl={`/${url}`} />

            <Form
                key={company.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={company}
            >
                <FormSection title="Основное">
                    <TextInput name="name" />
                    <TextInput name="address" />
                    <ImageInput name="logo" />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
