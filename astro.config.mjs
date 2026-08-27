import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://spinetics.spideylabs.tech',
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 4321,
  },
});
