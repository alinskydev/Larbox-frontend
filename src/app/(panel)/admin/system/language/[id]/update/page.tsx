import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import ImageInput from '@/components/inputs/ImageInput';
import TextInput from '@/components/inputs/TextInput';
import type { Language } from '@/lib/models/system';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function LanguageUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/system/language';
    const { id } = await params;
    const language = await get<Language>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={language.name} backUrl={`/${url}`} />

            <Form
                key={language.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={language}
            >
                <FormSection title="Основное">
                    <TextInput name="name" />
                    <ImageInput name="image" isRemovable={false} />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </>
    );
}
