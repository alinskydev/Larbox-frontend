import type { ReactNode } from 'react';
import OptionInputs from '@/app/(panel)/company/product/option/_components/OptionInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import { sendRequest } from '@/lib/utils/actions';
import { getTranslator } from '@/lib/utils/locale';

export default async function OptionCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'company/product/option';

    return (
        <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Новая опция')} backUrl={`/${url}`} />

            <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>
                <OptionInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
