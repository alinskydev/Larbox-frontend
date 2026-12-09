import { describe, expect, it, vi } from 'vitest';
import { defaultLocale, languages } from '@/lib/config/app';

describe('app config', () => {
    it('takes the API URL from the environment', async () => {
        vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.example.com');
        vi.resetModules();

        expect((await import('@/lib/config/app')).apiUrl).toBe('https://api.example.com');
    });

    it('falls back to the local API URL', async () => {
        vi.stubEnv('NEXT_PUBLIC_API_URL', undefined);
        vi.resetModules();

        expect((await import('@/lib/config/app')).apiUrl).toBe('http://localhost');
    });

    it('has the default locale among the languages', () => {
        expect(languages).toHaveProperty([defaultLocale]);
    });
});
