import type { ReactNode } from 'react';
import EnumSelectInput from '@/app/(panel)/company/trade/_components/EnumSelectInput';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import RowsInput from '@/components/inputs/RowsInput';
import SelectInput from '@/components/inputs/SelectInput';
import TextInput from '@/components/inputs/TextInput';
import type { SaleProduct } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import type { Paginated } from '@/lib/types/response';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SaleReturnPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/sale';
    const { id } = await params;
    const products = await get<Paginated<SaleProduct>>('company/trade/sale-product', { 'filter.sale_id': id });

    const productOptions = Object.fromEntries(
        products.data.map((product) => [product.id, product.product_snapshot.name]),
    );

    return (
        <Can permission={`${url}/return`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Продажа №:id', { id })} backUrl={`/${url}/${id}/show`} />

            <Form action={sendRequest.bind(null, 'PATCH', `${url}/${id}/return`)} redirectUrl={`/${url}/${id}/show`}>
                <FormSection title="Возврат товаров">
                    <RowsInput name="products">
                        <SelectInput name="id" options={productOptions} />
                        <TextInput name="quantity" type="number" step="0.01" />
                    </RowsInput>
                </FormSection>

                <FormSection title="Возврат оплаты">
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
