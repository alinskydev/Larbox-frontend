import type { ReactNode } from 'react';
import SubscriptionInputs from '@/app/(panel)/admin/company/subscription/_components/SubscriptionInputs';
import Can from '@/components/access/Can';
import PageHeader from '@/components/elements/PageHeader';
import Form from '@/components/form/Form';
import SubmitButton from '@/components/form/SubmitButton';
import type { Subscription } from '@/lib/models/company';
import type { PageProps } from '@/lib/types/props';
import { sendRequest } from '@/lib/utils/actions';
import { get } from '@/lib/utils/api';
import { getTranslator } from '@/lib/utils/locale';

export default async function SubscriptionUpdatePage({ params }: PageProps): Promise<ReactNode> {
    const __ = await getTranslator();

    const url = 'admin/company/subscription';
    const { id } = await params;
    const subscription = await get<Subscription>(`${url}/${id}`);

    return (
        <Can permission={`${url}/update`} redirectUrl="/common/forbidden">
            <PageHeader title={subscription.name} backUrl={`/${url}`} />

            <Form
                key={subscription.updated_at}
                action={sendRequest.bind(null, 'PUT', `${url}/${id}`)}
                redirectUrl={`/${url}`}
                record={subscription}
            >
                <SubscriptionInputs />
                <SubmitButton>{__('Сохранить')}</SubmitButton>
            </Form>
        </Can>
    );
}
