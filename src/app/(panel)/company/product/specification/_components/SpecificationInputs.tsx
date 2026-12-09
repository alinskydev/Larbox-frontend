import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import HiddenInput from '@/components/inputs/HiddenInput';
import LocalizedInput from '@/components/inputs/LocalizedInput';
import RowsInput from '@/components/inputs/RowsInput';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';

export default function SpecificationInputs(): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <LocalizedInput>
                    <TextInput name="name" />
                </LocalizedInput>
                <LocalizedInput>
                    <TextareaInput name="description" />
                </LocalizedInput>
            </FormSection>

            <FormSection title="Опции">
                <RowsInput name="options">
                    <HiddenInput name="id" />
                    <LocalizedInput className="sm:grid-cols-3">
                        <TextInput name="name" />
                    </LocalizedInput>
                </RowsInput>
            </FormSection>
        </>
    );
}
