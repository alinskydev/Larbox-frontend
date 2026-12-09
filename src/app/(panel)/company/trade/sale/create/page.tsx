import type { ReactNode } from 'react';
import EnumSelectInput from '@/app/(panel)/company/trade/_components/EnumSelectInput';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import RecordInput from '@/components/inputs/RecordInput';
import RowsInput from '@/components/inputs/RowsInput';
import TextInput from '@/components/inputs/TextInput';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale';

    return (
        <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Новая продажа')} backUrl={`/${url}`} />

            <Form
                action={sendRequest.bind(null, 'POST', url)}
                redirectUrl={`/${url}`}
                record={{ products: [{}], transactions: [{}] }}
            >
                <FormSection title="Основное">
                    <RecordInput name="stock_id" url="company/stock/stock" urlField="name" />
                </FormSection>

                <FormSection title="Товары">
                    <RowsInput name="products">
                        <RecordInput name="product_id" url="common/record/product" urlField="value" />
                        <TextInput name="quantity" type="number" step="0.01" />
                    </RowsInput>
                </FormSection>

                <FormSection title="Оплата">
                    <RowsInput name="transactions">
                        <EnumSelectInput name="payment_type" module="Trade" enumName="SaleTransactionPaymentType" />
                        <TextInput name="amount" type="number" step="0.01" />
                    </RowsInput>
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
