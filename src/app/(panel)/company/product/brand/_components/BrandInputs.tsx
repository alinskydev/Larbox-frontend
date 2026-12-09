import type { ReactNode } from 'react';
import SeoMetaInput from '@/app/(panel)/company/product/_components/SeoMetaInput';
import FormSection from '@/components/form/FormSection';
import ImageInput from '@/components/inputs/ImageInput';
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
