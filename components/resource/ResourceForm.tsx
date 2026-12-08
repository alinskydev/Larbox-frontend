import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import PageHeader from '@/components/layout/PageHeader';
import type { Model } from '@/models/base';
import { sendRequest } from '@/utils/actions/request';
import { get } from '@/utils/api';
import { dataGetText } from '@/utils/data';
import { getTranslator } from '@/utils/locale';
import { getPermissions } from '@/utils/user';

interface Props<T> {
    id: string;
    url: string;
    titleField: keyof T & string;
    createTitle?: string;
    relations?: string[];
    actions?: ReactNode;
    children: ReactNode;
}

export default async function ResourceForm<T extends Model>({
    id,
    url,
    titleField,
    createTitle = '',
    relations = [],
    actions,
    children,
}: Props<T>): Promise<ReactNode> {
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
    const record = await get<T>(recordUrl, { 'with[]': relations });

    return (
        <>
            <PageHeader title={dataGetText(record, titleField)} backUrl={indexUrl}>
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
