import type { ReactNode } from 'react';
import SeoMetaInput from '@/app/(panel)/company/product/_components/SeoMetaInput';
import ThumbsInput from '@/app/(panel)/company/product/_components/ThumbsInput';
import FormSection from '@/components/form/FormSection';
import TextInput from '@/components/inputs/TextInput';

export default function BrandInputs(): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <TextInput name="name" />
                <ThumbsInput name="image" thumbsName="image_thumbs" />
            </FormSection>

            <FormSection title="SEO">
                <SeoMetaInput />
            </FormSection>
        </>
    );
}
