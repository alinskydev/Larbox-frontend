import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { apiUrl } from '@/config/app';
import type { ApiResponse } from '@/types/response';
import { type Params, toApiQuery } from '@/utils/data';
import { getLocale } from '@/utils/locale';
import { parseResponse } from '@/utils/response';

export async function request<T>(method: string, url: string, body?: FormData): Promise<ApiResponse<T>> {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value ?? '';

    const response = await fetch(`${apiUrl}/${url}`, {
        method,
        headers: {
            'Accept': 'application/json',
            'Accept-Language': await getLocale(),
            'Authorization': token,
        },
        body,
    });

    return parseResponse(response);
}

export async function get<T>(url: string, params: Params = {}): Promise<T> {
    const { ok, status, data } = await request<T>('GET', `${url}?${toApiQuery(params)}`);

    if (ok) return data;

    if (status === 401) redirect('/common/auth/login');
    if (status === 403) redirect('/common/forbidden');
    if (status === 400 || status === 404) notFound();

    throw new Error(data.message);
}
