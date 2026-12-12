import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { apiUrl, tokenCookie } from '@/lib/config/app';
import type { HttpMethod } from '@/lib/types/request';
import type { ApiFile, ApiResponse } from '@/lib/types/response';
import { recordRequest } from '@/lib/utils/debug';
import { getLocale, getTranslator } from '@/lib/utils/locale';
import { type Params, toApiQuery } from '@/lib/utils/query';
import { parseResponse } from '@/lib/utils/response';

export async function request<T>(
    method: HttpMethod,
    url: string,
    body?: FormData,
    idempotencyKey: string = '',
): Promise<ApiResponse<T>> {
    const __ = await getTranslator();
    const locale = await getLocale();
    const cookieStore = await cookies();
    const headers = {
        Accept: 'application/json',
        'Accept-Language': locale,
        Authorization: cookieStore.get(tokenCookie.name)?.value ?? '',
        'Idempotency-Key': idempotencyKey,
    };

    const startedAt = Date.now();
    const signal = AbortSignal.timeout(120 * 1000);
    const response = await fetch(`${apiUrl}/${url}`, { method, headers, body, signal }).catch(() => null);

    if (!response) return { ok: false, status: 0, data: { message: 'Нет связи с сервером' } };

    if (process.env.NODE_ENV === 'development') {
        await recordRequest(method, url, headers, response, Date.now() - startedAt, body);
    }

    const disposition = response.headers.get('Content-Disposition') ?? '';

    if (response.ok && disposition.startsWith('attachment')) {
        const file: ApiFile = {
            name: disposition.match(/filename="?([^";]+)"?/)?.[1] ?? 'file',
            type: response.headers.get('Content-Type') ?? 'application/octet-stream',
            content: Buffer.from(await response.arrayBuffer()).toString('base64'),
        };

        return { ok: true, status: response.status, data: file as T };
    }

    return parseResponse(response, locale, __);
}

export async function get<T>(url: string, params: Params = {}): Promise<T> {
    const cookieStore = await cookies();
    const isGuest = !cookieStore.get(tokenCookie.name)?.value;

    if (isGuest) redirect('/common/auth/login');

    const { ok, status, data } = await request<T>('GET', `${url}?${toApiQuery(params)}`);

    if (ok) return data;

    if (status === 401) redirect('/common/auth/login');
    if (status === 403) redirect('/common/forbidden');
    if (status === 404) notFound();

    throw Object.assign(new Error(data.message), { digest: data.message });
}
