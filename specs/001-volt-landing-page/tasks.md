# Tasks: Landing Page da VOLT

**Input**: `specs/001-volt-landing-page/` (spec.md, plan.md, research.md, data-model.md, quickstart.md, assets-plan.md) e `.specify/memory/constitution.md`

**Gerado em**: 2026-12-28 · **Revisado após auditoria e reauditoria**: 2026-12-28 · **Status**: nenhuma tarefa executada

**Testes**: Playwright e axe fazem parte da feature (plan.md, Validação). Em cada história, escrever o teste primeiro e vê-lo falhar.

## Formato e regras de execução

`- [ ] ID [P?] [US?] Objetivo com arquivos`, seguido de **Pronto** (critério verificável) e **Dep** (pré-requisitos).

- **IDs**: são estáveis. As tarefas T106–T118 foram acrescentadas depois; a ordem de execução é dada por **Dep** e pela posição no arquivo, não pelo número.
- **[P]**: pode rodar ao mesmo tempo que outras tarefas [P] cujas dependências já terminaram; não divide arquivo com elas.
- **GATE**: precisa de decisão ou autorização do responsável; nenhum agente decide sozinho. Registro em `specs/001-volt-landing-page/approvals.md`, escrito só pelo coordenador.
- **Codex**: auditoria independente (Constitution VI). Quem implementou corrige, mas não audita. Sem Codex disponível, registrar "pendente" e manter a tarefa desmarcada. **Nenhuma tarefa de trabalho depende de uma auditoria**: o trabalho segue, mas a funcionalidade não é declarada concluída. Acesso do auditor ao código: research.md, "Acesso do auditor".
- **Validação técnica** (`checklists/validation.md`, parte A) é feita por quem implementa e não substitui a auditoria independente (parte B).
- **Duas suítes**: `test:e2e` (`playwright.config.ts`, `tests/e2e/`, build completo) e `test:e2e:mvp` (`playwright.mvp.config.ts`, `tests/e2e-mvp/`, `build:mvp`). Uma nunca roda os testes da outra.
- **Teste de história**: o spec de uma história só é criado quando a história começa; pode falhar durante ela, e a história só termina com ele passando. Spec de história não iniciada não entra na árvore.
- **Filtro de publicação**: `src/content/release.ts` é a fonte única das seções publicadas em cada modo. Nenhuma tarefa remove ou contorna essa leitura; a partir da T113, quem editar `src/layout/`, `src/App.tsx` ou `release.ts` mantém `test:e2e:mvp` passando.
- **Licenças**: registro único em `assets-src/LICENSES.md`, escrito só pelo coordenador. Quem obtém ou produz um recurso entrega a linha completa (campos do assets-plan.md) junto com a tarefa; o coordenador a grava no mesmo momento. A tarefa só é concluída com a linha gravada.
- **Rota da lata**: **A** (render 3D, T033–T035) ou **B** (fallback vetorial aprovado como peça final, T106–T107). Vale uma só; as tarefas da outra são marcadas "não aplicável", com o motivo. "Lata aprovada" significa T035 (rota A) ou T107 (rota B).
- **Commit, push e merge**: somente com autorização explícita, a cada vez (Constitution VII). Nenhuma tarefa os inclui.
- **Pendentes de aprovação**: paleta, tipografia, conceito gráfico e nomes, descrições e cores dos sabores. Até o GATE, usar nomes semânticos, valores neutros provisórios, fontes do sistema e `sabor-1`, `sabor-2`, `sabor-3`. As propostas em plan.md e assets-plan.md não valem como decisão.

### Arquivos de dono único (nunca editados por dois agentes ao mesmo tempo)

`package.json`, `package-lock.json`, `vite.config.ts`, `playwright.config.ts`, `playwright.mvp.config.ts`, `tests/e2e/helpers.ts`, `src/content/release.ts`, `index.html`, `src/App.tsx`, `src/styles/*`, `src/motion/*`, `src/components/*`, `README.md`, `assets-src/LICENSES.md`, `specs/001-volt-landing-page/approvals.md`, `specs/001-volt-landing-page/plan.md` e este `tasks.md` (só o coordenador marca as caixas). Se uma tarefa de história precisar de um deles, ela para e pede ao coordenador, que aplica a mudança em série.

## Phase 1: Setup

**Objetivo**: projeto React + TypeScript + Vite instalável e validável.

- [ ] T001 GATE: obter autorização para instalar as dependências do plan.md e do research.md e registrar em `specs/001-volt-landing-page/approvals.md`
  - **Pronto**: autorização registrada com data e lista de pacotes.
  - **Dep**: nenhuma
- [ ] T002 Criar o projeto com React 19.3, Vite 8.4, TypeScript ~6.0, `motion` 15 e scripts `dev`, `build`, `preview`, `typecheck` em `package.json`, `package-lock.json`, `index.html`, `src/main.tsx`, `src/App.tsx`
  - **Pronto**: versões fixadas no lockfile; `engines.node` ≥ 22.12; `npm ci && npm run build` passa; guia de atualização do Motion 15 conferido.
  - **Dep**: T001
- [ ] T003 Configurar TypeScript `strict` em `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
  - **Pronto**: `npm run typecheck` (`tsc -b`) sem erros; um erro de tipo proposital faz o comando falhar e é removido depois.
  - **Dep**: T002
- [ ] T004 Configurar `@vitejs/plugin-react` e `base: './'` em `vite.config.ts`
  - **Pronto**: `dist/index.html` referencia os recursos por caminho relativo.
  - **Dep**: T003
- [ ] T005 Configurar ESLint 10 com `typescript-eslint` e `react-hooks` em `eslint.config.js` e o script `lint` em `package.json`
  - **Pronto**: `npm run lint` sem erros; `no-explicit-any` ativo (Constitution IV).
  - **Dep**: T004
- [ ] T006 [P] Criar `.gitignore` com `node_modules/`, `dist/`, `dist-mvp/`, `test-results/`, `playwright-report/`, `__pycache__/`, `assets-src/photos/candidates/`, `review-package/`
  - **Pronto**: `git status` não lista artefatos gerados.
  - **Dep**: T002
- [ ] T007 Configurar Playwright 1.63 e `@axe-core/playwright` em `playwright.config.ts`, `tests/e2e/helpers.ts`, `tests/e2e/smoke.spec.ts` e o script `test:e2e` em `package.json`
  - **Pronto**: projetos móvel (390 px) e desktop (1280 px) sobre o build em preview; helpers para larguras, reduced motion, overflow horizontal e axe; smoke passa com `--trace off`; sem `playwright install` no Cloud. `testDir` é `tests/e2e/`; nenhum teste do MVP fica ali.
  - **Dep**: T005

---

## Phase 2: Fundamentação técnica

**Objetivo**: base compartilhada e um esqueleto com os sete blocos, para que cada história trabalhe só na própria pasta. **Bloqueia todas as histórias.**

- [ ] T008 GATE: apresentar para aprovação a paleta, a tipografia e o conceito gráfico propostos em plan.md, com o contraste de cada par texto/fundo medido, e registrar a decisão em `specs/001-volt-landing-page/approvals.md`
  - **Pronto**: cada item marcado como aprovado, alterado ou recusado; nenhum par de texto aprovado abaixo de 4,5:1 (3:1 para texto grande).
  - **Dep**: nenhuma
- [ ] T108 [P] Criar o registro único de licenças em `assets-src/LICENSES.md`
  - **Pronto**: colunas do assets-plan.md e o procedimento (coordenador grava a linha no momento da obtenção; sem linha completa o recurso não entra no build). Criado e mantido só pelo coordenador.
  - **Dep**: nenhuma
- [ ] T009 Criar os design tokens semânticos (cor, tipo, espaço, camadas, breakpoints) e a base em `src/styles/tokens.css` e `src/styles/base.css`
  - **Pronto**: valores de cor e fonte marcados como provisórios; escala fluida com `clamp()` em `rem`; foco visível global; `scroll-padding-top`; `scroll-behavior` suave só sem reduced motion; alvos ≥ 44 px. Variáveis CSS não funcionam em `@media`: os breakpoints ficam documentados em `tokens.css` e só ali se listam os valores usados nas queries; scripts de assets leem as cores de `tokens.css`, sem copiá-las.
  - **Dep**: T004
- [ ] T010 Aplicar a paleta e as fontes aprovadas em `src/styles/tokens.css`, `src/styles/fonts.css` e `package.json`
  - **Pronto**: só valores registrados no GATE; fontes auto-hospedadas, subset latino, `font-display: swap`, ≤ 120 KB, fallback com métricas; licença OFL em linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T008, T009, T108
- [ ] T011 Criar tokens de duração, curva e spring do plan.md em `src/motion/tokens.ts` e gerar as variáveis CSS pelo plugin local em `vite.config.ts`
  - **Pronto**: fonte única; nenhum `ease-in`; variáveis CSS presentes no build.
  - **Dep**: T004, T009
- [ ] T012 Criar as variantes `reveal`, `stagger`, `cutReveal`, `flavorSwap`, `panel`, `menu` em `src/motion/variants.ts`
  - **Pronto**: cada variante com propósito declarado em comentário e forma reduzida; só `transform`/`opacity`; sem `scale(0)`; `cutReveal` sem `clip-path` até medição.
  - **Dep**: T011
- [ ] T013 Criar `src/hooks/useReducedMotionLive.ts` e `src/motion/MotionProvider.tsx` (`MotionConfig`, `LazyMotion`, estado `motionPaused`)
  - **Pronto**: mudança da preferência do sistema reflete sem recarregar; componentes usam `m`; `motionPaused` inicia falso e não é persistido.
  - **Dep**: T011
- [ ] T014 [P] Definir os tipos `Brand`, `Section`, `Flavor`, `ProductDetail`, `ImageAsset` em `src/content/types.ts`
  - **Pronto**: campos iguais aos de data-model.md (`ImageAsset.src`, `ImageAsset.width`, `ImageAsset.height`, `ImageAsset.alt`, `ImageAsset.dominantColor`, `ImageAsset.narrow`); `typecheck` passa. `ImageAsset` admite recorte próprio para tela estreita, com dimensões próprias.
  - **Dep**: T003
- [ ] T015 [P] Criar o conteúdo da marca em `src/content/brand.ts`
  - **Pronto**: data-model.md `Brand.name`, `Brand.slogan`, `Brand.descriptor`, `Brand.signature`, `Brand.fictionNotice` preenchidos; busca por "BREAK THE LIMIT" em `src/` e `index.html` só acha este arquivo.
  - **Dep**: T014
- [ ] T016 [P] Criar a lista de seções em `src/content/sections.ts`
  - **Pronto**: tupla conforme data-model.md `Section.id`, `Section.navLabel`, `Section.title`, na ordem canônica.
  - **Dep**: T014
- [ ] T017 Injetar slogan, título, meta e `<noscript>` a partir de `src/content/brand.ts` pelo plugin em `vite.config.ts` e `index.html`
  - **Pronto**: trocar o slogan em um só lugar muda todas as ocorrências no build; sem JavaScript aparecem nome e slogan.
  - **Dep**: T015, T011
- [ ] T018 Criar `Button`, `ResponsiveImage` e `SectionShell` em `src/components/` e `src/hooks/useActiveSection.ts`
  - **Pronto**: Button com estados hover (só `(hover: hover) and (pointer: fine)`), foco, pressionado `scale(0.97)`; ResponsiveImage com AVIF/WebP, dimensões, `dominantColor` e falha com `alt`; SectionShell define `id` e título acessível sem impor layout; observer registra a seção atual. ResponsiveImage usa `ImageAsset.narrow` de data-model.md em `<source media>` abaixo do breakpoint estreito de `tokens.css`.
  - **Dep**: T009, T012, T013, T014
- [ ] T019 Montar o esqueleto em `src/App.tsx`, `src/main.tsx`, `src/sections/{Hero,Manifesto,Flavors,ProductExperience,Lifestyle,FinalExperience}/` (um `.tsx` e um `.module.css` cada), `src/layout/{SiteNav,MenuDialog,SkipLink,Footer}.tsx` e `src/content/release.ts`
  - **Pronto**: sete blocos na ordem de FR-001; seis âncoras funcionam; `main` único; Footer já mostra `Brand.fictionNotice`; depois desta tarefa nenhuma história edita `App.tsx`. Cada seção ainda não implementada mostra seu título e "em construção", nunca um bloco vazio; a história correspondente substitui esse conteúdo. `App.tsx` e `src/layout/` leem as seções publicadas de `release.ts` (no modo normal, todas).
  - **Dep**: T018, T015, T016
- [ ] T020 Criar o gerador de derivados AVIF/WebP em `scripts/optimize-images.mjs` e o script `assets:build` em `package.json`
  - **Pronto**: dado um master de teste, gera as larguras pedidas com nomes estáveis em `public/images/`; não roda no `build`; `sharp` só como dependência de desenvolvimento.
  - **Dep**: T002, T005
- [ ] T021 DOC-1: criar o `README.md` inicial na raiz
  - **Pronto**: só o que existe: proposta, aviso de ficção, "em desenvolvimento", instalação e scripts reais; demonstração "ainda não publicada"; sem imagens falsas, selos, licença ou dados pessoais.
  - **Dep**: T019, T007, T020, T006
- [ ] T022 Codex: auditar a base (Setup e Fundamentação) e registrar em `specs/001-volt-landing-page/reviews/codex-base.md`
  - **Pronto**: relatório salvo; cada achado corrigido ou recusado com justificativa.
  - **Dep**: T021, T017

---

## Phase 3: User Story 1 - Primeira impressão da marca (Priority: P1 · MVP)

**Goal**: identificar marca, produto, slogan e próximo passo em segundos. Sozinha, a US1 é só o MVP técnico (revisão); publicar exige também a US2.

**Independent Test**: só o Hero, em celular e desktop.

A UI (até T028) usa um fallback vetorial provisório e não espera os renders. Adotar o fallback como peça final exige aprovação (assets-plan.md).

- [ ] T023 [US1] Escrever os testes dos cinco cenários da US1 em `tests/e2e/us1-hero.spec.ts`
  - **Pronto**: cobre 320/390/1280 px, teclado, reduced motion e interação durante a entrada; falha antes da implementação.
  - **Dep**: T019, T007
- [ ] T024 [P] [US1] Desenhar a lata vetorial provisória, sem nome de sabor, em `src/sections/Hero/CanFallback.tsx`
  - **Pronto**: desenho original, proporção 1:2, com texto alternativo; cores só por tokens. Registrar a origem em linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T019, T108
- [ ] T025 [US1] Compor o Hero em camadas em `src/sections/Hero/Hero.tsx` e `Hero.module.css`
  - **Pronto**: nome, `Brand.descriptor`, produto, slogan e chamada visíveis sem rolar; chamada leva a `#sabores`; sem corte nem overflow em 320 px.
  - **Dep**: T023, T024
- [ ] T026 [US1] Implementar a entrada do Hero (≤ 800 ms) em `src/sections/Hero/useHeroEntrance.ts` e `Hero.tsx`
  - **Pronto**: HTML já legível e clicável; imagem principal não começa invisível; rolagem e clique atendidos durante a entrada; reduced motion sem movimento; nada em loop.
  - **Dep**: T025
- [ ] T027 [US1] Adicionar paralaxe de scroll e reação da lata ao ponteiro e toque (`spring.ui`) em `src/sections/Hero/useHeroParallax.ts` e `Hero.tsx`
  - **Pronto**: amplitude menor no celular; interrompível; `MotionValue` sem `setState` por quadro; reduced motion fixa o estado final (FR-018, FR-020).
  - **Dep**: T026
- [ ] T028 [US1] Validar a US1, decidir a forma de preview (GATE) e ajustar `src/sections/Hero/`
  - **Pronto**: parte A de `checklists/validation.md` aplicada e registrada em `specs/001-volt-landing-page/reviews/validation-us1.md`; capturas móvel e desktop enviadas ao responsável; forma de preview (capturas, artifact privado ou execução local) registrada em `approvals.md`. Sem decisão, seguir só com capturas.
  - **Dep**: T027
- [ ] T029 [P] [US1] GATE: desenhar logotipo, símbolo e linha gráfica (L01, L02, T02) em `assets-src/vector/`, exportar para `public/images/` e obter aprovação
  - **Pronto**: SVGs em curvas, PNG 180 e 512 do símbolo; linha completa em `assets-src/LICENSES.md`; aprovação em `approvals.md`.
  - **Dep**: T008, T020, T007, T108
- [ ] T109 [US1] GATE: criar o rótulo de linha L00 (marca, sem nome de sabor) para a lata principal em `assets-src/vector/labels/`, com rasterização em `scripts/rasterize-labels.mjs`, e obter aprovação
  - **Pronto**: só L01, L02, T02 e "bebida conceitual", com cores aprovadas em T008; nenhum nome, descrição ou cor de sabor; sem tabela nutricional, volume ou alegação; linha completa em `assets-src/LICENSES.md`; aprovação em `approvals.md`. Rasterização no Chromium do Playwright com a fonte aprovada (T010) incorporada; nenhuma outra ferramenta.
  - **Dep**: T029, T007, T010
- [ ] T032 [P] [US1] GATE: autorizar a ferramenta 3D (Blender ou `bpy`), testar um render mínimo e registrar em `assets-src/3d/README.md`
  - **Pronto**: versão fixada; render de teste com alpha reproduzido pelos passos escritos; autorização em `approvals.md`. Se a ferramenta for recusada ou o teste falhar, registrar e seguir para T106.
  - **Dep**: nenhuma
- [ ] T033 [US1] Modelar a lata, materiais, luz e câmeras em `assets-src/3d/can.blend` e `assets-src/3d/render.py`
  - **Pronto**: modelo próprio, sem assets de terceiros (C1); rótulo aplicado como textura externa (C3), usando L00 em A01; câmeras de A01–A04 e A08–A10 já definidas, para que T045 e T069 só executem o script; render por linha de comando (C5); tamanho dos fontes avaliado antes de versionar. Se o modelo se mostrar inviável, registrar e seguir para T106.
  - **Dep**: T032, T109
- [ ] T034 [US1] GATE: renderizar o quadro de prova de A01 em `assets-src/masters/a01-proof.png` e obter aprovação
  - **Pronto**: vista 3/4; texto legível no tamanho de exibição em celular; aprovação em `approvals.md`. Se o quadro for recusado e o responsável não quiser nova rodada, seguir para T106.
  - **Dep**: T033
- [ ] T035 [US1] Renderizar A01 final e gerar derivados em `assets-src/masters/a01-can-hero.png` e `public/images/`
  - **Pronto**: 1600×3200 com alpha; larguras 360/560/800/1120 em AVIF+WebP; variante móvel ≤ 150 KB; linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T034, T020
- [ ] T106 [US1] GATE (só se T032, T033 ou T034 encerrar sem aprovação): aprovar o fallback vetorial como peça final da lata e registrar em `specs/001-volt-landing-page/approvals.md`
  - **Pronto**: rota B registrada, com o motivo; T033–T035 ainda abertas marcadas "não aplicável". Sem aprovação, o fallback continua provisório e a lata fica pendente.
  - **Dep**: T032, T033 ou T034 encerrada sem aprovação
- [ ] T107 [US1] Só na rota B: finalizar a lata vetorial com o rótulo L00 em `src/sections/Hero/CanFallback.tsx` e exportar a versão de compartilhamento para `public/images/`
  - **Pronto**: proporção 1:2; texto legível no celular; `alt`; aprovada pelo responsável; linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T106, T109
- [ ] T036 [US1] Integrar a lata aprovada (A01 na rota A; T107 na rota B) em `src/sections/Hero/Hero.tsx` e `index.html`
  - **Pronto**: rota A: `preload`, `fetchpriority="high"`, sem `lazy`; nas duas rotas: `width`/`height` declarados, `alt` descritivo (data-model.md `ImageAsset.alt`); parte A de `checklists/validation.md` reaplicada.
  - **Dep**: T028, T035 ou T107
- [ ] T110 [US1] Integrar L01 no Hero e na navegação e L02 como favicon em `src/sections/Hero/Hero.tsx`, `src/layout/SiteNav.tsx` e `index.html`
  - **Pronto**: logotipo com nome acessível "VOLT"; favicon SVG e PNG 180/512 carregam no build; `us1-hero.spec.ts` passa.
  - **Dep**: T029, T036
- [ ] T037 [US1] DOC-2: atualizar funcionalidades, scripts, estrutura e créditos (etapa Hero) em `README.md`
  - **Pronto**: README confere com `package.json` e a árvore; só o implementado; créditos conferem com `assets-src/LICENSES.md`. Inclui "Identidade e apresentação" (logotipo L01, slogan, frase de abertura e a imagem principal aprovada, com `alt`) e "Tecnologias e bibliotecas" (nome, versão principal e papel, só o que está em `package.json` e é usado).
  - **Dep**: T028, T036, T110, T021
- [ ] T038 [US1] Codex: auditar a US1 e registrar em `specs/001-volt-landing-page/reviews/codex-us1.md`
  - **Pronto**: relatório salvo; achados corrigidos ou recusados com justificativa.
  - **Dep**: T037

---

## Phase 4: User Story 2 - Explorar os três sabores (Priority: P2)

**Goal**: alternar entre os três sabores e ver a identidade de cada um.

**Independent Test**: só a seção de sabores, por toque, mouse e teclado.

Estrutura e testes usam `sabor-1..3` provisórios; o conteúdo final depende do GATE dos sabores.

- [ ] T030 [US2] GATE: aprovar nomes, descrições sensoriais, paletas e conceito de ambiente dos três sabores e registrar em `specs/001-volt-landing-page/approvals.md`
  - **Pronto**: três sabores aprovados; descrições sem ingredientes ou efeitos; contraste `fg`/`bg` AA medido.
  - **Dep**: T008
- [ ] T031 [US2] Criar a arte plana dos três rótulos (L03–L05) em `assets-src/vector/labels/`
  - **Pronto**: proporção 3:2; mesmo sistema gráfico de L00; logo, sabor e "bebida conceitual"; sem tabela nutricional, volume ou alegação; rasterização pelo script da T109, com a fonte aprovada; linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T029, T030, T109, T007, T010
- [ ] T039 [P] [US2] Escrever os testes dos cinco cenários da US2 em `tests/e2e/us2-flavors.spec.ts`
  - **Pronto**: cobre setas, toque, anúncio `aria-live`, trocas rápidas e redimensionamento; falha antes da implementação.
  - **Dep**: T019, T007
- [ ] T040 [P] [US2] Criar o conteúdo tipado dos sabores em `src/content/flavors.ts`
  - **Pronto**: data-model.md `Flavor.id`, `Flavor.name`, `Flavor.sensory`, `Flavor.palette.bg`, `Flavor.palette.fg`, `Flavor.palette.accent`, `Flavor.canImage`, `Flavor.ambienceImage`; tupla de 3; placeholders identificados como provisórios.
  - **Dep**: T019
- [ ] T041 [US2] Criar o seletor com radios nativos em `src/sections/Flavors/FlavorPicker.tsx` e `FlavorPicker.module.css`
  - **Pronto**: um sabor já selecionado; marca além da cor; foco visível; troca por teclado sem atraso; alvos ≥ 44 px; realce no toque.
  - **Dep**: T040, T039
- [ ] T042 [US2] Montar o palco que muda nome, descrição, lata, paleta e ambiente em `src/sections/Flavors/Flavors.tsx`, `FlavorStage.tsx` e `Flavors.module.css`
  - **Pronto**: tudo muda junto; anúncio do nome; escolha mantida ao redimensionar; nenhuma troca por scroll; fallbacks em CSS/SVG locais.
  - **Dep**: T041
- [ ] T043 [US2] Aplicar `flavorSwap` e o indicador deslizante em `src/sections/Flavors/FlavorStage.tsx` e `FlavorPicker.tsx`
  - **Pronto**: 450 ms, interrompível, a última escolha vence; reduced motion troca na hora ou com fade curto.
  - **Dep**: T042
- [ ] T044 [US2] Validar a US2 e ajustar `src/sections/Flavors/`
  - **Pronto**: parte A de `checklists/validation.md` aplicada (incluindo os três estados de sabor) e registrada em `reviews/validation-us2.md`.
  - **Dep**: T043
- [ ] T045 [P] [US2] Produzir as latas dos três sabores (A02–A04) em `assets-src/masters/` e `public/images/`
  - **Pronto**: rota A: `render.py` sem edição, mesma geometria e câmera de A01 (C2), 1200×2400 alpha, AVIF+WebP 360/560/800/1120; rota B: a lata de T107 recolorida com L03–L05. Nas duas: rótulo legível no celular em cada sabor; linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T031, T020, T034 (rota A) ou T107 (rota B)
- [ ] T046 [P] [US2] Criar os três ambientes procedurais (A05–A07) em `scripts/ambience/`, `assets-src/masters/` e `public/images/`
  - **Pronto**: masters 16:9 2400×1350 e 4:5 1200×1500; derivados AVIF+WebP nas larguras e limites de peso do assets-plan.md; composição original e reproduzível, conforme research.md; linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T030, T020, T108
- [ ] T047 [US2] Integrar conteúdo aprovado e imagens em `src/content/flavors.ts`
  - **Pronto**: sem placeholders; data-model.md `ImageAsset.width`, `ImageAsset.height`, `ImageAsset.dominantColor` e, nos ambientes, `ImageAsset.narrow` (recorte 4:5) preenchidos; contraste AA nos três estados; imagens abaixo da dobra com `lazy`; `us2-flavors.spec.ts` passa. Parte A de `checklists/validation.md` reaplicada.
  - **Dep**: T045, T046, T044, T010
- [ ] T048 [US2] Codex: auditar a US2 e registrar em `specs/001-volt-landing-page/reviews/codex-us2.md`
  - **Pronto**: relatório salvo; achados corrigidos ou recusados com justificativa.
  - **Dep**: T047

---

## Marco: MVP publicável (US1 + US2)

Definição aprovada em 2026-12-28 (spec.md, "Versões de entrega"): a chamada do Hero leva aos sabores (US1, cenário 2), por isso a versão publicável inclui a US2.

- [ ] T113 Criar o modo de build do MVP (`build:mvp`) e sua suíte própria em `src/content/release.ts`, `vite.config.ts`, `src/layout/Footer.tsx`, `playwright.mvp.config.ts`, `tests/e2e-mvp/mvp.spec.ts` e `package.json`
  - **Pronto**: `build:mvp` gera `dist-mvp/` (não sobrescreve `dist/`) só com Hero, Flavors e Footer mínimo, com assinatura e `Brand.fictionNotice`; nenhuma seção vazia ou "em construção"; nenhum link, item de menu ou controle que aponte para seção ausente ou não funcione; a chamada do Hero leva aos sabores com conteúdo. `test:e2e:mvp` faz o `build:mvp`, serve `dist-mvp/` em porta própria e roda só `tests/e2e-mvp/`, em 390 px com toque e em 1280 px com mouse e teclado. `dev`, `build` e `test:e2e` seguem com os sete blocos.
  - **Dep**: T007, T017, T019, T044
- [ ] T115 [P] Medir performance e orçamentos do MVP e registrar em `specs/001-volt-landing-page/reviews/performance-mvp.md`
  - **Pronto**: sobre `dist-mvp/`, em perfil móvel com rede e CPU limitadas: LCP ≤ 2,5 s, CLS ≤ 0,1 e INP ≤ 200 ms, este aproximado em laboratório pela maior latência das interações (chamada do Hero e cada troca de sabor), medida com `PerformanceObserver`, sem dependência nova; JS ≤ 150 KB, CSS ≤ 30 KB, fontes ≤ 120 KB, inicial ≤ 600 KB, página percorrida ≤ 3 MB, imagens dentro dos limites do assets-plan.md. Método e valores anotados; falha é corrigida e medida de novo.
  - **Dep**: T113, T036, T047, T110
- [ ] T116 [P] Revisar o MVP manualmente com leitor de tela e registrar em `specs/001-volt-landing-page/reviews/accessibility-mvp.md`
  - **Pronto**: feito por pessoa (responsável ou indicada), com NVDA ou VoiceOver em desktop e VoiceOver ou TalkBack em celular: estrutura, textos alternativos, ordem de foco, chamada do Hero, seleção e anúncio dos sabores; também nenhum flash > 3/s (NFR-005). Leitores e versões anotados; falhas corrigidas e revistas. Sem a revisão: "não verificado", e o MVP não é publicável.
  - **Dep**: T113, T036, T047, T110
- [ ] T117 [P] Coletar os testes de compatibilidade do MVP e registrar em `specs/001-volt-landing-page/reviews/compat-mvp.md`
  - **Pronto**: duas versões estáveis mais recentes de Chrome, Edge, Safari e Firefox, desktop e celular (NFR-007), com versão e aparelho anotados; feito pelo responsável, pela forma de preview da T028 (execução local com código do repositório exige commit e push autorizados). Falhas corrigidas. Combinação "não verificada" impede publicar.
  - **Dep**: T113, T036, T047, T110
- [ ] T118 [P] Testar SC-001 e SC-004 no MVP com cinco participantes adultos e registrar em `specs/001-volt-landing-page/reviews/user-test-mvp.md`
  - **Pronto**: feito por pessoa (responsável ou indicada) sobre `dist-mvp/`, sem publicar, com Hero e os três sabores implementados e integrados, e com os assets finais (lata do Hero, A02–A07, L00 e L01) aprovados pelo responsável e registrados em `approvals.md`; nenhum placeholder. Cinco participantes 18+ do público-alvo, registro sem nomes nem dados pessoais.
    - **SC-001**: cada participante vê o Hero por 10 segundos e diz o que é a marca e que atitude ela transmite. Aprova com pelo menos 4 de 5 identificando marca de energético **e** reconhecendo a atitude.
    - **SC-004**: o cronômetro começa na chegada à seção de sabores e não há ajuda. Aprova com 5 de 5 vendo os três sabores em até 30 segundos.
    - **Antes do primeiro participante**, o responsável aprova e o registro fixa: texto das perguntas, respostas que contam como reconhecer a atitude, o que conta como "ver" um sabor e o que marca a chegada à seção. Não mudam durante o teste.
    - **Registro**: resultado por participante (SC-001 sim/não; SC-004 tempo), aparelho e versão testada. Reprovação em qualquer critério mantém a tarefa desmarcada; após a correção, o teste é refeito.
  - **Dep**: T113, T036, T047, T110
- [ ] T114 Validar e consolidar o MVP publicável em `tests/e2e-mvp/mvp.spec.ts`, `README.md` e `specs/001-volt-landing-page/reviews/validation-mvp.md`
  - **Pronto**: `test:e2e:mvp` passa: a chamada do Hero chega aos sabores, os três são selecionáveis, nenhum link está sem destino, axe sem violação crítica ou séria, e privacidade verificada (nenhuma requisição a host externo, cookie, `localStorage`, `sessionStorage`, `<form>` ou campo; NFR-006), com helper de `tests/e2e/helpers.ts` compartilhado com a T092; `dist-mvp/` funciona em servidor estático (NFR-008); parte A de `checklists/validation.md` aplicada; T115–T117 sem falha nem "não verificado", repetidas se houver mudança depois delas; T118 aprovada (SC-001 e SC-004), repetida se Hero ou Sabores mudarem depois dela; nenhum placeholder ou valor provisório; README descreve Hero e Sabores; textos e licenças conferidos. Publicar ainda exige autorização do responsável; declarar as funcionalidades concluídas exige T022, T038 e T048 tratadas. No README, identidade, logotipo, imagem principal e tecnologias correspondem ao que o MVP usa.
  - **Dep**: T113, T036, T037, T047, T110, T115, T116, T117, T118

---

## Phase 5: User Story 3 - Navegar pela experiência (Priority: P3)

**Goal**: saber onde está e saltar para qualquer seção.

**Independent Test**: acessar cada seção pela navegação, em celular e desktop, por toque, clique e teclado (links do Footer são verificados na US7).

- [ ] T049 [P] [US3] Escrever os testes dos cinco cenários da US3 em `tests/e2e/us3-navigation.spec.ts`
  - **Pronto**: cobre âncora direta, recarga no meio, seção ativa, skip link, menu com Esc e foco, SC-005; falha antes da implementação.
  - **Dep**: T019, T007
- [ ] T050 [P] [US3] Implementar o reposicionamento por âncora em `src/hooks/useHashScroll.ts` e chamá-lo em `src/layout/SiteNav.tsx`
  - **Pronto**: `/#lata` abre na seção, visível; saltos instantâneos para teclado; rolagem nunca travada (FR-005).
  - **Dep**: T019, T110
- [ ] T051 [P] [US3] Implementar o atalho para o conteúdo em `src/layout/SkipLink.tsx`
  - **Pronto**: primeiro elemento focável; visível ao focar; foco vai para `main`. Respeita `release.ts`: nada aponta para seção não publicada.
  - **Dep**: T019
- [ ] T052 [US3] Implementar a navegação com seção atual em `src/layout/SiteNav.tsx` e `SiteNav.module.css`
  - **Pronto**: links de `src/content/sections.ts`; `aria-current`; indicador além da cor; não cobre o foco (WCAG 2.4.11). Links com hover (só com ponteiro), foco e pressionado (FR-019). Mantém L01 (T110). Links, atalho e pausa vêm filtrados por `release.ts`.
  - **Dep**: T050, T049
- [ ] T053 [US3] Implementar o menu móvel com `<dialog>` modal em `src/layout/MenuDialog.tsx` e `MenuDialog.module.css`
  - **Pronto**: Esc e botão fecham; escolher destino fecha; foco vai ao destino ou volta ao botão; variante `menu` a partir do gatilho. Respeita `release.ts`: nada aponta para seção não publicada.
  - **Dep**: T052
- [ ] T054 [US3] Adicionar o botão global "pausar movimento" em `src/layout/SiteNav.tsx`
  - **Pronto**: alterna `motionPaused`; estado anunciado; qualquer movimento contínuo para (FR-022); sem persistência. Respeita `release.ts`: nada aponta para seção não publicada.
  - **Dep**: T052, T013
- [ ] T111 [US3] Validar a US3 e ajustar `src/layout/` e `src/hooks/useHashScroll.ts`
  - **Pronto**: parte A de `checklists/validation.md` e `us3-navigation.spec.ts` passam; registro em `reviews/validation-us3.md`. `test:e2e:mvp` continua passando.
  - **Dep**: T051, T053, T054, T113
- [ ] T055 [US3] DOC-2: atualizar funcionalidades, scripts, estrutura e créditos (etapa Sabores e Navegação) em `README.md`
  - **Pronto**: README confere com o repositório; só o implementado. "Tecnologias e bibliotecas" conferida com o uso real.
  - **Dep**: T044, T047, T111, T021
- [ ] T056 [US3] Codex: auditar a US3 e o README desta etapa e registrar em `specs/001-volt-landing-page/reviews/codex-us3.md`
  - **Pronto**: relatório salvo; achados tratados.
  - **Dep**: T055

---

## Phase 6: User Story 4 - Absorver o manifesto (Priority: P4)

**Goal**: um manifesto que se revela no ritmo da rolagem.

**Independent Test**: rolar só o Manifesto, para frente, para trás e rápido.

- [ ] T057 [P] [US4] Escrever os testes dos três cenários da US4 em `tests/e2e/us4-manifesto.spec.ts`
  - **Pronto**: cobre rolagem rápida, volta e reduced motion; verifica que o texto termina opaco; falha antes da implementação.
  - **Dep**: T019, T007
- [ ] T058 [P] [US4] GATE: redigir os 3 a 4 quadros do manifesto em pt-BR em `src/sections/Manifesto/frames.ts` e obter revisão
  - **Pronto**: une noite e performance; sem alegações (FR-013); slogan vindo de `brand.ts`; texto revisado pelo responsável. Revisão registrada em `approvals.md`.
  - **Dep**: T019
- [ ] T059 [P] [US4] Desenhar marcações esportivas e elementos urbanos (T03, T04) em `assets-src/vector/` e `public/images/`
  - **Pronto**: SVGs originais, sem texto em T04; linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T008, T108
- [ ] T060 [US4] Montar o layout sequencial e estático do Manifesto em `src/sections/Manifesto/Manifesto.tsx` e `Manifesto.module.css`
  - **Pronto**: todo o texto legível sem animação; é a versão de celular e de reduced motion; composição própria (FR-024).
  - **Dep**: T057, T058
- [ ] T061 [US4] Implementar o palco `sticky` com `useScroll`/`useTransform` e `cutReveal` em `src/sections/Manifesto/useManifestoScroll.ts` e `Manifesto.tsx`
  - **Pronto**: só telas largas; unidades `svh`; nenhum quadro preso invisível; reduced motion usa o layout estático.
  - **Dep**: T060, T008
- [ ] T062 [US4] Avaliar se o palco fica legível só com Motion e registrar a decisão em `specs/001-volt-landing-page/plan.md`
  - **Pronto**: decisão escrita. GSAP só se Motion e CSS não bastarem, com justificativa, aprovação, sem dividir propriedade do mesmo elemento; a troca vira tarefa nova. Padrão: não adotar.
  - **Dep**: T061
- [ ] T063 [US4] Integrar T03/T04 e validar a US4 em `src/sections/Manifesto/`
  - **Pronto**: parte A de `checklists/validation.md` e `us4-manifesto.spec.ts` passam; só `transform`/`opacity` ou medição registrada; registro em `reviews/validation-us4.md`.
  - **Dep**: T062, T059
- [ ] T064 [US4] Codex: auditar a US4 e registrar em `specs/001-volt-landing-page/reviews/codex-us4.md`
  - **Pronto**: relatório salvo; achados tratados.
  - **Dep**: T063

---

## Phase 7: User Story 5 - Conhecer a lata (Priority: P5)

**Goal**: examinar a lata e pelo menos três detalhes.

**Independent Test**: só a seção de produto, acessando todos os detalhes.

- [ ] T065 [P] [US5] Escrever os testes dos três cenários da US5 em `tests/e2e/us5-product.spec.ts`
  - **Pronto**: cobre toque, clique, teclado, um só painel aberto e lista em texto; falha antes da implementação.
  - **Dep**: T019, T007
- [ ] T066 [P] [US5] Criar os detalhes conceituais em `src/content/product.ts`
  - **Pronto**: ≥ 3 itens: data-model.md `ProductDetail.id`, `ProductDetail.title`, `ProductDetail.description`, `ProductDetail.view`, `ProductDetail.hotspot`; sem alegações; aviso de produto conceitual.
  - **Dep**: T019
- [ ] T067 [US5] Construir a bancada assimétrica com pontos numerados e lista em texto em `src/sections/ProductExperience/ProductExperience.tsx`, `Hotspots.tsx` e `.module.css`
  - **Pronto**: `aria-expanded`; no máximo um aberto; alvos ≥ 44 px; celular com lata acima e lista; fallback vetorial local. Pontos com hover (só com ponteiro), foco e pressionado (FR-019).
  - **Dep**: T065, T066
- [ ] T068 [US5] Adicionar lata `sticky`, painel `panel` e realce em `src/sections/ProductExperience/useProductMotion.ts` e nos componentes da seção
  - **Pronto**: painel cresce do ponto, de 0,96; interrompível; teclado sem atraso; reduced motion só opacidade.
  - **Dep**: T067
- [ ] T069 [P] [US5] Produzir frente, topo e acabamento (A08–A10) em `assets-src/masters/` e `public/images/`
  - **Pronto**: rota A: `render.py` sem edição; A08 1200×2400 (derivados 360/560/800/1120), A09 1600×1600 e A10 1600×2000 (480/800/1200/1600), AVIF+WebP; rota B: vistas vetoriais conforme as alternativas do assets-plan.md. Linha completa em `assets-src/LICENSES.md`.
  - **Dep**: T020, T034 (rota A) ou T107 (rota B)
- [ ] T070 [US5] Integrar A08–A10 e T03, calibrar `hotspot` e validar em `src/content/product.ts` e `src/sections/ProductExperience/`
  - **Pronto**: pontos alinhados em 320, 768 e 1280 px (data-model.md `ProductDetail.hotspot`); marcações T03 decorativas; parte A de `checklists/validation.md` e `us5-product.spec.ts` passam; registro em `reviews/validation-us5.md`.
  - **Dep**: T068, T069, T059
- [ ] T071 [US5] DOC-2: atualizar funcionalidades, estrutura e créditos (etapa Manifesto e Lata) em `README.md`
  - **Pronto**: README confere com o repositório; só o implementado. "Tecnologias e bibliotecas" conferida com o uso real.
  - **Dep**: T063, T070, T021
- [ ] T072 [US5] Codex: auditar a US5 e o README desta etapa e registrar em `specs/001-volt-landing-page/reviews/codex-us5.md`
  - **Pronto**: relatório salvo; achados tratados.
  - **Dep**: T071

---

## Phase 8: User Story 6 - Entrar no universo VOLT (Priority: P6)

**Goal**: reconhecer rua, noite, música e esporte na marca.

**Independent Test**: exibir só a seção Lifestyle.

- [ ] T073 [P] [US6] Escrever os testes dos dois cenários da US6 em `tests/e2e/us6-lifestyle.spec.ts`
  - **Pronto**: três universos presentes; resposta por toque, clique e teclado; conteúdo sem depender dela; falha antes da implementação.
  - **Dep**: T019, T007
- [ ] T074 [US6] Montar o mosaico diagonal com placeholders gráficos em `src/sections/Lifestyle/Lifestyle.tsx`, `universe.ts` e `Lifestyle.module.css`
  - **Pronto**: três universos conectados; `ImageAsset.alt` de data-model.md em cada item; sem overflow em 320 px.
  - **Dep**: T073
- [ ] T075 [US6] Adicionar deslocamento de colunas e resposta interativa em `src/sections/Lifestyle/useUniverseMotion.ts` e `Lifestyle.tsx`
  - **Pronto**: hover com equivalente em toque e teclado; deslocamento mínimo no celular e nulo em reduced motion.
  - **Dep**: T074
- [ ] T076 [P] [US6] GATE: reunir 3 candidatas por item (U01–U03, S01–S03) em `assets-src/photos/candidates/` e obter a seleção
  - **Pronto**: quem baixa está definido (hosts bloqueados nesta sessão); licença vigente relida; sem marcas nem pessoas identificáveis sem autorização; só adultos; registro em `approvals.md`.
  - **Dep**: T008
- [ ] T077 [US6] Aplicar duotom e gerar derivados das seis fotos em `assets-src/photos/`, `scripts/duotone.mjs` e `public/images/`
  - **Pronto**: larguras 480/800/1200/1600; série visual única com cores lidas de `tokens.css`; linha completa em `assets-src/LICENSES.md` para cada foto.
  - **Dep**: T076, T010, T020
- [ ] T078 [US6] Integrar as fotos e validar em `src/sections/Lifestyle/`
  - **Pronto**: `lazy`, dimensões e `alt`; parte A de `checklists/validation.md` e `us6-lifestyle.spec.ts` passam; registro em `reviews/validation-us6.md`.
  - **Dep**: T075, T077
- [ ] T079 [US6] Codex: auditar a US6, inclusive licenças das fotos, e registrar em `specs/001-volt-landing-page/reviews/codex-us6.md`
  - **Pronto**: relatório salvo; achados tratados.
  - **Dep**: T078

---

## Phase 9: User Story 7 - Encerrar com impacto (Priority: P7)

**Goal**: final marcante e caminho claro para continuar.

**Independent Test**: exibir só a Final Experience e o Footer.

- [ ] T080 [P] [US7] Escrever os testes dos dois cenários da US7 em `tests/e2e/us7-final.spec.ts`
  - **Pronto**: ações para início e sabores; nenhum link sem destino; aviso de ficção; falha antes da implementação.
  - **Dep**: T019, T007
- [ ] T081 [US7] Compor o final com slogan em tela cheia, a lata (fallback até T084) e ações em `src/sections/FinalExperience/FinalExperience.tsx` e `.module.css`
  - **Pronto**: slogan de `brand.ts` em texto; "voltar ao início" e "rever sabores" funcionam por teclado; sem overflow em 320 px.
  - **Dep**: T080, T024
- [ ] T082 [US7] Implementar a linha que se rompe (T02) conforme a entrada em `src/sections/FinalExperience/LimitLine.tsx` e `FinalExperience.tsx`
  - **Pronto**: só `transform`/`opacity`; mais curta no celular; estado rompido estático em reduced motion.
  - **Dep**: T081, T029, T008
- [ ] T083 [P] [US7] Completar o Footer em `src/layout/Footer.tsx` e `Footer.module.css`
  - **Pronto**: navegação de `sections.ts`; `Brand.signature` e `Brand.fictionNotice` de data-model.md; créditos em texto, se o responsável quiser; nenhum link inexistente. Usa L01. Mantém o filtro de `release.ts` e a assinatura e o aviso do Footer mínimo (T113).
  - **Dep**: T080, T029, T113
- [ ] T084 [US7] Integrar a lata aprovada, L02 e T04 na Final Experience em `src/sections/FinalExperience/FinalExperience.tsx`
  - **Pronto**: mesma lata da T036, com `lazy`, dimensões e `alt`; L02 e T04 visíveis, T04 decorativo; sem lata aprovada, manter o fallback e registrar como pendente.
  - **Dep**: T081, T036, T029, T059
- [ ] T112 [US7] Validar a US7 e ajustar `src/sections/FinalExperience/` e `src/layout/Footer.tsx`
  - **Pronto**: parte A de `checklists/validation.md` e `us7-final.spec.ts` passam; registro em `reviews/validation-us7.md`. `test:e2e:mvp` continua passando.
  - **Dep**: T082, T083, T084, T113
- [ ] T085 [US7] DOC-2: atualizar funcionalidades, estrutura e créditos (etapa Universo, Final e Footer) em `README.md`
  - **Pronto**: README confere com o repositório; só o implementado. "Tecnologias e bibliotecas" conferida com o uso real.
  - **Dep**: T078, T112, T021
- [ ] T086 [US7] Codex: auditar a US7 e o README desta etapa e registrar em `specs/001-volt-landing-page/reviews/codex-us7.md`
  - **Pronto**: relatório salvo; achados tratados.
  - **Dep**: T085

---

## Phase 10: Finalização e qualidade

**Objetivo**: integrar a narrativa, verificar os gates e concluir a documentação. Tarefas de correção rodam em série. A auditoria final (T103) é a última e nenhuma tarefa depende dela.

- [ ] T087 Implementar entradas e transições em `src/App.tsx` e `src/sections/` (`.tsx` e `.module.css`)
  - **Pronto**: build normal com os sete blocos; `reveal`/`stagger` uma vez por seção (plan.md, Entradas); transições em CSS e `transform`; cada seção funciona sozinha; removidas em reduced motion; sem overflow. Mantém a leitura de `release.ts`; `test:e2e:mvp` continua passando.
  - **Dep**: T008, T010, T028, T036, T044, T063, T070, T078, T082, T084, T017, T110
- [ ] T088 Gerar o grão de filme (T01) e o cartão de compartilhamento (L06) em `public/images/` e referenciá-los em `src/styles/base.css` e `index.html`
  - **Pronto**: grão 512×512 ≤ 40 KB; L06 1200×630 com slogan de `brand.ts`, usando a lata aprovada; produção conforme research.md; linha completa em `assets-src/LICENSES.md`. A URL absoluta de `og:image` fica pendente até haver publicação (T104).
  - **Dep**: T036, T029, T010, T020
- [ ] T089 [P] Criar a matriz responsiva em `tests/e2e/responsive.spec.ts`
  - **Pronto**: 320/390/768/1280/1920 px, celular na horizontal, imagens bloqueadas e JavaScript desligado; zero overflow e corte (SC-009). Confirma os sete blocos presentes.
  - **Dep**: T087, T053, T080
- [ ] T090 [P] Criar os testes de reduced motion, teclado e toque em `tests/e2e/motion-input.spec.ts`
  - **Pronto**: preferência mudada com a página aberta; 100% das funções só por teclado e só por toque (SC-006).
  - **Dep**: T087, T053
- [ ] T091 [P] Criar a verificação axe de página inteira em `tests/e2e/a11y.spec.ts`
  - **Pronto**: zero violação crítica ou séria, com menu aberto, cada sabor e cada detalhe (SC-007).
  - **Dep**: T087, T053
- [ ] T092 [P] Criar o teste de privacidade e conteúdo em `tests/e2e/privacy-content.spec.ts`
  - **Pronto**: nenhuma requisição a host externo, cookie, storage, `<form>` ou campo; slogan vindo de fonte única (NFR-006, SC-010). Usa o mesmo helper de privacidade da T114.
  - **Dep**: T087
- [ ] T093 Revisar WCAG 2.2 AA manualmente e registrar em `specs/001-volt-landing-page/reviews/accessibility.md`
  - **Pronto**: contraste sobre imagem, zoom 200%, reflow, leitor de tela, ordem de foco, 2.4.11, 2.5.8, nenhum flash > 3/s; o não verificado fica listado; correções aplicadas.
  - **Dep**: T091, T090, T089
- [ ] T094 Revisar todo o motion contra a Constitution II e registrar em `specs/001-volt-landing-page/reviews/motion.md`
  - **Pronto**: inventário com propósito, duração, curva, interrupção e forma reduzida de cada animação; desvios corrigidos; observado em câmera lenta.
  - **Dep**: T090
- [ ] T095 Medir performance e orçamentos e registrar em `specs/001-volt-landing-page/reviews/performance.md`
  - **Pronto**: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 em perfil móvel limitado; JS ≤ 150 KB, CSS ≤ 30 KB, fontes ≤ 120 KB, inicial ≤ 600 KB, total ≤ 3 MB; falha de LCP leva a avaliar pré-renderização.
  - **Dep**: T093, T094, T088, T036, T047, T070, T078
- [ ] T096 Revisar textos, rótulos, imagens e licenças e registrar em `specs/001-volt-landing-page/reviews/content.md`
  - **Pronto**: zero alegação (SC-010); toda imagem publicada tem linha completa em `assets-src/LICENSES.md`; cada seção combina referência urbana e esportiva e tem composição própria (FR-023, FR-024); coincidência da marca "VOLT" sinalizada ao responsável.
  - **Dep**: T088, T047, T078
- [ ] T097 Executar o gate técnico completo sobre `package.json` e `tests/e2e/` e registrar em `specs/001-volt-landing-page/reviews/quality-gate.md`
  - **Pronto**: `npm ci`, `typecheck`, `lint`, `build`, `test:e2e -- --trace off`, `build:mvp`, `test:e2e:mvp -- --trace off` sem erros, com saída e data.
  - **Dep**: T095, T096, T092, T111, T112, T113
- [ ] T098 Coletar os testes do responsável (Safari, Firefox, Edge, aparelho real) em `specs/001-volt-landing-page/reviews/manual.md`
  - **Pronto**: resultado por navegador ou "não verificado" (NFR-007); falhas corrigidas.
  - **Dep**: T097
- [ ] T099 Conduzir o teste com 5 pessoas 18+ e registrar em `specs/001-volt-landing-page/reviews/user-test.md`
  - **Pronto**: SC-001 a SC-004 com resultado, sem dados pessoais; feito pelo responsável ou marcado "pendente".
  - **Dep**: T097
- [ ] T100 GATE: se a forma decidida na T028 for artifact privado e o responsável autorizar, publicar `dist/` para revisão visual e registrar em `specs/001-volt-landing-page/approvals.md`
  - **Pronto**: autorização e resultado registrados; não conta como demonstração pública; nas outras formas, enviar capturas ou instruções de execução local.
  - **Dep**: T097
- [ ] T101 DOC-3: capturar e otimizar screenshots reais com `scripts/screenshots.mjs` em `docs/screenshots/` e inseri-los em `README.md`
  - **Pronto**: Hero, Sabores, Lata e Universo, desktop e celular, do build real; nunca mockups; `alt` e caminhos relativos; visual aprovado antes.
  - **Dep**: T097, T100, T021, T037, T055, T071, T085
- [ ] T102 DOC-4: registrar resultados de testes, acessibilidade e performance em `README.md`
  - **Pronto**: só resultados obtidos, com data; objetivos separados de medições; pendências e não verificado declarados.
  - **Dep**: T101, T098, T099
- [ ] T104 DOC-5: somente se houver publicação aprovada, adicionar o link da demonstração em `README.md`
  - **Pronto**: link abre sem login e foi testado. Sem publicação: marcar "não aplicável" e manter "ainda não publicada". Preencher a URL absoluta de `og:image` em `index.html` e repetir o build.
  - **Dep**: T102
- [ ] T105 DOC-6: validar o `README.md` em clone limpo e registrar em `specs/001-volt-landing-page/reviews/readme-validation.md`
  - **Pronto**: todos os comandos rodam; links, imagens, versões, scripts, árvore e créditos conferem; renderização no GitHub verificada (exige push autorizado; senão, "pendente"). Sem commit autorizado, validar em cópia limpa dos arquivos. Confere todas as seções previstas no plan.md, inclusive identidade, logotipo, imagem principal, tecnologias efetivamente usadas e screenshots reais.
  - **Dep**: T104
- [ ] T103 Codex: auditoria final da feature, incluindo `README.md`, em `specs/001-volt-landing-page/reviews/codex-final.md`
  - **Pronto**: relatório salvo; achados tratados; se houver mudança, repetir T097 e T105. O relatório confere que T022, T038, T048, T056, T064, T072, T079 e T086 estão registradas e tratadas.
  - **Dep**: T105

---

## Dependencies & Execution Order

### Fases

Setup (T001–T007) → Fundamentação (T008–T022, T108) → US1 → US2 → Marco MVP publicável (T113, T115–T118, T114) → demais histórias → Finalização (T087–T105).

`T019` é o ponto que libera as histórias. Auditorias não bloqueiam trabalho; bloqueiam apenas a declaração de "concluído".

### Entre histórias

| História | Pode começar após | Dependência de outra história |
|---|---|---|
| US1 | T019, T007 | nenhuma |
| US2 | T019, T007 | código: nenhuma. Imagens finais: identidade e L00 (T029, T109) e rota da lata (T034 ou T107) |
| US3 | T019, T007 | `useHashScroll` e navegação: logotipo integrado (T110); validação: modo MVP (T113) |
| US4 | T019, T007 | nenhuma |
| US5 | T019, T007 | código: nenhuma. A08–A10: rota da lata; T03: T059 |
| US6 | T019, T007 | nenhuma |
| US7 | T019, T007 | fallback (T024); Footer: T113; integração: identidade (T029), lata (T036) e T04 (T059) |

Ordem recomendada com um único agente: US1 → US2 → MVP publicável → US3 → US4 → US5 → US6 → US7.

### Gates do responsável

| Gate | Tarefa | Bloqueia |
|---|---|---|
| Instalar dependências | T001 | todo o código |
| Paleta, tipografia e conceito | T008 | T010, T029, T030, T059, T061, T076, T082, T087 |
| Forma de preview | T028 | T100 |
| Identidade (L01, L02, T02) | T029 | T109, T031, T082, T083, T084, T088, T110 |
| Rótulo de linha L00 | T109 | modelo, lata principal e rótulos |
| Ferramenta 3D | T032 | rota A |
| Quadro de prova da lata | T034 | rota A: A01–A04, A08–A10 |
| Fallback como peça final | T106 | rota B |
| Sabores | T030 | rótulos e conteúdo final dos sabores |
| Texto do manifesto | T058 | T060 |
| Seleção de fotos | T076 | US6 final |
| Publicação de preview | T100 | T101 |

Se o conceito for alterado ou recusado em T008, T029, T061, T082 e T087 seguem a decisão registrada antes de começar. Peça cedo T001, T008 e T030.

### Dentro de cada história

Teste → conteúdo → estrutura e layout → motion → validação (parte A) → integração de assets → DOC-2 da etapa → Codex (parte B). Toda integração posterior à validação reaplica a parte A.

## Parallel Opportunities

Máximo recomendado: um agente por pasta de seção, mais um de assets. Agentes paralelos usam worktrees ou respeitam estritamente os arquivos de cada tarefa. `npm ci` e o gate completo não rodam em paralelo na mesma árvore.

- **Testes de história**: T023, T039, T049, T057, T065, T073, T080 têm arquivos distintos; cada um é escrito quando a sua história começa.
- **US1**: T024 (código), T029 e T032 (assets).
- **US2**: T039 e T040; depois T045 e T046 em paralelo ao código T041–T044.
- **US3**: T049, T050, T051.
- **US4**: T057, T058, T059.
- **US5**: T065, T066; T069 em paralelo a T067–T068 (T045 e T069 não editam `render.py`).
- **Marco MVP**: T115, T116, T117, T118.
- **US6**: T073 e T076.
- **US7**: T080 e T083 (T083 depois de T029).
- **Finalização**: T089, T090, T091, T092 (cada um só cria o próprio arquivo; correções no código voltam ao coordenador, em série).

Exemplo com três agentes depois da Fundamentação:

```text
Agente A: src/sections/Hero/            (US1)
Agente B: src/sections/Flavors/ + src/content/flavors.ts   (US2)
Agente C: assets-src/ + public/images/  (L01, L00, 3D, rótulos)
Coordenador: arquivos de dono único, LICENSES.md, README, tasks.md, gates
```

## Implementation Strategy

### MVP técnico (para revisão, nunca para publicar)

T001–T007, T009, T011–T021, T023–T028 e T108 (**26 tarefas**). Não é publicável: a chamada do Hero ainda não leva a sabores implementados. Hero completo com fallback vetorial e valores visuais provisórios; as demais seções mostram "em construção". O único GATE obrigatório é T001 (a decisão de preview em T028 não bloqueia: o padrão são capturas). Não é uma funcionalidade concluída.

### MVP publicável

MVP técnico + T008, T010, T022, o restante da US1, a US2 completa e o marco T113–T118. Na rota A, T106 e T107 não se aplicam; na rota B, T033–T035 ainda abertas não se aplicam. O build do MVP (`build:mvp`) mostra só Hero, Flavors e Footer mínimo, sem link para seção ausente. Exige os GATEs de identidade e sabores (T008, T029, T030, T109) e o da rota da lata: nenhum nome ou valor provisório é publicado.

Parar em T114 e validar com o responsável antes de seguir.

### Entregas seguintes

US3 → US4 + US5 → US6 + US7 → Finalização. Cada etapa termina com DOC-2 e Codex. O build normal mantém os sete blocos.

## Critérios independentes de conclusão

Uma história está **implementada** quando a parte A de `checklists/validation.md` passa. Está **concluída** quando, além disso, a auditoria do Codex (parte B) foi tratada; para qualquer história, a auditoria da base (T022) também. Auditoria exigida por história: US1 T038, US2 T048, US3 T056, US4 T064, US5 T072, US6 T079, US7 T086.

| História | Critério próprio |
|---|---|
| US1 | marca, tipo de produto, slogan e chamada visíveis sem rolar; chamada leva aos sabores |
| US2 | três sabores trocados por toque, mouse e teclado; tudo muda junto; a última escolha vence |
| US3 | qualquer seção em até 2 ações; seção atual indicada; `/#lata` abre correto; menu devolve o foco |
| US4 | texto completo em qualquer velocidade ou direção de rolagem e em reduced motion |
| US5 | ≥ 3 detalhes por toque, clique e teclado; nenhuma alegação; produto identificado como conceitual |
| US6 | rua, música noturna e esporte reconhecíveis; nada essencial depende de interação; licenças completas |
| US7 | slogan em foco; voltar ao início e rever sabores; Footer sem link quebrado e com aviso de ficção |

A feature está concluída somente quando:

1. a Finalização terminou e o marco do MVP (T114) está registrado;
2. os documentos existem: `README.md` (DOC-1 a DOC-4 e DOC-6; DOC-5 feita ou "não aplicável"), `assets-src/LICENSES.md`, `approvals.md`, os registros em `reviews/` e a validação T105;
3. as auditorias da Constitution VI estão tratadas: T022, T038, T048, T056, T064, T072, T079, T086 e a final (T103). Auditoria "pendente" deixa a feature não concluída.

Esses são critérios de conclusão, não dependências de execução. Commit, push e merge continuam exigindo autorização a cada vez.

## Resumo de contagem

| Fase | Tarefas |
|---|---|
| Setup | 7 |
| Fundamentação técnica | 16 |
| US1 (P1) | 18 |
| US2 (P2) | 12 |
| Marco MVP publicável | 6 |
| US3 (P3) | 9 |
| US4 (P4) | 8 |
| US5 (P5) | 8 |
| US6 (P6) | 7 |
| US7 (P7) | 8 |
| Finalização e qualidade | 19 |
| **Total** (inclui 2 condicionais: T106, T107) | **118** |

| Documentação | Tarefa |
|---|---|
| DOC-1 | T021 |
| DOC-2 (repete por etapa) | T037, T055, T071, T085 |
| DOC-3 | T101 |
| DOC-4 | T102 |
| DOC-5 (condicional) | T104 |
| DOC-6 | T105 |
