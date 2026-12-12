import type { NextConfig } from 'next';
import { apiUrl, maxFilesSizeMb } from './src/lib/config/app';

const nextConfig: NextConfig = {
    agentRules: false,
    allowedDevOrigins: ['larbox-2.loc'],
    env: {
        MAIN_API_URL: apiUrl,
    },
    experimental: {
        agentUpgrade: false,
        serverActions: {
            bodySizeLimit: `${maxFilesSizeMb + 1}mb`,
        },
    },
    headers: () => [
        {
            source: '/:path*',
            headers: [
                {
                    key: 'Content-Security-Policy',
                    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'",
                },
                { key: 'X-Content-Type-Options', value: 'nosniff' },
                ...(process.env.NODE_ENV === 'production'
                    ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }]
                    : []),
            ],
        },
    ],
    poweredByHeader: false,
};

export default nextConfig;
