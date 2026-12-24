import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'portfolio',
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    compatibilityDate: '2026-11-10',
    compatibilityFlags: ['global_fetch_strictly_public'],

    domains: [
      'maxlarsson.dev',
      // branch previews only, as <branch>.preview.maxlarsson.dev
      { hostname: 'preview.maxlarsson.dev', production: false, previews: true }
    ],
    workersDev: false,
    previewUrls: false,

    assets: {
      notFoundHandling: '404-page'
    },
    observability: {
      enabled: true
    }
  }
});
