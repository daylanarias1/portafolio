// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://daylanarias1.github.io/portafolio/
export default defineConfig({
  site: 'https://daylanarias1.github.io',
  base: '/portafolio',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-CR', en: 'en-US' },
      },
    }),
  ],
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: true },
});
