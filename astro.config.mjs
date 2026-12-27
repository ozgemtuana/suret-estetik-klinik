import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canlı adres. Değişirse robots.txt ve llms.txt de güncellenmeli.
export default defineConfig({
  site: process.env.SITE_URL || 'https://suret-estetik-klinik.vercel.app',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('404') })],
});
