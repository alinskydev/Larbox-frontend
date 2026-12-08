import type { ReactNode } from 'react';
import FormSection from '@/components/form/FormSection';
import NumberInput from '@/components/inputs/NumberInput';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceForm from '@/components/resource/ResourceForm';
import type { Subscription } from '@/models/company';
import type { PageProps } from '@/types/props';
import { getSystem } from '@/utils/system';

export default async function SubscriptionFormPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const { enums } = await getSystem();
    const limits = Object.keys(enums.Company?.SubscriptionRecordLimit ?? {});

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
                {limits.map((limit) => (
                    <NumberInput key={limit} name={`record_limits.${limit}`} defaultValue={0} />
                ))}
            </FormSection>
        </ResourceForm>
    );
}
