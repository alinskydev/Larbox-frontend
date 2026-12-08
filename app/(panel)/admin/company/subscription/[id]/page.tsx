import type { ReactNode } from 'react';
import LimitInputs from '@/app/(panel)/admin/company/subscription/[id]/LimitInputs';
import FormSection from '@/components/form/FormSection';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceForm from '@/components/resource/ResourceForm';
import type { Subscription } from '@/models/company';
import type { PageProps } from '@/types/props';

export default async function SubscriptionFormPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;

    return (
        <ResourceForm<Subscription>
            id={id}
            url="admin/company/subscription"
            titleField="name"
            createTitle="Новый уровень подписки"
        >
            <FormSection title="Основное">
                <TextInput name="name" />
                <TextareaInput name="description" />
            </FormSection>

            <FormSection title="Лимиты записей">
                <LimitInputs />
            </FormSection>
        </ResourceForm>
    );
}
