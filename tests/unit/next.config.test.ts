import { describe, expect, it } from 'vitest';
import { apiUrl, maxFilesSizeMb } from '@/lib/config/app';
import nextConfig from '../../next.config';

describe('next config', () => {
    it('gives the API URL to the browser code', () => {
        expect(nextConfig.env).toEqual({ MAIN_API_URL: apiUrl });
    });

    it('lets the server actions take the files of the maximum size with the other fields', () => {
        const bodySizeLimit = String(nextConfig.experimental?.serverActions?.bodySizeLimit);

        expect(bodySizeLimit).toMatch(/^\d+mb$/);
        expect(Number.parseInt(bodySizeLimit)).toBeGreaterThan(maxFilesSizeMb);
    });

    it('forbids framing and MIME sniffing on every page', async () => {
        expect(await nextConfig.headers?.()).toEqual([
            {
                source: '/:path*',
                headers: [
                    { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                ],
            },
        ]);
    });

    it('hides the framework from the response headers', () => {
        expect(nextConfig.poweredByHeader).toBe(false);
    });
});
