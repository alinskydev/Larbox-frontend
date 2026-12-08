import type { NextConfig } from 'next';
import { maxFilesSizeMb } from './config/app';

const nextConfig: NextConfig = {
    agentRules: false,
    allowedDevOrigins: ['larbox-2.loc'],
    experimental: {
        agentUpgrade: false,
        serverActions: {
            bodySizeLimit: `${maxFilesSizeMb + 1}mb`,
        },
    },
};

export default nextConfig;
