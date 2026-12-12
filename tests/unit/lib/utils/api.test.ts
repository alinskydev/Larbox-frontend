import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiUrl } from '@/lib/config/app';
import { get, request } from '@/lib/utils/api';
import { clearEntries, getEntries } from '@/lib/utils/debug';

vi.unmock('@/lib/utils/api');

beforeEach(() => {
    vi.mocked(redirect).mockImplementation(() => {
        throw new Error('NEXT_REDIRECT');
    });
    vi.mocked(notFound).mockImplementation(() => {
        throw new Error('NEXT_NOT_FOUND');
    });
});

describe('request', () => {
    it('sends the token, the locale and the idempotency key', async () => {
        const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ id: 1 }));
        const body = new FormData();
        (await cookies()).set('token', '1|token');

        const response = await request('POST', 'admin/company/company', body, 'key');

        expect(fetch).toHaveBeenCalledWith(`${apiUrl}/admin/company/company`, {
            method: 'POST',
            body,
            signal: expect.any(AbortSignal),
            headers: {
                Accept: 'application/json',
                'Accept-Language': 'en',
                Authorization: '1|token',
                'Idempotency-Key': 'key',
            },
        });
        expect(response).toEqual({ ok: true, status: 200, data: { id: 1 } });
    });

    it('records the request for the debug page only in development', async () => {
        vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json({ id: 1 }));
        clearEntries();

        vi.stubEnv('NODE_ENV', 'production');
        await request('GET', 'common/system');

        expect(getEntries()).toHaveLength(0);

        vi.stubEnv('NODE_ENV', 'development');
        await request('GET', 'common/system');

        expect(getEntries()[0]).toMatchObject({ method: 'GET', path: 'common/system', status: 200 });
    });

    it('returns an attachment as a file in base64', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            new Response('PDF', {
                headers: {
                    'Content-Disposition': 'attachment; filename=product.pdf',
                    'Content-Type': 'application/pdf',
                },
            }),
        );

        expect(await request('GET', 'company/product/product/1?format=pdf')).toEqual({
            ok: true,
            status: 200,
            data: { name: 'product.pdf', type: 'application/pdf', content: 'UERG' },
        });
    });

    it('names the attachment without the file name and the type by default', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(
            new Response(new TextEncoder().encode('PDF'), { headers: { 'Content-Disposition': 'attachment' } }),
        );

        expect(await request('GET', 'company/product/product/1?format=pdf')).toEqual({
            ok: true,
            status: 200,
            data: { name: 'file', type: 'application/octet-stream', content: 'UERG' },
        });
    });

    it('returns the connection error when the server is not reachable', async () => {
        vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('fetch failed'));

        expect(await request('GET', 'common/system')).toEqual({
            ok: false,
            status: 0,
            data: { message: 'Нет связи с сервером' },
        });
    });

    it('stops waiting for the server after 120 seconds with the connection error', async () => {
        const timeout = vi.spyOn(AbortSignal, 'timeout');
        vi.spyOn(globalThis, 'fetch').mockRejectedValue(new DOMException('Timeout', 'TimeoutError'));

        expect(await request('GET', 'common/system')).toEqual({
            ok: false,
            status: 0,
            data: { message: 'Нет связи с сервером' },
        });
        expect(timeout).toHaveBeenCalledWith(120000);
    });
});

describe('get', () => {
    it('redirects the guest to the sign-in page without a request', async () => {
        const fetch = vi.spyOn(globalThis, 'fetch');

        await expect(get('admin/company/company')).rejects.toThrow('NEXT_REDIRECT');
        expect(redirect).toHaveBeenCalledWith('/common/auth/login');
        expect(fetch).not.toHaveBeenCalled();
    });

    it('returns the data requested with the API query', async () => {
        const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ id: 1 }));
        (await cookies()).set('token', '1|token');

        expect(await get('admin/company/company/1', { 'with[]': ['credential'] })).toEqual({ id: 1 });
        expect(fetch.mock.calls[0]?.[0]).toBe(`${apiUrl}/admin/company/company/1?with%5B%5D=credential`);
    });

    it.each([
        [401, '/common/auth/login'],
        [403, '/common/forbidden'],
    ])('redirects on the response %i to %s', async (status, url) => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ message: 'Error' }, { status }));
        (await cookies()).set('token', '1|token');

        await expect(get('admin/company/company')).rejects.toThrow('NEXT_REDIRECT');
        expect(redirect).toHaveBeenCalledWith(url);
    });

    it('opens the not found page on the response 404', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ message: 'Not found' }, { status: 404 }));
        (await cookies()).set('token', '1|token');

        await expect(get('admin/company/company/999999')).rejects.toThrow('NEXT_NOT_FOUND');
        expect(notFound).toHaveBeenCalled();
    });

    it('throws the error with the message for the error page', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ message: 'Server error' }, { status: 500 }));
        (await cookies()).set('token', '1|token');

        await expect(get('admin/company/company')).rejects.toMatchObject({
            message: 'Server error',
            digest: 'Server error',
        });
    });
});
