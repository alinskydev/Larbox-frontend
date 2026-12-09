import type { ReactNode } from 'react';
import PurchaseInputs from '@/app/(panel)/company/trade/purchase/_components/PurchaseInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Purchase } from '@/lib/models/trade';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function PurchaseUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/trade/purchase';
    const { id } = await params;
    const purchase = await get<Purchase>(`${url}/${id}`, { 'with[]': ['stock'] });

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Оприходование №:id', { id })} backUrl={`/${url}`} />

            <Form
                key={purchase.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={purchase}
            >
                <PurchaseInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
