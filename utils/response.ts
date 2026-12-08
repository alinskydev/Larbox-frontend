import type { ApiResponse } from '@/types/response';

export async function parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const text = await response.text();
    const unescapedText = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>');

    return {
        ok: response.ok,
        status: response.status,
        data: JSON.parse(unescapedText),
    };
}
