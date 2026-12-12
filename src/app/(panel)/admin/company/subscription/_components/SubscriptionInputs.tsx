import type { ReactNode } from 'react';
import LimitInputs from '@/app/(panel)/admin/company/subscription/_components/LimitInputs';
import FormSection from '@/components/form/FormSection';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';

export default function SubscriptionInputs(): ReactNode {
    return (
        <>
            <FormSection title="Основное">
                <TextInput name="name" />
                <TextareaInput name="description" className="col-span-full" />
            </FormSection>

            <FormSection title="Лимиты записей">
                <LimitInputs />
            </FormSection>
        </>
    );
}
