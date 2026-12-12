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
};

export default nextConfig;
