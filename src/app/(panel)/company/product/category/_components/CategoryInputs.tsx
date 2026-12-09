import type { ReactNode } from 'react';
import SeoMetaInput from '@/app/(panel)/company/product/_components/SeoMetaInput';
import FormSection from '@/components/form/FormSection';
import LocalizedInput from '@/components/inputs/LocalizedInput';
import TextInput from '@/components/inputs/TextInput';

export default function CategoryInputs(): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <LocalizedInput>
                    <TextInput name="name" />
                </LocalizedInput>
            </FormSection>

            <FormSection title="SEO">
                <SeoMetaInput />
            </FormSection>
        </>
    );
}
