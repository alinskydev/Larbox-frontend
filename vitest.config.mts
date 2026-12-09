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
        coverage: {
            provider: 'v8',
            include: ['app/**', 'components/**', 'config/**', 'utils/**', 'proxy.ts', 'next.config.ts'],
            reporter: ['text', 'html'],
            thresholds: {
                lines: 95,
                functions: 95,
                branches: 95,
                statements: 95,
            },
        },
    },
});

export default config;
