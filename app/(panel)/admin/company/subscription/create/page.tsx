import type { ReactNode } from 'react';
import SubscriptionInputs from '@/app/(panel)/admin/company/subscription/SubscriptionInputs';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import Can from '@/components/layout/Can';
import PageHeader from '@/components/layout/PageHeader';
import { sendRequest } from '@/utils/actions';
import { getTranslator } from '@/utils/locale';

const url = 'admin/company/subscription';

export default async function SubscriptionCreatePage(): Promise<ReactNode> {
    const __ = await getTranslator();

    return (
        <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
            <PageHeader title={__('Новый уровень подписки')} backUrl={`/${url}`} />

            <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={`/${url}`}>
                <SubscriptionInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
