import type { ReactNode } from 'react';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import FormSection from '@/components/form/FormSection';
import SubmitButton from '@/components/form/SubmitButton';
import RecordInput from '@/components/inputs/RecordInput';
import RowsInput from '@/components/inputs/RowsInput';
import TextInput from '@/components/inputs/TextInput';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function PurchaseAddProductsPage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/purchase';
    const { id } = await params;

    return (
        <Can permission={`${url}/add-products`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Оприходование №:id', { id })} backUrl={`/${url}/${id}/show`} />

            <Form
                action={sendRequest.bind(null, 'POST', `${url}/${id}/add-products`)}
                redirectUrl={`/${url}/${id}/show`}
                record={{ products: [{}] }}
            >
                <FormSection title="Товары">
                    <RowsInput name="products">
                        <RecordInput name="product_id" url="common/record/product" urlField="value" />
                        <TextInput name="quantity" type="number" step="0.01" />
                        <TextInput name="purchase_price" type="number" step="0.01" />
                        <TextInput name="sale_price" type="number" step="0.01" />
                    </RowsInput>
                </FormSection>

                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
