import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import ImageInput from '@/components/inputs/ImageInput';
import TextInput from '@/components/inputs/TextInput';
import PageHeader from '@/components/layout/PageHeader';
import ResourceForm from '@/components/resource/ResourceForm';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';

const url = 'company/company/company';

export default async function CompanyFormPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const __ = await getTranslator();
    const company = await get<Company>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={company.name} backUrl={`/${url}`} />

            <ResourceForm url={url} record={company}>
                <FormSection title="Основное">
                    <TextInput name="name" />
                    <TextInput name="address" />
                    <ImageInput name="logo" />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </ResourceForm>
        </>
    );
}
