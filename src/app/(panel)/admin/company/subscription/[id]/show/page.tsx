import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { Subscription } from '@/lib/models/company';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SubscriptionShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/subscription';
    const { id } = await params;
    const subscription = await get<Subscription>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={subscription.name} backUrl={`/${url}`}>
                <Can permission={`${url}/update`}>
                    <Button href={`/${url}/${id}/update`} color="primary">
                        {__('Изменить')}
                    </Button>
                </Can>
            </PageHeader>

            <FormSection title="Основное">
                <ResourceField name="name">
                    <TextValue value={subscription.name} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={subscription.created_at} />
                </ResourceField>
                <ResourceField name="description" className="col-span-full">
                    <TextValue value={subscription.description} />
                </ResourceField>
            </FormSection>

            <FormSection title="Лимиты записей">
                {Object.entries(subscription.record_limits)
                    .sort()
                    .map(([name, limit]) => (
                        <ResourceField key={name} name={`record_limits.${name}`}>
                            <NumberValue value={limit} />
                        </ResourceField>
                    ))}
            </FormSection>
        </>
    );
}
