import { defineConfig, type ViteUserConfig } from 'vitest/config';

const config: ViteUserConfig = defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        dir: 'tests/unit',
        bail: 1,
        clearMocks: true,
        restoreMocks: true,
        unstubEnvs: true,
        environment: 'jsdom',
        setupFiles: ['tests/unit/setup.ts'],
    },
});

export default config;
