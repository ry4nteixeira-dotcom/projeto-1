# VOLT

Landing page de uma **marca fictícia** de energético, entre a cultura urbana noturna e a performance esportiva. Slogan provisório: BREAK THE LIMIT. O produto não está à venda.

**Estado: em desenvolvimento.** Identidade visual (cores, fontes e conceito "A linha do limite") aprovada. Logo, nomes dos sabores e imagens ainda são provisórios.

## Funcionalidades implementadas

- Hero com entrada, paralaxe na rolagem e reação da lata ao ponteiro e ao toque.
- Três sabores (ainda sem nomes finais), trocados por toque, mouse ou setas do teclado.
- Lata com três detalhes exploráveis e lista equivalente em texto.
- Universo (rua, noite, treino) com quadros gráficos provisórios, encerramento e rodapé.
- Atalho para o conteúdo, endereços por seção e respeito a movimento reduzido.

Ainda faltam: texto do manifesto, barra de navegação e menu, logo e imagens finais.

## Tecnologias

| Biblioteca | Versão | Papel |
|---|---|---|
| React / React DOM | 19 | interface |
| Motion | 15 | animações |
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
- Suíte completa: 65 aprovados, 2 pulados por projeto e 13 falhando de propósito (testes da US3 e da US4, ainda não implementadas). MVP: 4 aprovados.
- Perfil móvel simulado (CPU 4x mais lenta, rede limitada): LCP 1,60 s e CLS 0.
- JavaScript 114 KB e CSS 4 KB (gzip); fontes 89 KB.

**Não verificado:** INP, Safari, Firefox, Edge, aparelho real, leitor de tela, teste com pessoas e auditoria independente.

## Licenças e demonstração

Recursos e origens em [assets-src/LICENSES.md](assets-src/LICENSES.md). Demonstração: ainda não publicada.
