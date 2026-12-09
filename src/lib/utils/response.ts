import type { ApiError, ApiResponse } from '@/lib/types/response';
import type { Replacements } from '@/lib/utils/data';

export async function parseResponse<T>(
    response: Response,
    locale: string,
    __: (text: string, replacements?: Replacements) => string,
): Promise<ApiResponse<T>> {
    const { ok, status, headers } = response;
    const secondsLeft = Number(headers.get('Retry-After'));
    const text = await response.text();
    const unescapedText = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>');

    try {
        const data: unknown = JSON.parse(unescapedText);

        if (ok) return { ok, status, data: data as T };

        const error = data as ApiError;

        if (secondsLeft) {
            const time = new Intl.RelativeTimeFormat(locale).format(secondsLeft, 'second');
            error.message = __('Повторите попытку :time', { time });
        }

        error.message ||= 'На сервере что-то не так, попробуйте позже';

        return { ok, status, data: error };
    } catch {
        return { ok: false, status, data: { message: 'Сервер вернул некорректный ответ' } };
    }
}
