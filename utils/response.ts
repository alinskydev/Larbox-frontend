import type { ApiResponse } from '@/types/response';

export async function parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const { ok, status } = response;
    const text = await response.text();
    const unescapedText = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>');

    try {
        return { ok, status, data: JSON.parse(unescapedText) };
    } catch {
        return { ok: false, status, data: { message: 'Сервер вернул некорректный ответ' } };
    }
}
