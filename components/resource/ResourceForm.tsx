import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import Can from '@/components/layout/Can';
import type { Model } from '@/models/base';
import { sendRequest } from '@/utils/actions';

interface Props {
    url: string;
    record: Model | null;
    children: ReactNode;
}

export default function ResourceForm({ url, record, children }: Props): ReactNode {
    const indexUrl = `/${url}`;

    if (!record) {
        return (
            <Can permission={`${url}/create`} redirectUrl="/common/forbidden">
                <Form action={sendRequest.bind(null, 'POST', url)} redirectUrl={indexUrl}>
                    {children}
                </Form>
            </Can>
        );
    }

    return (
        <Form
            key={record.updated_at}
            action={sendRequest.bind(null, 'PUT', `${url}/${record.id}`)}
            redirectUrl={indexUrl}
            record={record}
            permission={`${url}/update`}
        >
            {children}
        </Form>
    );
}
