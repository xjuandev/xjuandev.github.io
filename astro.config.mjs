import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Repo name must be `xjuandev.github.io` so the site lives at the root (no `base` needed).
// If you use another repo name, add: base: '/<repo-name>'
export default defineConfig({
  site: 'https://xjuandev.github.io',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false, // EN at "/", ES at "/es/"
    },
  },
});
