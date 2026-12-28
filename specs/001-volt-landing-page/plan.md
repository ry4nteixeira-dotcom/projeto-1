# Implementation Plan: Landing Page da VOLT

**Branch**: `claude/trusting-turing-mq4w59` (feature `001-volt-landing-page`) | **Date**: 2026-12-28 | **Spec**: [spec.md](./spec.md)

**Status**: Aprovado pelo responsável em 2026-12-28, com render original em 3D para a lata (critérios em [assets-plan.md](./assets-plan.md#critérios-aprovados-para-a-lata-2026-12-28)).

**Ajustes pós-auditoria (2026-12-28)**: rótulo de linha L00, rota B da lata, registro de licenças, ferramentas de assets e acesso do auditor. Aguardam revisão do responsável.

**Aprovado em 2026-12-28**: MVP publicável = US1 Hero + US2 Sabores (spec.md, "Versões de entrega").

Documentos: [research.md](./research.md) · [data-model.md](./data-model.md) · [quickstart.md](./quickstart.md) · [assets-plan.md](./assets-plan.md)

## Summary

Página única, estática, em React + TypeScript + Vite, com CSS Modules sobre design tokens e Motion for React. A narrativa de scroll usa Motion e `position: sticky`; não há GSAP nem 3D em tempo real na v1. A lata é produzida como render original pré-gerado, com o rótulo vetorial aplicado fora do navegador.

## Technical Context

**Language/Version**: TypeScript ~6.0 em modo `strict`; Node ≥ 22.12 (ambiente atual: 22.22)

**Primary Dependencies**: React 19.3, Vite 8.4, `@vitejs/plugin-react`, `motion` 15, fontes OFL via Fontsource

**Ferramentas de desenvolvimento**: `sharp` (execução manual, derivados e composição de assets), ESLint, Playwright; procedimentos em research.md, "Ferramentas e procedimentos de assets"

**Storage**: N/A (conteúdo estático no código; nada é gravado no navegador)

**Testing**: `tsc`, ESLint, Playwright 1.63 (mesma versão do Chromium pré-instalado) e `@axe-core/playwright`

**Target Platform**: duas versões estáveis mais recentes de Chrome, Edge, Safari e Firefox, desktop e celular

**Project Type**: site estático de página única (front-end)

**Performance Goals**: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1; 60 fps como alvo nas animações

**Constraints**: utilizável a partir de 320 px; WCAG 2.2 AA; sem backend, coleta, rastreamento ou hosts externos em execução

**Scale/Scope**: 1 página, 7 blocos, 3 sabores, cerca de 20 recursos visuais

**Orçamentos** (comprimidos, alvos de projeto a confirmar no build):

| Item | Limite |
|---|---|
| JavaScript total | ≤ 150 KB gzip |
| CSS | ≤ 30 KB gzip |
| Fontes | ≤ 120 KB (2 famílias, subset latino) |
| Imagem do Hero no celular | ≤ 150 KB |
| Carga inicial | ≤ 600 KB |
| Página inteira, percorrida | ≤ 3 MB |

Limites por arquivo dos ambientes dos sabores: [assets-plan.md](./assets-plan.md#derivados-dos-ambientes-a05a07).

## Constitution Check

*Antes da pesquisa e reavaliado após o design: **aprovado, sem violações**. Itens "pendentes" são gates de conclusão, não do plano.*

| Princípio | Como o plano atende | Situação |
|---|---|---|
| I. Identidade autoral | Conceito próprio, sem templates nem kit de UI; tokens para cor, tipo, espaço e movimento; slogan só em `content/brand.ts` | OK |
| II. Motion intencional | Tokens de tempo e curva, propósito declarado por animação, sem `scale(0)`, interrompível, reduced motion ao vivo | OK |
| III. Acessibilidade, responsividade, performance | WCAG 2.2 AA, 320 px, orçamentos, mídia sob demanda | OK no desenho; verificar na implementação |
| IV. Código tipado e sustentável | `strict`, sem `any` sem justificativa, pastas por seção, dependências justificadas em research.md | OK |
| V. Front-end exclusivo | Build estático, sem formulários, cookies ou analytics | OK |
| VI. Validação e auditoria | Playwright faz parte da feature; auditoria do Codex ao fim de cada entrega | Codex **pendente** (não disponível nesta sessão) |
| VII. Controle humano | Nenhum commit, push ou merge sem autorização | OK |
| Stack | React, TS, Vite, Motion; GSAP não adotado | OK |

## Arquitetura

### Project Structure

```text
README.md                      # documentação pública (obrigatória)
docs/screenshots/              # capturas reais usadas no README
specs/001-volt-landing-page/   # spec, plan, research, data-model, quickstart, assets-plan, checklists
index.html
playwright.config.ts           # suíte completa (tests/e2e/)
playwright.mvp.config.ts       # suíte do MVP (tests/e2e-mvp/)
vite.config.ts                 # inclui plugin local: injeta slogan/meta/noscript e tokens de movimento
public/images/                 # derivados finais (AVIF/WebP), com nomes estáveis
assets-src/                    # fontes vetoriais, masters e LICENSES.md (registro único)
scripts/                       # ferramentas opcionais de assets (fora do build)
src/
├── main.tsx
├── App.tsx                    # ordem das seções; única composição da página
├── content/                   # brand.ts, sections.ts, release.ts, flavors.ts, product.ts
├── styles/                    # tokens.css, base.css, fonts.css
├── motion/                    # tokens.ts, variants.ts, MotionProvider.tsx
├── hooks/                     # useReducedMotionLive, useActiveSection, useHashScroll
├── components/                # só o usado em 2+ lugares: Button, ResponsiveImage, SectionShell
├── layout/                    # SiteNav, MenuDialog, SkipLink, Footer
└── sections/
    ├── Hero/
    ├── Manifesto/
    ├── Flavors/
    ├── ProductExperience/
    ├── Lifestyle/
    └── FinalExperience/
tests/e2e/
tests/e2e-mvp/
```

Cada pasta de seção tem `Nome.tsx`, `Nome.module.css` e, se preciso, subcomponentes locais.

**Regras**

- Um componente só sobe para `components/` quando tiver o segundo uso real.
- `SectionShell` cuida apenas de `id`, título acessível e registro da seção ativa; não impõe layout (FR-024).
- Estado local com React; sem biblioteca de estado nem roteador. Endereços são âncoras: `#inicio`, `#manifesto`, `#sabores`, `#lata`, `#universo`, `#final`.
- `content/release.ts` é a fonte única das seções publicadas em cada modo; `App.tsx` e `layout/` leem dela.
- As seções não são carregadas sob demanda (âncoras e alturas ficam estáveis); o carregamento tardio vale para imagens.
- `useHashScroll` reposiciona a página após a montagem, porque o salto nativo ocorre antes de o React renderizar.

### Acessibilidade por componente

| Elemento | Abordagem |
|---|---|
| Navegação | Links nativos, `aria-current`, atalho "pular para o conteúdo", `scroll-padding-top` para o cabeçalho não cobrir o foco |
| Menu móvel | `<dialog>` modal nativo; fecha com Esc; foco vai ao destino ou volta ao botão |
| Sabores | Grupo de radios nativos estilizados; setas do teclado; marca de seleção além da cor; anúncio do nome em região `aria-live` |
| Lata | Botões numerados com `aria-expanded`; os mesmos detalhes existem como lista em texto |
| Movimento contínuo | Botão global "pausar movimento" (FR-022), sem persistência |
| Alvos de toque | Mínimo de 44 × 44 px |

## Direção de arte (proposta)

**Conceito: "A linha do limite".** Uma linha elétrica atravessa a página e se rompe em momentos-chave. Ela une a faixa de chegada ao letreiro noturno e serve de transição entre seções.

| Token | Valor inicial | Referência |
|---|---|---|
| `ink` | `#0B0B12` | noite |
| `sodium` | `#FF5A1F` | luz de poste |
| `ultraviolet` | `#6B3BFF` | pista |
| `chalk` | `#F2EFE6` | giz de treino |

- **Tipografia**: Anybody Variable (títulos; o eixo de largura "estica" sob esforço) e Instrument Sans (texto).
- **Composição por seção**: Hero em camadas, com a lata cortando o título; Manifesto em quadros fixos de tipografia gigante; Sabores com troca de ambiente em tela inteira; Lata em "bancada técnica" assimétrica; Universo em mosaico diagonal com deslocamentos; Final com o slogan ocupando a tela e a linha se rompendo.

Contrastes de cada par texto/fundo serão medidos antes de fixar os valores.

## Plano de animações

### Tempo e curvas

| Token | Valor | Uso |
|---|---|---|
| `dur.press` | 140 ms | pressionado |
| `dur.micro` | 180 ms | hover, foco, indicadores |
| `dur.ui` | 260 ms | menu, painel de detalhe |
| `dur.swap` | 450 ms | troca de sabor |
| `dur.entrance` | 800 ms | entrada do Hero |
| `ease.out` | `cubic-bezier(0.23, 1, 0.32, 1)` | entradas e saídas |
| `ease.inOut` | `cubic-bezier(0.77, 0, 0.175, 1)` | deslocamento de algo já visível |
| `spring.ui` | duração 0,5 s, bounce 0,2 | gestos e reação ao ponteiro |

`ease-in` não é usado. A fonte única é `motion/tokens.ts`; o plugin do Vite gera as variáveis CSS equivalentes.

### Variantes reutilizáveis

| Variante | Efeito | Propósito | Reduced motion |
|---|---|---|---|
| `reveal` | opacidade + 16 px | hierarquia | só opacidade |
| `stagger` | filhos a cada 60 ms | ordem de leitura | sem atraso |
| `cutReveal` | recorte na diagonal da linha | marca | conteúdo estático |
| `flavorSwap` | saída e entrada de lata e ambiente | continuidade | troca instantânea ou fade curto |
| `panel` | cresce a partir do ponto acionado, de 0,96 | orientação | só opacidade |
| `menu` | abre a partir do botão | orientação | só opacidade |

### Microinterações (feedback)

- Botões e links: pressionado em `scale(0.97)`; hover só em `(hover: hover) and (pointer: fine)`; foco visível e imediato.
- Sabores e pontos da lata: indicador de seleção que se desloca; realce no toque equivalente ao hover.
- Imagens: espaço reservado e cor dominante até carregar, o único "estado de carregamento" necessário.
- Ativação por teclado: sem atraso; saltos de navegação são instantâneos.

### Entradas

Hero: título, lata e chamada em até 800 ms. O HTML já nasce legível e clicável, nada bloqueia a rolagem e a imagem da lata não começa invisível, para não atrasar o LCP. Demais seções: `reveal` uma única vez ao entrar na tela.

### Scroll (Motion `useScroll` + `useTransform`)

| Seção | Comportamento | Celular |
|---|---|---|
| Hero | paralaxe leve entre fundo, título e lata | amplitude menor |
| Manifesto | palco `sticky` com 3 a 4 quadros; texto entra por recorte | quadros em sequência, sem palco longo |
| Sabores | nenhuma troca automática pelo scroll | igual |
| Lata | lata `sticky`, detalhes passam ao lado | lata acima, detalhes em lista |
| Universo | colunas em velocidades ligeiramente diferentes | deslocamento mínimo |
| Final | a linha se rompe conforme a entrada | igual, mais curta |

A rolagem nativa nunca é substituída ou travada (FR-005). Texto não fica parcialmente transparente como estado de repouso (contraste).

### Transições entre seções

Sobreposição com `sticky`, cortes diagonais e a linha do limite, sempre em CSS e `transform`. Cada seção funciona sozinha, sem depender de a anterior ter sido vista.

### Decisão da T062 (2026-12-28)

O palco do Manifesto fica legível só com Motion (`useScroll` + `useTransform`) e CSS `position: sticky`: cada quadro tem o próprio trecho de rolagem, o texto só se desloca e nunca fica transparente. GSAP não é adotado.

### Reduced motion

- `useReducedMotionLive` acompanha a preferência em tempo real; `MotionProvider` a aplica via `MotionConfig`.
- Paralaxe, palcos `sticky` longos, deslocamentos e movimento contínuo são removidos, não apenas acelerados.
- Valores ligados ao scroll recebem o estado final; o `MotionConfig` sozinho não os neutraliza.
- CSS usa `@media (prefers-reduced-motion)` para o que não passa pelo Motion.

### Cuidados de performance

- Apenas `transform` e `opacity`; `clip-path` e filtros só após medição.
- Valores de scroll como `MotionValue`, sem `setState` por quadro.
- `LazyMotion` com componentes `m` para reduzir o bundle.
- `will-change` pontual; sem `blur` animado; animações fora da tela pausadas.
- Intensidade menor em telas pequenas.

## Imagens, fontes e carregamento

Inventário completo em [assets-plan.md](./assets-plan.md).

- `<picture>` com AVIF e fallback WebP, `srcset`/`sizes`, `width` e `height` sempre declarados.
- Hero: `preload` no `index.html`, `fetchpriority="high"`, sem `lazy`.
- Abaixo da dobra: `loading="lazy"` e `decoding="async"`.
- Fontes auto-hospedadas, variáveis, subset latino, `font-display: swap`, fallback com métricas ajustadas; só a de títulos é pré-carregada.
- `base: './'` no Vite, para publicar em qualquer subcaminho.
- Sem scripts: `<noscript>` identifica a marca e o slogan.

## Validação

| Verificação | Ferramenta | Critério |
|---|---|---|
| Tipos e build | `tsc -b`, `vite build` | zero erros |
| Lint | ESLint + typescript-eslint + react-hooks | zero erros |
| Fluxos US1 a US7 | Playwright (móvel e desktop) | cenários da spec |
| Larguras 320/390/768/1280/1920 | Playwright | sem rolagem horizontal (SC-009) |
| Reduced motion, teclado, toque | Playwright | SC-006 |
| Acessibilidade | axe + revisão manual (contraste sobre imagem, zoom 200%, leitor de tela) | SC-007 |
| Performance | Lighthouse (execução pontual) e medição no Playwright com rede e CPU limitadas | SC-008 |
| Safari, Firefox, aparelho real | manual, pelo responsável | NFR-007 |
| SC-001 e SC-004 (MVP publicável) | teste com 5 pessoas 18+ sobre `dist-mvp/` (tasks.md, T118) | aprovado antes de publicar |
| SC-001 a SC-004 (aplicação completa) | teste com 5 pessoas (tasks.md, T099) | resultado registrado |
| README.md | roteiro DOC-6 em clone limpo | comandos, links, imagens e créditos conferem |
| MVP publicável | `test:e2e:mvp`, medição de performance, revisões manuais e teste com participantes | NFR-001 a NFR-008 aplicáveis, sem "não verificado"; SC-001 e SC-004 aprovados |
| Auditoria | Codex | achados tratados |

Playwright e os testes serão configurados na implementação. Instruções de execução e preview: [quickstart.md](./quickstart.md).

## Documentação pública (obrigatória)

`README.md` na raiz do repositório é um entregável da feature: sem ele, criado e validado, a feature não está concluída. É escrito em português do Brasil, com qualidade de portfólio. Ainda não foi criado.

### README x quickstart

| | `README.md` | `quickstart.md` |
|---|---|---|
| Leitor | visitante do repositório, recrutador, colaborador | quem desenvolve e valida a feature |
| Objetivo | apresentar o projeto e como rodá-lo | roteiro técnico de validação |
| Conteúdo | visão geral, com o essencial de execução | ambiente Cloud, cenários e resultados esperados |
| Ciclo de vida | permanente, reflete o que existe na branch | acompanha esta feature em `specs/` |

O README não depende do quickstart para ser entendido e não copia os cenários; pode apontar para ele.

### Seções e fontes da verdade

| Seção | Conteúdo | Fonte; regra |
|---|---|---|
| Identidade e apresentação | logotipo L01, slogan, frase de abertura, imagem principal | `content/brand.ts`, assets aprovados; o slogan no README é cópia e é conferido a cada mudança |
| Proposta da VOLT | conceito, público, direção de arte; aviso de marca fictícia | `spec.md`, este plano |
| Screenshots e preview | Hero, Sabores, Lata e Universo, desktop e celular; opcionalmente um vídeo curto ou GIF | capturas reais da aplicação em `docs/screenshots/`, nunca mockups |
| Funcionalidades | só o que está implementado | testes e revisão da página |
| Tecnologias e bibliotecas | nome, versão principal e papel | `package.json` |
| Instalação e execução | pré-requisitos e comandos | executados em um clone limpo |
| Scripts disponíveis | tabela com todos | `package.json`, sem extras |
| Estrutura de pastas | árvore resumida e comentada | árvore real |
| Testes e qualidade | o que é verificado, como rodar, pendências | resultados efetivamente obtidos, com data |
| Acessibilidade e performance | objetivos separados dos resultados medidos | medições registradas; "objetivo" não é "resultado" |
| Créditos, imagens e licenças | origem, autor, licença e link de cada recurso, fontes tipográficas e bibliotecas relevantes | `assets-src/LICENSES.md`; o README o resume e aponta para ele |
| Demonstração publicada | link público | só depois da publicação existir e abrir sem login |

### Regras de conteúdo

- Nada inventado: funcionalidade, comando, resultado, selo ou link que ainda não existe fica de fora, sem texto de preenchimento nem link quebrado.
- Enquanto não houver publicação, a seção de demonstração diz apenas "ainda não publicada". Um artifact privado de revisão não conta como demonstração pública.
- Selos (badges) só quando ligados a algo real e verificável.
- O README é público: sem dados pessoais, e-mails, caminhos internos ou links de sessão.
- Imagens com texto alternativo, caminhos relativos e tamanho otimizado; legível nos temas claro e escuro do GitHub.

### Manutenção

- Toda mudança que afete funcionalidade, dependência, script, estrutura, asset ou publicação atualiza o README na mesma entrega.
- Screenshots são refeitos quando o visual das seções mostradas mudar.
- A auditoria do Codex inclui o README.

### Tarefas a gerar no `/speckit-tasks`

Fase de documentação, obrigatória:

1. **DOC-1** (junto à base do projeto): criar o README inicial, só com o que existir: proposta, aviso de ficção, estado "em desenvolvimento", instalação e scripts reais.
2. **DOC-2** (a cada etapa de entrega): atualizar funcionalidades, scripts, estrutura e créditos.
3. **DOC-3** (após o visual aprovado): capturar e otimizar os screenshots.
4. **DOC-4** (após as verificações): registrar resultados de testes, acessibilidade e performance, com o que não foi verificado.
5. **DOC-5** (só se houver publicação aprovada): adicionar o link da demonstração e testá-lo sem login.
6. **DOC-6** (validação final): seguir o README em um clone limpo; rodar todos os comandos citados; conferir links e imagens; comparar scripts e versões com `package.json`, a árvore com o repositório e os créditos com `LICENSES.md`; verificar a renderização no GitHub; registrar o resultado.

## Contratos

Nenhum. Não há API, CLI nem biblioteca exposta. A única interface externa são as seis âncoras, registradas em data-model.md e testadas pelo Playwright.

## Entrega por etapas

1. Base: projeto, tokens, esqueleto das sete seções com âncoras, testes mínimos, README inicial (DOC-1). A navegação (cabeçalho, menu, atalho, pausa) é da US3.
2. US1 Hero, com a lata definitiva ou o fallback vetorial. **MVP técnico** (revisão, não publica).
3. US2 Sabores. **MVP publicável** (US1 + US2): Hero, Sabores e Footer mínimo, com a seleção de sabores funcionando por toque, mouse e teclado; o modo de build `build:mvp` (saída `dist-mvp/`, suíte própria `test:e2e:mvp`) omite as seções ainda não prontas, seus links e os controles ainda não implementados; antes de publicar, passa por performance com INP e orçamentos, leitor de tela, privacidade, compatibilidade e o teste de SC-001 e SC-004 (tasks.md, T115–T118 e T114); exige sabores e identidade aprovados. Depois, US3 Navegação.
4. US4 Manifesto e US5 Lata.
5. US6 Universo, US7 Final e Footer.
6. Acessibilidade, performance, README final validado (DOC-3, DOC-4, DOC-6), auditoria.

DOC-2 acompanha todas as etapas; DOC-5 depende de publicação aprovada.

## Riscos técnicos

| Risco | Impacto | Mitigação |
|---|---|---|
| Qualidade do render original da lata | Alto: é a peça central | Quadro de prova aprovado antes de produzir as variações; fallback vetorial |
| Ferramenta 3D recusada ou inviável | Alto: bloquearia a lata | Rota B: fallback vetorial aprovado como peça final (assets-plan.md) |
| Sites de fotos fora da rede liberada nesta sessão | Médio: não consigo baixar fotos daqui | Você baixa e envia, ou libera os hosts |
| Fotos com pessoas identificáveis ou logotipos | Alto: licença não cobre | Priorizar silhuetas, costas e detalhes; checklist por foto |
| LCP em app renderizado no cliente | Médio | preload e bundle pequeno; se falhar, pré-renderizar no build |
| Âncoras e recarga no meio da página | Médio | `useHashScroll`, alturas reservadas, testes |
| Palcos `sticky` em Safari móvel e telas baixas | Médio | unidades `svh`, layout sequencial no celular |
| Tipografia gigante em 320 px e zoom | Médio | `clamp()` com parte em `rem`, quebras controladas |
| Motion 15 é recente (dez/2026) | Médio | versões fixadas; conferir o guia de atualização antes de codar |
| Só há Chromium neste ambiente | Médio | teste manual em Safari e Firefox |
| "VOLT" pode coincidir com marcas reais | Médio se publicado | manter aviso de ficção; checar antes de divulgar |

## Aprovações e pendências

**Aprovado em 2026-12-28**: este plano; render original em 3D para a lata; MVP publicável com US1 + US2.

**A confirmar no momento indicado**

| Item | Quando |
|---|---|
| Paleta, tipografia, conceito "A linha do limite" e nomes dos sabores | não confirmados individualmente; antes dos rótulos |
| Quadro de prova da lata (A01) | antes das variações |
| Quem obtém as fotos e seleção final | antes da seção Universo |
| Forma de preview | na primeira entrega visual (tasks.md, T028) |
| Rótulo de linha L00 | antes do modelo da lata |
| Instalação de dependências | início da implementação |
| Commit e push | a cada vez, por autorização explícita |

**Pendente, sem bloquear o trabalho, mas necessária para concluir qualquer funcionalidade**: forma de acesso do auditor ao código e se um segundo Claude revisor complementa ou substitui o Codex (research.md, "Acesso do auditor"; substituir exige emenda à Constitution).

**Pendentes, sem bloquear o desenvolvimento**: licença do repositório; plataforma de publicação da demonstração. Até lá, o README não declara licença do projeto nem link público.

## Complexity Tracking

Nenhuma violação da Constitution a justificar.
