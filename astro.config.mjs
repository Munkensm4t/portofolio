import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GANTI `site` dengan domain finalmu (dipakai untuk sitemap, canonical, dan Open Graph).
export default defineConfig({
  site: 'https://alifdaffa.dev',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
