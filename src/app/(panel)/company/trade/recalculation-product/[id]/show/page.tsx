import type { ReactNode } from 'react';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { RecalculationProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function RecalculationProductShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/recalculation-product';
    const { id } = await params;
    const recalculation = await get<RecalculationProduct>(`${url}/${id}`, {
        'with[]': ['product', 'creator.profile'],
    });

    return (
        <>
            <PageHeader title={__('Переоценка №:id', { id })} backUrl={`/${url}`} />

            <FormSection title="Основное">
                <ResourceField name="product_id">
                    <TextValue value={recalculation.product?.full_name} />
                </ResourceField>
                <ResourceField name="price">
                    <NumberValue value={recalculation.price} decimals={2} />
                </ResourceField>
                <ResourceField name="creator_id">
                    <TextValue
                        value={recalculation.creator?.profile?.full_name.trim() || recalculation.creator?.username}
                    />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={recalculation.created_at} />
                </ResourceField>
            </FormSection>
        </>
    );
}
