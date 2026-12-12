import { NextRequest } from 'next/server';
import { describe, expect, it, vi } from 'vitest';
import { config, proxy } from '@/proxy';

describe('proxy', () => {
    it('runs only on the sign-in page', () => {
        expect(config.matcher).toBe('/common/auth/login');
    });

    it('removes the token from the render and from the browser keeping other cookies', () => {
        const request = new NextRequest('http://localhost:3000/common/auth/login', {
            headers: { cookie: 'token=1%7Ctoken; locale=en' },
        });

        const response = proxy(request);

        expect(response.headers.get('x-middleware-request-cookie')).toBe('locale=en');
        expect(response.cookies.get('token')).toMatchObject({ value: '', expires: new Date(0) });
        expect(response.cookies.get('locale')).toBeUndefined();
    });

    it('removes the secure token cookie in production', async () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.resetModules();
        const request = new NextRequest('https://localhost:3000/common/auth/login', {
            headers: { cookie: '__Host-token=1%7Ctoken' },
        });

        const response = (await import('@/proxy')).proxy(request);

        expect(response.cookies.get('__Host-token')).toMatchObject({ value: '', secure: true, path: '/' });
    });
});
