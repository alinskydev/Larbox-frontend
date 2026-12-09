import { describe, expect, it } from 'vitest';
import { replacePlaceholders } from '@/lib/utils/data';
import { parseResponse } from '@/lib/utils/response';

describe('parseResponse', () => {
    it('returns the data of a successful response', async () => {
        const response = new Response('{"id":1}', { status: 200 });

        expect(await parseResponse(response, 'ru', replacePlaceholders)).toEqual({
            ok: true,
            status: 200,
            data: { id: 1 },
        });
    });

    it('returns the message and the errors of a failed response', async () => {
        const body = '{"message":"Ошибка","errors":{"name":["Поле обязательно"]}}';
        const response = new Response(body, { status: 422 });

        expect(await parseResponse(response, 'ru', replacePlaceholders)).toEqual({
            ok: false,
            status: 422,
            data: { message: 'Ошибка', errors: { name: ['Поле обязательно'] } },
        });
    });

    it('tells when to retry after Retry-After', async () => {
        const response = new Response('{"message":"Too many"}', { status: 429, headers: { 'Retry-After': '7' } });
        const result = await parseResponse(response, 'ru', replacePlaceholders);

        expect(result.data).toEqual({ message: 'Повторите попытку через 7 секунд' });
    });

    it('puts a default message when the message is empty', async () => {
        const response = new Response('{"message":""}', { status: 500 });
        const result = await parseResponse(response, 'ru', replacePlaceholders);

        expect(result.data).toEqual({ message: 'На сервере что-то не так, попробуйте позже' });
    });

    it('unescapes angle brackets', async () => {
        const response = new Response('{"message":"&lt;b&gt;"}', { status: 400 });
        const result = await parseResponse(response, 'ru', replacePlaceholders);

        expect(result.data).toEqual({ message: '<b>' });
    });

    it('fails on a response that is not JSON', async () => {
        const response = new Response('<html></html>', { status: 200 });

        expect(await parseResponse(response, 'ru', replacePlaceholders)).toEqual({
            ok: false,
            status: 200,
            data: { message: 'Сервер вернул некорректный ответ' },
        });
    });
});
