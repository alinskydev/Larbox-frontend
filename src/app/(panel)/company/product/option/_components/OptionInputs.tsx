import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import LocalizedInput from '@/components/inputs/LocalizedInput';
import RecordInput from '@/components/inputs/RecordInput';
import TextInput from '@/components/inputs/TextInput';

export default function OptionInputs(): ReactNode {
    return (
        <FormSection title="Основное">
            <RecordInput name="specification_id" url="common/record/product_specification" urlField="value" />
            <LocalizedInput>
                <TextInput name="name" />
            </LocalizedInput>
        </FormSection>
    );
}
