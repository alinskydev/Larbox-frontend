import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import Can from '@/components/layout/Can';
import PageHeader from '@/components/layout/PageHeader';
import type { Model } from '@/models/base';
import { sendRequest } from '@/utils/actions';
import { get } from '@/utils/api';
import { dataGetText } from '@/utils/data';
import { getTranslator } from '@/utils/locale';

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
    const indexUrl = `/${url}`;

    if (id === 'create') {
        return (
            <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
                <PageHeader title={__(createTitle)} backUrl={indexUrl} />

                <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={indexUrl}>
                    {children}
                </Form>
            </Can>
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
                permission={`${url}/update`}
            >
                {children}
            </Form>
        </>
    );
}
