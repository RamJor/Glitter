// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const runtime = /** @type {typeof globalThis & { process?: { env?: Record<string, string | undefined> } }} */ (globalThis);

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://ramjor.github.io',
  base: runtime.process?.env?.GITHUB_ACTIONS ? '/Glitter' : '/',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
