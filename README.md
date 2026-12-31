# VOLT

Landing page de uma **marca fictícia** de energético, entre a cultura urbana noturna e a performance esportiva. Slogan provisório: BREAK THE LIMIT. O produto não está à venda.

**Estado:** experiência completa implementada. Identidade, logo, sabores e texto do manifesto aprovados. Os renders 3D e os rótulos aguardam a aprovação visual do responsável.

## Funcionalidades

- Navegação fixa com seção atual, linha de progresso da leitura, menu modal no celular, atalho para o conteúdo, endereços por seção e botão "Pausar movimento".
- Animações com mola e rolagem amortecida: nome letra por letra, troca de sabor com abertura de cor, palavras do manifesto, latas em flutuação leve. Tudo para com "Pausar movimento" ou com a preferência de movimento reduzido.
- Latas em 3D em tempo real (WebGL) na Hero e nos Sabores: giram sozinhas, aceitam arrasto com inércia e dão uma volta ao chegar ou com a rolagem. Mesma geometria, luzes, gotas e fita dos renders, que continuam como primeira imagem e como reserva (sem WebGL, com economia de dados ou movimento reduzido).
- Hero com a lata em 3D, entrada, paralaxe na rolagem e reação ao ponteiro e ao toque.
- Manifesto em quatro quadros, cada um com arte própria (cidade, pista, grave, limite rompido). A cidade é uma rua à noite em canvas: janelas que acendem e apagam, trem no elevado, carros, chuva e asfalto molhado, com palco preso à rolagem em tela larga e sequência estática no celular.
- Três sabores (Sódio, Ultravioleta e Giz), cada um com lata, ambiente e nome gigante próprios. Seletor, lata e descrição cabem juntos na tela.
- Apresentação da lata: giro de 360° da lata 3D, desenhado ao vivo e controlado pela rolagem (GSAP + ScrollTrigger, carregados só quando a seção se aproxima), com a página segura por 1,5 s no fim da volta (links, endereços e rolagem para cima passam direto), seguido de três detalhes exploráveis pela lata ou pela ficha. Enquanto o 3D carrega, se falhar, sem WebGL ou com economia de dados, fica a lata parada.
- Universo (rua, noite, treino): três cenas em tela cheia, com os renders 3D originais, que sobem uma sobre a outra com o recorte do raio. Cada uma tem seu movimento (rastros do ônibus, feixes e equalizador, giz e um cronômetro) e leva ao sabor que mostra. Em tela baixa ou com movimento reduzido viram uma sequência comum.
- Encerramento com as três latas (cada uma leva ao seu sabor), a linha que se rompe e rodapé.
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

Recursos gerados fora do build: `node scripts/grain.mjs` (grão), `node scripts/share-card.mjs` (cartão de compartilhamento), `node scripts/label-textures.mjs` (rótulos da lata em tempo real) e os renders 3D, descritos em [assets-src/3d/README.md](assets-src/3d/README.md).

## Publicação

Site estático de página única (seções por âncora; não há rotas nem fallback de SPA). Na Vercel, `vercel.json` define `npm ci`, `npm run build` e saída em `dist/`. O `og:image`, o `og:url` e o `canonical` usam o domínio de produção informado pela Vercel (ou a variável `SITE_URL`). `vercel.json` também envia uma Content-Security-Policy restrita à própria origem; ela pode bloquear a barra de comentários das prévias da Vercel.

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
- Suíte completa: 158 aprovados e 20 pulados (testes que valem para um só tamanho de tela). MVP: 4 aprovados.
- O desempenho abaixo foi medido antes das duas últimas rodadas (animações e novo Universo) e precisa ser refeito. Só o peso dos arquivos foi atualizado.
- Perfil móvel simulado (CPU 4x mais lenta, rede limitada), mediana de 3: LCP 2,06 s, CLS 0 e 265 KB na carga inicial (antes das últimas mudanças: 2,02 s, 0 e 263 KB).
- JavaScript inicial 122 KB e CSS 8 KB (gzip); fontes 89 KB.

**Não verificado:** INP, Safari, Firefox, Edge, aparelho real, leitor de tela, teste com pessoas e auditoria independente.

## Licenças e demonstração

Recursos e origens em [assets-src/LICENSES.md](assets-src/LICENSES.md). Demonstração: https://projeto-1-lilac-seven.vercel.app
