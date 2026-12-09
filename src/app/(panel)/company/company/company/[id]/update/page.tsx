import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import ImageInput from '@/components/inputs/ImageInput';
import RowsInput from '@/components/inputs/RowsInput';
import TextInput from '@/components/inputs/TextInput';
import type { Company } from '@/lib/models/company';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function CompanyUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/company/company';
    const { id } = await params;
    const company = await get<Company>(`${url}/${id}`, { 'with[]': ['credential'] });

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

                <FormSection title="Чаты Telegram">
                    <RowsInput name="credential.telegram_chats">
                        <TextInput name="name" />
                        <TextInput name="chat_id" type="number" />
                    </RowsInput>
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
