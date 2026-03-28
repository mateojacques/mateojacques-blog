// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mateojacques.com',
  output: 'static',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: true,
    },
  },
});
