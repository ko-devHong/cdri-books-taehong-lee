import { defineConfig } from 'vitest/config';

// vite.config.ts에는 TanStack Start 플러그인이 있어서, 순수 로직 테스트용 설정을 따로 둔다
const config = defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    include: ['src/**/*.test.ts'],
  },
});

export default config;
