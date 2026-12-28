# VOLT

Landing page de uma **marca fictícia** de energético, entre a cultura urbana noturna e a performance esportiva. Slogan provisório: BREAK THE LIMIT. O produto não está à venda.

**Estado:** experiência completa implementada. Identidade, logo, sabores e texto do manifesto aprovados. Os renders 3D e os rótulos aguardam a aprovação visual do responsável.

## Funcionalidades

- Navegação fixa com seção atual, menu modal no celular, atalho para o conteúdo, endereços por seção e botão "Pausar movimento".
- Hero com a lata renderizada em 3D, entrada, paralaxe na rolagem e reação ao ponteiro e ao toque.
- Manifesto em quatro quadros, com palco preso à rolagem em tela larga e sequência estática no celular.
- Três sabores (Sódio, Ultravioleta e Giz), cada um com lata e ambiente próprios.
- Apresentação da lata: giro de 360° em 60 quadros controlado pela rolagem (GSAP + ScrollTrigger, carregados só quando a seção se aproxima), seguido de três detalhes exploráveis.
- Universo (rua, noite, treino) com cenas 3D originais.
- Encerramento com a linha que se rompe e rodapé.
- Com movimento reduzido no sistema, não há paralaxe, palco nem sequência.

## Tecnologias

| Biblioteca | Versão | Papel |
|---|---|---|
| React / React DOM | 19 | interface |
| Motion | 15 | microinterações, entradas e transições |
| GSAP + ScrollTrigger | 3.15 | só a sequência da lata (licença "no charge" da GreenSock) |
| Vite | 8 | build e servidor de desenvolvimento |
| TypeScript | 6 | tipagem estrita |
| Anybody e Instrument Sans | 6 (Fontsource) | tipografia auto-hospedada (OFL-1.1) |
| CSS Modules | — | estilos por componente sobre design tokens |
| Playwright + axe | 1.63 / 4.14 | testes e acessibilidade |
| ESLint | 10 | análise estática |
| Sharp | 0.35 | derivados de imagem (fora do build) |

## Instalação e execução

Requer Node 22.12 ou mais recente.

```bash
npm ci
npm run dev
```

| Script | O que faz |
|---|---|
| `dev` / `preview` | servidor de desenvolvimento / serve o build |
| `build` | build completo em `dist/` |
| `build:mvp` | build só com Hero, Sabores e rodapé em `dist-mvp/` |
| `typecheck` / `lint` | tipos / ESLint |
| `test:e2e` | Playwright no build completo (390 px com toque e 1280 px) |
| `test:e2e:mvp` | Playwright no build do MVP |
| `assets:build` | gera AVIF e WebP a partir de imagens master |

Recursos gerados fora do build: `node scripts/grain.mjs` (grão), `node scripts/share-card.mjs` (cartão de compartilhamento) e os renders 3D, descritos em [assets-src/3d/README.md](assets-src/3d/README.md).

## Publicação

Site estático de página única (seções por âncora; não há rotas nem fallback de SPA). Na Vercel, `vercel.json` define `npm ci`, `npm run build` e saída em `dist/`. O `og:image` usa o domínio de produção informado pela Vercel (ou a variável `SITE_URL`).

Os testes usam o Chromium do Playwright.

## Estrutura

```text
src/
  content/     textos e dados tipados
  components/  peças reutilizadas
  layout/      atalho, navegação e rodapé
  sections/    uma pasta por seção
  motion/      tempos, curvas e variantes
  styles/      tokens e base
tests/         e2e/ (completo) e e2e-mvp/
assets-src/    fontes dos recursos e registro de licenças
specs/         especificação, plano, tarefas e registros
```

## Qualidade

Resultados de 2026-12-28, em Chromium:

- `typecheck`, `lint` e `build` sem erros.
- Suíte completa: 77 aprovados, 2 pulados por projeto e 7 falhando de propósito (testes da US3, ainda não implementada). MVP: 4 aprovados.
- Perfil móvel simulado (CPU 4x mais lenta, rede limitada): LCP 1,59 s e CLS 0.
- JavaScript 115 KB e CSS 4 KB (gzip); fontes 89 KB.

**Não verificado:** INP, Safari, Firefox, Edge, aparelho real, leitor de tela, teste com pessoas e auditoria independente.

## Licenças e demonstração

Recursos e origens em [assets-src/LICENSES.md](assets-src/LICENSES.md). Demonstração: https://projeto-1-lilac-seven.vercel.app
