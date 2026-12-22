import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// PREVIEW=1 builds a self-contained copy (flat .html files, relative links)
// for viewing outside a real web host. Normal builds are for the live site.
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://www.bepragmattic.com',
  integrations: [mdx()],
  build: {
    format: preview ? 'file' : 'directory',
    inlineStylesheets: 'always',
  },
});
