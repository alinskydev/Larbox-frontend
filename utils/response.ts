import type { ApiError, ApiResponse } from '@/types/response';

export async function parseResponse<T>(response: Response, __: (text: string) => string): Promise<ApiResponse<T>> {
    const { ok, status, headers } = response;
    const secondsLeft = headers.get('Retry-After');
    const text = await response.text();
    const unescapedText = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>');

    try {
        const data: unknown = JSON.parse(unescapedText);

        if (ok) return { ok, status, data: data as T };

        const error = data as ApiError;
        const message = error.message || __('На сервере что-то не так, попробуйте позже');
        const timer = secondsLeft ? ` ${__('Осталось секунд')}: ${secondsLeft}` : '';

        return { ok, status, data: { ...error, message: message + timer } };
    } catch {
        return { ok: false, status, data: { message: 'Сервер вернул некорректный ответ' } };
    }
}
