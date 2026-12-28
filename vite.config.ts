import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { brand } from './src/content/brand.ts';
import { toCssVariables } from './src/motion/tokens.ts';

const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Injeta título, descrição, noscript (brand.ts) e tokens de movimento no HTML. */
function voltHtml(): Plugin {
  return {
    name: 'volt-html',
    transformIndexHtml: () => [
      { tag: 'title', children: escapeHtml(`${brand.name} | ${brand.slogan}`), injectTo: 'head' },
      {
        tag: 'meta',
        attrs: { name: 'description', content: `${brand.descriptor}. ${brand.fictionNotice}` },
        injectTo: 'head',
      },
      { tag: 'style', children: toCssVariables(), injectTo: 'head' },
      {
        tag: 'noscript',
        children: `<p>${escapeHtml(brand.name)}</p><p>${escapeHtml(brand.slogan)}</p>`,
        injectTo: 'body-prepend',
      },
    ],
  };
}

export default defineConfig({
  // Caminhos relativos: o build funciona em qualquer subcaminho.
  base: './',
  plugins: [react(), voltHtml()],
});
