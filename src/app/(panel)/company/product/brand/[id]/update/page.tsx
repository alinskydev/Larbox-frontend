import type { ReactNode } from 'react';
import BrandInputs from '@/app/(panel)/company/product/brand/_components/BrandInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Brand } from '@/lib/models/product';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function BrandUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/brand';
    const { id } = await params;
    const brand = await get<Brand>(`${url}/${id}`);

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={brand.name} backUrl={`/${url}`} />

            <Form
                key={brand.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={brand}
            >
                <BrandInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
