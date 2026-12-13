// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import { cacheCloudflare } from '@astrojs/cloudflare/cache';

import tailwindcss from '@tailwindcss/vite';

import icon from 'astro-icon';

import { satteri } from '@astrojs/markdown-satteri';
import { chartPlugin } from './src/lib/charts/plugin.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://maxlarsson.dev',

  session: false,
  adapter: cloudflare(),
  cache: {
    provider: cacheCloudflare()
  },

  integrations: [icon()],
  markdown: {
    processor: satteri({ hastPlugins: [chartPlugin] })
  },
  vite: {
    plugins: [tailwindcss()]
  },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Atkinson Hyperlegible',
      cssVariable: '--font-atkinson',
      weights: [400, 700]
    }
  ]
});
