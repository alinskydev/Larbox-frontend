import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import TextInput from '@/components/inputs/TextInput';

export default function StockInputs(): ReactNode {
    return (
        <FormSection title="Основное">
            <TextInput name="name" />
        </FormSection>
    );
}
