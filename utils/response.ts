import type { ApiError, ApiResponse } from '@/types/response';

export async function parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const { ok, status } = response;
    const text = await response.text();
    const unescapedText = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>');

    try {
        const data: unknown = JSON.parse(unescapedText);

        if (ok) return { ok, status, data: data as T };

        return { ok, status, data: data as ApiError };
    } catch {
        return { ok: false, status, data: { message: 'Сервер вернул некорректный ответ' } };
    }
}
