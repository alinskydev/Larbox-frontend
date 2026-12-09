'use client';

import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import type { ApiResponse } from '@/lib/types/response';
import { sendRequest } from '@/lib/utils/actions';

interface Props {
    url: string;
    redirectUrl: string;
    children: ReactNode;
}

export default function NotificationForm({ url, redirectUrl, children }: Props): ReactNode {
    async function send(data: FormData, submissionId: string): Promise<ApiResponse> {
        for (const [name, value] of Array.from(data)) {
            if (value === '') data.delete(name);
        }

        return sendRequest('POST', url, data, submissionId);
    }

    return (
        <Form action={send} redirectUrl={redirectUrl} successText="Уведомления отправлены">
            {children}
        </Form>
    );
}
