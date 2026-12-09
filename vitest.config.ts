import { defineConfig, type ViteUserConfig } from 'vitest/config';

const config: ViteUserConfig = defineConfig({
    resolve: {
        tsconfigPaths: true,
    },
    test: {
        dir: 'tests/unit',
    },
});

export default config;
