import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import ImageInput from '@/components/inputs/ImageInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceForm from '@/components/resource/ResourceForm';
import type { Company } from '@/models/company';
import type { PageProps } from '@/types/props';

export default async function CompanyFormPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;

    return (
        <ResourceForm<Company> id={id} url="company/company/company" titleField="name">
            <FormSection title="Основное">
                <TextInput name="name" />
                <TextInput name="address" />
                <ImageInput name="logo" />
            </FormSection>
        </ResourceForm>
    );
}
