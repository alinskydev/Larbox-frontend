import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { apiUrl } from '@/config/app';
import type { HttpMethod } from '@/types/request';
import type { ApiResponse } from '@/types/response';
import { type Params, toApiQuery } from '@/utils/data';
import { getLocale } from '@/utils/locale';
import { parseResponse } from '@/utils/response';
import { recordRequest } from '@/utils/debug';

export async function request<T>(method: HttpMethod, url: string, body?: FormData): Promise<ApiResponse<T>> {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value ?? '';
    const startedAt = Date.now();

    const response = await fetch(`${apiUrl}/${url}`, {
        method,
        headers: {
            'Accept': 'application/json',
            'Accept-Language': await getLocale(),
            'Authorization': token,
        },
        body,
    });

    if (process.env.NODE_ENV === 'development') {
        await recordRequest(method, url, response.clone(), Date.now() - startedAt, body);
    }

    return parseResponse(response);
}

export async function get<T>(url: string, params: Params = {}): Promise<T> {
    const { ok, status, data } = await request<T>('GET', `${url}?${toApiQuery(params)}`);

    if (ok) return data;

    if (status === 401) redirect('/common/auth/login');
    if (status === 403) redirect('/common/forbidden');
    if (status === 404) notFound();

    throw Object.assign(new Error(data.message), { digest: data.message });
}
