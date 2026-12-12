// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://raymond.example',
  build: {
    // One HTML file with its CSS inside: fewer round trips on slow mobile networks.
    inlineStylesheets: 'always',
    // built scripts go in assets/ (the claude.ai preview reserves names that start with _)
    assets: 'assets',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
