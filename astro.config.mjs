import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

import vercel from '@astrojs/vercel/serverless';

// https://astro.build/config
export default defineConfig({
  output: 'hybrid',
  adapter: vercel(),
  // O `global.css` ja traz a base do Tailwind; injetada em todas as paginas, mexia na inicial.
  integrations: [tailwind({ applyBaseStyles: false })],
});
