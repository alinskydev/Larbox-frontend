'use server';

import { revalidatePath } from 'next/cache';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import type { HttpMethod } from '@/types/request';
import type { ApiResponse, Paginated } from '@/types/response';
import { request } from '@/utils/api';
import { dataGetText, type Params, toApiQuery } from '@/utils/data';

export interface RecordOption {
    id: number;
    name: string;
}

export async function sendRequest(
    method: HttpMethod,
    url: string,
    data: FormData = new FormData(),
): Promise<ApiResponse> {
    const body = new FormData();
    body.append('_method', method);

    for (const [name, value] of data) {
        const isEmptyFile = value instanceof File && value.size === 0;
        if (isEmptyFile) continue;

        body.append(name.replace(/\.(\w+)/g, '[$1]'), value);
    }

    const response = await request<unknown>('POST', url, body);

    if (response.status === 401) revalidatePath('/', 'layout');

    return response;
}

export async function searchRecords(
    url: string,
    field: string,
    params: Params,
    search: string = '',
): Promise<RecordOption[]> {
    const query = toApiQuery({ ...params, [`filter.${field}`]: search });
    const { ok, data } = await request<Paginated<{ id: number }>>('GET', `${url}?${query}`);

    if (!ok) return [];

    return data.data.map((record) => ({ id: record.id, name: dataGetText(record, field) }));
}

export async function saveToken(token: string): Promise<void> {
    const cookieStore = await cookies();
    const requestHeaders = await headers();

    cookieStore.set('token', token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: requestHeaders.get('x-forwarded-proto') === 'https',
        maxAge: 60 * 60 * 24 * 3,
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
    cookieStore.set('locale', locale, { maxAge: 60 * 60 * 24 * 365 });
}
