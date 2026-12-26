import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { resolveSiteUrl } from './src/config/env.mjs';

const site = resolveSiteUrl();

const EXCLUDED_SITEMAP_PATHS = new Set([
  '/invite',
  '/invite/',
  '/en/invite',
  '/en/invite/',
  '/discord',
  '/discord/',
  '/en/discord',
  '/en/discord/',
  '/privacy',
  '/privacy/',
  '/en/privacy',
  '/en/privacy/',
  '/terms',
  '/terms/',
  '/en/terms',
  '/en/terms/',
  '/404',
  '/404/',
  '/en/404',
  '/en/404/',
]);

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !EXCLUDED_SITEMAP_PATHS.has(pathname);
      },
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es',
          en: 'en',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
