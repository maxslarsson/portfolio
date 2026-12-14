// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import { cacheCloudflare } from '@astrojs/cloudflare/cache';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://maxlarsson.dev',

  session: false,
  adapter: cloudflare(),
  cache: {
    provider: cacheCloudflare()
  },

  integrations: [mdx(), sitemap()],

  markdown: {
    syntaxHighlight: false
  },

  vite: {
    plugins: [tailwindcss()]
  },

  fonts: [
    {
      // osifont: github.com/hikikomori82/osifont, LGPL 3 with font exception
      provider: fontProviders.local(),
      name: 'osifont',
      cssVariable: '--font-osifont',
      fallbacks: ['Arial Narrow', 'sans-serif'],
      options: {
        variants: [{ weight: 400, style: 'normal', src: ['./src/assets/fonts/osifont.woff'] }]
      }
    },
    {
      provider: fontProviders.fontsource(),
      name: 'B612',
      cssVariable: '--font-b612',
      weights: [400, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['sans-serif']
    },
    {
      provider: fontProviders.fontsource(),
      name: 'B612 Mono',
      cssVariable: '--font-b612-mono',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace']
    }
  ]
});
