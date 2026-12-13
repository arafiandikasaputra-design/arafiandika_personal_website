// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Ganti dengan domain final saat deployment (dipakai untuk canonical URL & sitemap)
  site: 'https://example.com',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});