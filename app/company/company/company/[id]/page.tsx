import FormSection from '@/components/form/FormSection';
import ImageInput from '@/components/inputs/ImageInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceForm from '@/components/resource/ResourceForm';
import type { PageProps } from '@/types/props';

export default async function CompanyFormPage({ params }: PageProps) {
    const { id } = await params;

    return (
        <ResourceForm id={id} url="company/company/company" titleField="name">
            <FormSection title="Основное">
                <TextInput name="name" />
                <TextInput name="address" />
                <ImageInput name="logo" />
            </FormSection>
        </ResourceForm>
    );
}
