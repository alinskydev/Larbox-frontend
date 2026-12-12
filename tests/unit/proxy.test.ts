import { NextRequest } from 'next/server';
import { describe, expect, it, vi } from 'vitest';
import { apiUrl } from '@/lib/config/app';
import { config, proxy } from '@/proxy';

describe('proxy', () => {
    it('runs only on the sign-in page', () => {
        expect(config.matcher).toBe('/common/auth/login');
    });

    it('revokes the token on the backend', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null));
        const request = new NextRequest('http://localhost:3000/common/auth/login', {
            headers: { cookie: 'token=Bearer%201%7Ctoken' },
        });

        await proxy(request);

        expect(fetch).toHaveBeenCalledWith(
            `${apiUrl}/common/auth/logout`,
            expect.objectContaining({
                method: 'POST',
                headers: { Accept: 'application/json', Authorization: 'Bearer 1|token' },
            }),
        );
    });

    it('revokes and removes the token of the admin kept under the mask', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null));
        const request = new NextRequest('http://localhost:3000/common/auth/login', {
            headers: { cookie: 'token=Bearer%202%7Cuser; admin-token=Bearer%201%7Cadmin' },
        });

        const response = await proxy(request);

        expect(fetch).toHaveBeenCalledWith(
            `${apiUrl}/common/auth/logout`,
            expect.objectContaining({ headers: expect.objectContaining({ Authorization: 'Bearer 2|user' }) }),
        );
        expect(fetch).toHaveBeenCalledWith(
            `${apiUrl}/common/auth/logout`,
            expect.objectContaining({ headers: expect.objectContaining({ Authorization: 'Bearer 1|admin' }) }),
        );
        expect(response.cookies.get('token')).toMatchObject({ value: '', expires: new Date(0) });
        expect(response.cookies.get('admin-token')).toMatchObject({ value: '', expires: new Date(0) });
    });

    it('removes the token from the render and from the browser keeping other cookies', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null));
        const request = new NextRequest('http://localhost:3000/common/auth/login', {
            headers: { cookie: 'token=1%7Ctoken; locale=en' },
        });

        const response = await proxy(request);

        expect(response.headers.get('x-middleware-request-cookie')).toBe('locale=en');
        expect(response.cookies.get('token')).toMatchObject({ value: '', expires: new Date(0) });
        expect(response.cookies.get('locale')).toBeUndefined();
    });

    it('removes the token when the backend is unavailable', async () => {
        vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('fetch failed'));
        const request = new NextRequest('http://localhost:3000/common/auth/login', {
            headers: { cookie: 'token=1%7Ctoken' },
        });

        const response = await proxy(request);

        expect(response.cookies.get('token')).toMatchObject({ value: '', expires: new Date(0) });
    });

    it('keeps the token when the sign-in page is opened from another site', async () => {
        vi.spyOn(globalThis, 'fetch');
        const request = new NextRequest('http://localhost:3000/common/auth/login', {
            headers: { cookie: 'token=1%7Ctoken', 'Sec-Fetch-Site': 'cross-site' },
        });

        const response = await proxy(request);

        expect(fetch).not.toHaveBeenCalled();
        expect(response.headers.get('x-middleware-request-cookie')).toBeNull();
        expect(response.cookies.get('token')).toBeUndefined();
    });

    it('does not call the backend without a token', async () => {
        vi.spyOn(globalThis, 'fetch');
        const request = new NextRequest('http://localhost:3000/common/auth/login');

        await proxy(request);

        expect(fetch).not.toHaveBeenCalled();
    });

    it('removes the secure token cookie in production', async () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.resetModules();
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null));
        const request = new NextRequest('https://localhost:3000/common/auth/login', {
            headers: { cookie: '__Host-token=1%7Ctoken' },
        });

        const response = await (await import('@/proxy')).proxy(request);

        expect(response.cookies.get('__Host-token')).toMatchObject({ value: '', secure: true, path: '/' });
    });
});
