'use server';

import { createHash } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import type { SelectOption } from '@/lib/types/option';
import type { HttpMethod } from '@/lib/types/request';
import type { ApiError, ApiFile, ApiResponse, Paginated } from '@/lib/types/response';
import { request } from '@/lib/utils/api';
import { dataGetText } from '@/lib/utils/data';
import { type Params, toApiQuery } from '@/lib/utils/query';

const day = 60 * 60 * 24;

export async function sendRequest(
    method: HttpMethod,
    url: string,
    data: FormData,
    submissionId: string,
): Promise<ApiResponse> {
    const idempotencyHash = createHash('md5').update(submissionId);
    const body = new FormData();
    body.append('_method', method);

    for (const [name, value] of data) {
        const apiName = name.replace(/\.(\w+)/g, '[$1]');
        const isEmptyFile = value instanceof File && value.size === 0;

        if (isEmptyFile) continue;

        const content = value instanceof File ? Buffer.from(await value.arrayBuffer()) : value;

        idempotencyHash.update(`&${apiName}=`).update(content);
        body.append(apiName, value);
    }

    const response = await request<unknown>('POST', url, body, idempotencyHash.digest('hex'));

    if (response.status === 401) revalidatePath('/', 'layout');

    return response;
}

export async function searchRecords(
    url: string,
    field: string,
    params: Params,
    search: string = '',
    page: number = 1,
    fallbackField: string = field,
): Promise<ApiResponse<SelectOption[]>> {
    const query = toApiQuery({ ...params, [`filter.${field}`]: search, page: String(page) });
    const response = await request<Paginated<{ id: number }>>('GET', `${url}?${query}`);

    if (response.status === 401) revalidatePath('/', 'layout');
    if (!response.ok) return response;

    const options = response.data.data.map((record) => ({
        id: record.id,
        name: dataGetText(record, field).trim() || dataGetText(record, fallbackField),
    }));

    return { ...response, data: options };
}

export async function downloadFile(url: string, params: Params = {}): Promise<ApiResponse<ApiFile | ApiError>> {
    const response = await request<ApiFile | ApiError>('GET', `${url}?${toApiQuery(params)}`);

    if (response.status === 401) revalidatePath('/', 'layout');

    return response;
}

export async function saveToken(token: string): Promise<void> {
    const cookieStore = await cookies();
    const requestHeaders = await headers();
    const isHttps = requestHeaders.get('x-forwarded-proto') === 'https';

    cookieStore.set('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: isHttps,
        maxAge: 365 * day,
    });
}

export async function logout(): Promise<void> {
    await request<unknown>('POST', 'common/auth/logout').catch(() => null);

    const cookieStore = await cookies();
    cookieStore.delete('token');

    redirect('/common/auth/login');
}

export async function setLocale(locale: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set('locale', locale, { maxAge: 365 * day });
}
