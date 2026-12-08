import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    agentRules: false,
    allowedDevOrigins: ['larbox-2.loc'],
    experimental: {
        agentUpgrade: false,
        serverActions: {
            bodySizeLimit: '3mb',
        },
    },
};

export default nextConfig;
