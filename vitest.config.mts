import { defineConfig, type ViteUserConfig } from 'vitest/config';

const config: ViteUserConfig = defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        dir: 'tests/unit',
        bail: 1,
        pool: 'threads',
        clearMocks: true,
        mockReset: true,
        restoreMocks: true,
        unstubEnvs: true,
        environment: 'jsdom',
        setupFiles: ['tests/unit/setup.ts'],
        coverage: {
            provider: 'v8',
            include: [
                'src/app/**',
                'src/components/**',
                'src/lib/config/**',
                'src/lib/utils/**',
                'src/proxy.ts',
                'next.config.ts',
            ],
            reporter: ['text', 'html'],
            watermarks: {
                lines: [80, 90],
                functions: [80, 90],
                branches: [80, 90],
                statements: [80, 90],
            },
            thresholds: {
                lines: 90,
                functions: 90,
                branches: 90,
                statements: 90,
            },
        },
    },
});

export default config;
