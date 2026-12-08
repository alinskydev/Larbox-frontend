import type { ReactNode } from 'react';
import LimitInputs from '@/app/(panel)/admin/company/subscription/[id]/LimitInputs';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import TextareaInput from '@/components/inputs/TextareaInput';
import TextInput from '@/components/inputs/TextInput';
import PageHeader from '@/components/layout/PageHeader';
import ResourceForm from '@/components/resource/ResourceForm';
import type { Subscription } from '@/models/company';
import type { PageProps } from '@/types/props';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';

const url = 'admin/company/subscription';

export default async function SubscriptionFormPage({ params }: PageProps): Promise<ReactNode> {
    const { id } = await params;
    const __ = await getTranslator();
    const subscription = id === 'create' ? null : await get<Subscription>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={subscription?.name ?? __('Новый уровень подписки')} backUrl={`/${url}`} />

            <ResourceForm url={url} record={subscription}>
                <FormSection title="Основное">
                    <TextInput name="name" />
                    <TextareaInput name="description" />
                </FormSection>

                <FormSection title="Лимиты записей">
                    <LimitInputs />
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </ResourceForm>
        </>
    );
}
