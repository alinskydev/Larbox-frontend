'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import type { ApiResponse } from '@/lib/types/response';
import { saveToken, sendRequest } from '@/lib/utils/actions';

interface Props {
    url: string;
    record: object;
    children: ReactNode;
}

export default function ProfileForm({ url, record, children }: Props): ReactNode {
    const router = useRouter();

    async function save(data: FormData, submissionId: string): Promise<ApiResponse> {
        const response = await sendRequest('PUT', url, data, submissionId);

        if (!response.ok) return response;

        const { token } = response.data as { token?: string };

        if (token) await saveToken(token);

        router.refresh();

        return response;
    }

    return (
        <Form action={save} redirectUrl={`/${url}`} record={record}>
            {children}
        </Form>
    );
}
