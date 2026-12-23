import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative URLs, so the build works under https://<user>.github.io/<repo>/ and anywhere else.
  base: './',
  plugins: [svelte()],
  test: { include: ['src/**/*.test.ts'] },
});
