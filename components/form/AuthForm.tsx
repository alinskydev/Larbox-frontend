'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import Form from '@/components/form/Form';
import { useLocale } from '@/components/layout/LocaleProvider';
import PageTitle from '@/components/layout/PageTitle';
import { apiUrl } from '@/config/app';
import type { ApiResponse } from '@/types/response';
import { saveToken } from '@/utils/actions/auth';
import { parseResponse } from '@/utils/response';

interface Props {
    title: string;
    url: string;
    redirectUrl: string;
    successText?: string;
    submitLabel: string;
    links: Record<string, string>;
    children: ReactNode;
}

export default function AuthForm({
    title,
    url,
    redirectUrl,
    successText = '',
    submitLabel,
    links,
    children,
}: Props): ReactNode {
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

        const result = await parseResponse<{ token?: string }>(response);

        if (result.ok && result.data.token) await saveToken(result.data.token);

        return result;
    }

    return (
        <>
            <PageTitle>{__(title)}</PageTitle>

            <Form action={send} redirectUrl={redirectUrl} successText={successText} submitLabel={submitLabel}>
                {children}
            </Form>

            {Object.entries(links).map(([href, label]) => (
                <Link key={href} href={href} className="block font-medium text-teal-700 hover:underline">
                    {__(label)}
                </Link>
            ))}
        </>
    );
}
