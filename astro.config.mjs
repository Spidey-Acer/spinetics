import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.peterkibet.co.ke',
  // The page lives in a folder of the website. Paths in index.astro start with it too.
  base: '/spinetics/',
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 4321,
  },
});
