import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { brand } from './src/content/brand.ts';
import { toCssVariables } from './src/motion/tokens.ts';

const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Injeta título, descrição, noscript (brand.ts) e tokens de movimento no HTML. */
function voltHtml(siteUrl: string): Plugin {
  return {
    name: 'volt-html',
    // Só a fonte de títulos é pré-carregada (plan.md).
    transformIndexHtml: (_html, { bundle }) => [
      ...Object.keys(bundle ?? {})
        .filter((file) => /anybody.*\.woff2$/.test(file))
        .map((file) => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `./${file}`, crossorigin: '' },
          injectTo: 'head' as const,
        })),
      { tag: 'title', children: escapeHtml(`${brand.name} | ${brand.slogan}`), injectTo: 'head' },
      {
        tag: 'meta',
        attrs: { name: 'description', content: `${brand.descriptor}. ${brand.fictionNotice}` },
        injectTo: 'head',
      },
      ...[
        ['og:type', 'website'],
        ['og:title', `${brand.name} | ${brand.slogan}`],
        ['og:description', `${brand.descriptor}. ${brand.fictionNotice}`],
        ['og:image', `${siteUrl}images/l06-share.jpg`],
      ].map(([property, content]) => ({ tag: 'meta', attrs: { property, content }, injectTo: 'head' as const })),
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' }, injectTo: 'head' },
      ...[
        ['og:locale', 'pt_BR'],
        ['og:image:width', '1200'],
        ['og:image:height', '630'],
        ['og:image:alt', `Lata de ${brand.name} ao lado do slogan ${brand.slogan}`],
      ].map(([property, content]) => ({ tag: 'meta', attrs: { property, content }, injectTo: 'head' as const })),
      // Endereço canônico só quando o domínio é conhecido no build.
      ...(siteUrl.startsWith('http')
        ? [
            { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' as const },
            { tag: 'meta', attrs: { property: 'og:url', content: siteUrl }, injectTo: 'head' as const },
          ]
        : []),
      { tag: 'style', children: toCssVariables(), injectTo: 'head' },
      {
        tag: 'noscript',
        children: `<p>${escapeHtml(brand.name)}</p><p>${escapeHtml(brand.slogan)}</p>`,
        injectTo: 'body-prepend',
      },
    ],
  };
}

export default defineConfig(({ mode }) => {
  // Prefixo vazio: inclui as variáveis do processo. A Vercel informa o domínio de
  // produção no build, e og:image precisa de URL absoluta.
  const env = loadEnv(mode, '.', '');
  const domain = env['VERCEL_PROJECT_PRODUCTION_URL'];
  return {
    // Caminhos relativos: o build funciona em qualquer subcaminho.
    base: './',
    plugins: [react(), voltHtml(env['SITE_URL'] ?? (domain ? `https://${domain}/` : './'))],
  };
});
