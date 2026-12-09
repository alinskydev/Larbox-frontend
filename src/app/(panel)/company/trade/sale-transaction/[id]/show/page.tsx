import type { ReactNode } from 'react';
import EnumValue from '@/app/(panel)/company/trade/_components/EnumValue';
import PageHeader from '@/components/elements/PageHeader';
import FormSection from '@/components/form/FormSection';
import ResourceField from '@/components/resource/ResourceField';
import DateTimeValue from '@/components/values/DateTimeValue';
import LinkValue from '@/components/values/LinkValue';
import NumberValue from '@/components/values/NumberValue';
import type { SaleTransaction } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleTransactionShowPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale-transaction';
    const { id } = await params;
    const transaction = await get<SaleTransaction>(`${url}/${id}`);

    return (
        <>
            <PageHeader title={__('Транзакция №:id', { id })} backUrl={`/${url}`} />

            <FormSection title="Основное">
                <ResourceField name="sale_id">
                    <LinkValue value={transaction.sale_id} href={`/company/trade/sale/${transaction.sale_id}/show`} />
                </ResourceField>
                <ResourceField name="type">
                    <EnumValue
                        value={transaction.type}
                        module="Trade"
                        enumName="SaleTransactionType"
                        colors={{ 'payment': 'green', 'refund': 'red' }}
                    />
                </ResourceField>
                <ResourceField name="payment_type">
                    <EnumValue value={transaction.payment_type} module="Trade" enumName="SaleTransactionPaymentType" />
                </ResourceField>
                <ResourceField name="amount">
                    <NumberValue value={transaction.amount} decimals={2} />
                </ResourceField>
                <ResourceField name="created_at">
                    <DateTimeValue value={transaction.created_at} />
                </ResourceField>
            </FormSection>
        </>
    );
}
