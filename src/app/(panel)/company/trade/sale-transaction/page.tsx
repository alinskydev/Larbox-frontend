import type { ReactNode } from 'react';
import Button from '@/components/elements/Button';
import PageHeader from '@/components/elements/PageHeader';
import DateInput from '@/components/inputs/DateInput';
import EnumSelectInput from '@/components/inputs/EnumSelectInput';
import TextInput from '@/components/inputs/TextInput';
import ResourceShowButton from '@/components/resource/buttons/ResourceShowButton';
import ResourceFilters from '@/components/resource/filters/ResourceFilters';
import ResourcePagination from '@/components/resource/ResourcePagination';
import ResourceTable from '@/components/resource/ResourceTable';
import DateTimeValue from '@/components/values/DateTimeValue';
import EnumValue from '@/components/values/EnumValue';
import LinkValue from '@/components/values/LinkValue';
import NumberValue from '@/components/values/NumberValue';
import TextValue from '@/components/values/TextValue';
import type { SaleTransaction } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleTransactionIndexPage({ searchParams }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale-transaction';
    const params = await searchParams;
    const transactions = await get<Paginated<SaleTransaction>>(url, params);

    return (
        <>
            <PageHeader title={__('Транзакции продаж')} />

            <ResourceFilters params={params}>
                <TextInput name="filter.id" type="number" />
                <TextInput name="filter.sale_id" type="number" />
                <EnumSelectInput name="filter.type" module="Trade" enumName="SaleTransactionType" emptyText="Все" />
                <EnumSelectInput
                    name="filter.payment_type"
                    module="Trade"
                    enumName="SaleTransactionPaymentType"
                    emptyText="Все"
                />
                <TextInput name="filter.amount.0" label="Сумма от" type="number" />
                <TextInput name="filter.amount.1" label="Сумма до" type="number" />
                <DateInput name="filter.created_at.0" label="Дата создания с" />
                <DateInput name="filter.created_at.1" label="Дата создания по" />
                <Button>{__('Найти')}</Button>
                <Button href={`/${url}`} color="link">
                    {__('Сбросить')}
                </Button>
            </ResourceFilters>

            <ResourceTable
                records={transactions.data}
                columns={{
                    'id': (transaction) => <TextValue value={transaction.id} />,
                    'sale_id': (transaction) => (
                        <LinkValue
                            value={transaction.sale_id}
                            href={`/company/trade/sale/${transaction.sale_id}/show`}
                        />
                    ),
                    'type': (transaction) => (
                        <EnumValue
                            value={transaction.type}
                            module="Trade"
                            enumName="SaleTransactionType"
                            colors={{ 'payment': 'green', 'refund': 'red' }}
                        />
                    ),
                    'payment_type': (transaction) => (
                        <EnumValue
                            value={transaction.payment_type}
                            module="Trade"
                            enumName="SaleTransactionPaymentType"
                        />
                    ),
                    'amount': (transaction) => <NumberValue value={transaction.amount} decimals={2} />,
                    'created_at': (transaction) => <DateTimeValue value={transaction.created_at} />,
                }}
                actions={(transaction) => <ResourceShowButton url={url} record={transaction} />}
            />

            <ResourcePagination params={params} meta={transactions.meta} />
        </>
    );
}
