import type { ReactNode } from 'react';
import ProductInputs from '@/app/(panel)/company/product/product/_components/ProductInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Product } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function ProductUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/product';
    const { id } = await params;
    const product = await get<Product>(`${url}/${id}`, {
        'with[]': ['parent', 'category.ancestors', 'brand', 'options'],
    });

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={product.full_name} backUrl={`/${url}`} />

            <Form
                key={product.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={product}
            >
                <ProductInputs isParentDisabled />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
