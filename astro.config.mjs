import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canlı adres belli olunca SITE_URL ile ver (robots.txt ve llms.txt de güncellenmeli).
export default defineConfig({
  site: process.env.SITE_URL || 'https://akilli-klinik.example',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('404') })],
});
