import type { ReactNode } from 'react';
import BrandInputs from '@/app/(panel)/company/product/brand/_components/BrandInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function BrandCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/brand';

    return (
        <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Новый бренд')} backUrl={`/${url}`} />

            <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>
                <BrandInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
