import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://msavic-portfolio.vercel.app',
  // Astro 7 strips whitespace between inline elements by default; keep HTML semantics.
  compressHTML: true,
});
