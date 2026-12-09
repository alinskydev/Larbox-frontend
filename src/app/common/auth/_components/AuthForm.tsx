'use client';

import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import { useLocale } from '@/components/providers/LocaleProvider';
import { apiUrl } from '@/lib/config/app';
import type { ApiResponse } from '@/lib/types/response';
import { saveToken } from '@/lib/utils/actions';
import { parseResponse } from '@/lib/utils/response';

interface Props {
    url: string;
    redirectUrl: string;
    successText?: string;
    children: ReactNode;
}

export default function AuthForm({ url, redirectUrl, successText = '', children }: Props): ReactNode {
    const { locale, __ } = useLocale();

    async function send(body: FormData): Promise<ApiResponse> {
        const response = await fetch(`${apiUrl}/${url}`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Accept-Language': locale,
            },
            body,
        });

        const result = await parseResponse<{ token?: string }>(response, locale, __);

        if (result.ok && result.data.token) await saveToken(result.data.token);

        return result;
    }

    return (
        <Form action={send} redirectUrl={redirectUrl} successText={successText}>
            {children}
        </Form>
    );
}
