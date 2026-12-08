'use server';

import { revalidatePath } from 'next/cache';
import type { HttpMethod } from '@/types/request';
import type { ApiResponse } from '@/types/response';
import { request } from '@/utils/api';

export async function sendRequest(
    method: HttpMethod,
    url: string,
    data: FormData = new FormData(),
): Promise<ApiResponse> {
    const response = await request<unknown>('POST', url, toApiBody(method, data));

    if (response.status === 401) reloadPage();

    return response;
}

function toApiBody(method: HttpMethod, data: FormData): FormData {
    const body = new FormData();
    body.append('_method', method);

    for (const [name, value] of data) {
        if (isEmptyFile(value)) continue;

        body.append(dotsToBrackets(name), value);
    }

    return body;
}

function isEmptyFile(value: FormDataEntryValue): boolean {
    return value instanceof File && value.size === 0;
}

function dotsToBrackets(name: string): string {
    return name.replace(/\.(\w+)/g, '[$1]');
}

function reloadPage(): void {
    revalidatePath('/', 'layout');
}
