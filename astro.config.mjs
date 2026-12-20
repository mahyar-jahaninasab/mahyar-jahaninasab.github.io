import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://mahyar-jahaninasab.github.io',
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap(), tailwind()],
  // Old pages folded into the one-page home. Keeps existing links working.
  redirects: {
    '/professional_resume': '/#experience',
    '/list_of_publications': '/publications/',
    '/projects': '/#experience',
    '/services': '/',
    '/store': '/',
  },
});
