import { describe, expect, it, vi } from 'vitest';
import { defaultLocale, languages } from '@/lib/config/app';

describe('app config', () => {
    it('takes the API URL from the environment', async () => {
        vi.stubEnv('MAIN_API_URL', 'https://api.example.com');
        vi.resetModules();

        expect((await import('@/lib/config/app')).apiUrl).toBe('https://api.example.com');
    });

    it('falls back to the local API URL', async () => {
        vi.stubEnv('MAIN_API_URL', undefined);
        vi.resetModules();

        expect((await import('@/lib/config/app')).apiUrl).toBe('http://localhost');
    });

    it('keeps the token in the secure cookie of the panel host only in production', async () => {
        vi.stubEnv('NODE_ENV', 'production');
        vi.resetModules();

        const { tokenCookie, adminTokenCookie } = await import('@/lib/config/app');

        expect(tokenCookie).toEqual({ name: '__Host-token', secure: true });
        expect(adminTokenCookie).toEqual({ name: '__Host-admin-token', secure: true });
    });

    it('keeps the token in the plain cookie in development', async () => {
        vi.stubEnv('NODE_ENV', 'development');
        vi.resetModules();

        const { tokenCookie, adminTokenCookie } = await import('@/lib/config/app');

        expect(tokenCookie).toEqual({ name: 'token', secure: false });
        expect(adminTokenCookie).toEqual({ name: 'admin-token', secure: false });
    });

    it('has the default locale among the languages', () => {
        expect(languages).toHaveProperty([defaultLocale]);
    });
});
