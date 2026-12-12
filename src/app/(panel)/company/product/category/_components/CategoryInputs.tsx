import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import LocalizedInput from '@/components/inputs/LocalizedInput';
import SeoMetaInput from '@/components/inputs/SeoMetaInput';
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
