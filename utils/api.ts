import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { apiUrl } from '@/config/app';
import type { HttpMethod } from '@/types/request';
import type { ApiResponse } from '@/types/response';
import { recordRequest } from '@/utils/debug';
import { getLocale } from '@/utils/locale';
import { type Params, toApiQuery } from '@/utils/query';
import { parseResponse } from '@/utils/response';

export async function get<T>(url: string, params: Params = {}): Promise<T> {
    const response = await request<T>('GET', `${url}?${toApiQuery(params)}`);

    if (!response.ok) abort(response.status, response.data.message);

    return response.data;
}

export async function request<T>(method: HttpMethod, url: string, body?: FormData): Promise<ApiResponse<T>> {
    const headers = await getHeaders();
    const startedAt = Date.now();
    const response = await fetch(`${apiUrl}/${url}`, { method, headers, body });

    if (process.env.NODE_ENV === 'development') {
        const duration = Date.now() - startedAt;
        await recordRequest({ method, url, body, duration, response: response.clone() });
    }

    return parseResponse(response);
}

async function getHeaders(): Promise<Record<string, string>> {
    const cookieStore = await cookies();

    return {
        'Accept': 'application/json',
        'Accept-Language': await getLocale(),
        'Authorization': cookieStore.get('token')?.value ?? '',
    };
}

function abort(status: number, message: string): never {
    if (status === 401) redirect('/common/auth/login');
    if (status === 403) redirect('/common/forbidden');
    if (status === 404) notFound();

    throw Object.assign(new Error(message), { digest: message });
}
