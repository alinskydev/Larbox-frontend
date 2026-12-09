import type { ReactNode } from 'react';
import StockInputs from '@/app/(panel)/company/stock/stock/_components/StockInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function StockCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/stock/stock';

    return (
        <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Новый склад')} backUrl={`/${url}`} />

            <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>
                <StockInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
