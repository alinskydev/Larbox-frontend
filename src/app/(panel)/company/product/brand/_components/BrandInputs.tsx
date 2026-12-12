import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import ImageInput from '@/components/inputs/ImageInput';
import SeoMetaInput from '@/components/inputs/SeoMetaInput';
import TextInput from '@/components/inputs/TextInput';

export default function BrandInputs(): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <TextInput name="name" />
                <ImageInput name="image" previewName="image_thumbs" previewPath="scaleDown_100.raw" />
            </FormSection>

            <FormSection title="SEO">
                <SeoMetaInput />
            </FormSection>
        </>
    );
}
