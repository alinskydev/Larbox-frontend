import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import PageHeader from '@/components/layout/PageHeader';
import type { Model } from '@/types/models';
import { sendRequest } from '@/utils/actions';
import { get } from '@/utils/api';
import { getTranslator } from '@/utils/locale';
import { getPermissions } from '@/utils/user';

interface Props {
    id: string;
    url: string;
    createTitle?: string;
    relations?: string[];
    actions?: ReactNode;
    children: ReactNode;
}

export default async function ResourceForm({ id, url, createTitle = '', relations = [], actions, children }: Props) {
    const __ = await getTranslator();
    const can = await getPermissions();

    const indexUrl = `/${url}`;

    if (id === 'create') {
        if (!can(`${url}/create`)) redirect('/common/forbidden');

        return (
            <>
                <PageHeader title={__(createTitle)} backUrl={indexUrl} />

                <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={indexUrl}>
                    {children}
                </Form>
            </>
        );
    }

    const recordUrl = `${url}/${id}`;
    const record = await get<Model & { name: string }>(recordUrl, { 'with[]': relations });

    return (
        <>
            <PageHeader title={record.name} backUrl={indexUrl}>
                {actions}
            </PageHeader>

            <Form
                key={record.updated_at}
                action={sendRequest.bind(null, 'PUT', recordUrl)}
                redirectUrl={indexUrl}
                record={record}
                isDisabled={!can(`${url}/update`)}
            >
                {children}
            </Form>
        </>
    );
}
