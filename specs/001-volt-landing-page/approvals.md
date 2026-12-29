# Aprovações: Landing Page da VOLT

Registro das decisões de GATE. Escrito só pelo coordenador (tasks.md).

## T001: instalação de dependências

**Data**: 2026-12-28

**Autorização do responsável** (mensagem na sessão de implementação): "Minha autorização está limitada à T001." e "Instale exclusivamente as dependências previstas e aprovadas para essa tarefa."

**Alcance**: a T001 só registra a autorização. **Nada foi instalado.** A instalação acontece nas tarefas indicadas abaixo, e executá-las ainda depende de pedido do responsável.

### Pacotes previstos no plan.md e no research.md

Versões consultadas no registro npm em 2026-12-28. A versão exata será fixada no lockfile.

| Pacote | Faixa prevista | Versão atual na faixa | Tipo | Licença | Tarefa |
|---|---|---|---|---|---|
| `react` | 19.3 | 19.3.1 | execução | MIT | T002 |
| `vite` | 8.4 | 8.4.6 | desenvolvimento | MIT | T002 |
| `typescript` | ~6.0 | 6.0.3 | desenvolvimento | Apache-2.0 | T002 |
| `motion` | 15 | 15.0.3 | execução | MIT | T002 |
| `@vitejs/plugin-react` | sem faixa | 6.4.0 | desenvolvimento | MIT | T004 |
| `eslint` | 10 | 10.17.0 | desenvolvimento | MIT | T005 |
| `typescript-eslint` | sem faixa | 8.78.0 | desenvolvimento | MIT | T005 |
| `eslint-plugin-react-hooks` | sem faixa | 7.1.1 | desenvolvimento | MIT | T005 |
| `@playwright/test` | 1.63 | 1.63.0 | desenvolvimento | Apache-2.0 | T007 |
| `@axe-core/playwright` | sem faixa | 4.14.1 | desenvolvimento | MPL-2.0 | T007 |
| `@fontsource-variable/anybody` | sem faixa | 6.0.1 | execução | OFL-1.1 | T010 |
| `@fontsource-variable/instrument-sans` | sem faixa | 6.0.0 | execução | OFL-1.1 | T010 |
| `sharp` | sem faixa | 0.35.6 | desenvolvimento | Apache-2.0 | tarefas de assets |

### Pacotes de apoio não citados nos documentos (a confirmar)

Não estão cobertos por esta autorização até o responsável confirmar. A Constitution IV exige justificativa no plano para cada dependência nova.

| Pacote | Versão atual | Por que é necessário | Tarefa |
|---|---|---|---|
| `react-dom` | 19.3.1 | renderiza o React no navegador | T002 |
| `@types/react` | 19.3.4 | tipos para o modo `strict` | T002 |
| `@types/react-dom` | 19.3.0 | tipos para o modo `strict` | T002 |
| `@types/node` | 22.20.8 (linha 22) | tipos para os arquivos de configuração | T003 |
| `@eslint/js` | 10.0.1 | regras recomendadas do ESLint | T005 |
| `globals` | 17.15.1 | variáveis de navegador e Node no ESLint | T005 |

### Fora desta autorização

GSAP, Three.js, React Three Fiber, Lighthouse e a ferramenta 3D (Blender ou `bpy`, GATE próprio na T032).

## T002: autorização complementar e execução

**Data**: 2026-12-28

**Autorização do responsável** (mensagem na sessão de implementação): "Autorizo a execução da T002, incluindo os três pacotes adicionais: react-dom@19.3.1, @types/react@19.3.4, @types/react-dom@19.3.0." e "Execute somente a T002."

**Pacotes cobertos na T002** (versões exatas):

| Pacote | Versão | Grupo |
|---|---|---|
| `react` | 19.3.1 | `dependencies` |
| `react-dom` | 19.3.1 | `dependencies` |
| `motion` | 15.0.3 | `dependencies` |
| `vite` | 8.4.6 | `devDependencies` |
| `typescript` | 6.0.3 | `devDependencies` |
| `@types/react` | 19.3.4 | `devDependencies` |
| `@types/react-dom` | 19.3.0 | `devDependencies` |

`react-dom`, `@types/react` e `@types/react-dom` deixam de estar "a confirmar". Seguem a confirmar: `@types/node`, `@eslint/js` e `globals`.

Não autorizados nesta tarefa: GSAP, Three.js, Playwright, ESLint e qualquer outro pacote direto.

## T004 e tarefas de configuração e estrutura

**Data**: 2026-12-28

**Autorização do responsável** (mensagem na sessão de implementação): "Autorizo a T004 e a instalação de: @vitejs/plugin-react@6.4.0" e "Execute também as tarefas independentes de configuração e estrutura cujas dependências estejam satisfeitas e cujas dependências já estejam autorizadas em approvals.md." Ressalvas: sem GATEs, sem pacotes fora da lista aprovada, sem seções visuais, sem commit ou push.

**Pacotes instalados** (versões exatas, `devDependencies`):

| Pacote | Versão | Tarefa |
|---|---|---|
| `@vitejs/plugin-react` | 6.4.0 | T004 |
| `eslint` | 10.17.0 | T005 |
| `typescript-eslint` | 8.78.0 | T005 |
| `eslint-plugin-react-hooks` | 7.1.1 | T005 |
| `@playwright/test` | 1.63.0 | T007 |
| `@axe-core/playwright` | 4.14.1 | T007 |
| `sharp` | 0.35.6 | T020 |

**Fixação de transitiva**: `overrides.playwright-core = 1.63.0` em `package.json`. O peer aberto do `@axe-core/playwright` trazia a 1.66.1, com tipos incompatíveis com o Playwright 1.63.

`@types/node`, `@eslint/js` e `globals` não foram instalados: as tarefas passaram sem eles. Seguem a confirmar.

## T028: forma de preview

**Data**: 2026-12-28. Sem decisão do responsável até aqui; vale o padrão da tarefa: **capturas de tela**. Nenhuma publicação foi feita.

## T008: identidade visual (direção A)

**Data**: 2026-12-28. **Autorização do responsável**: "Aprovar direção A".

| Item | Decisão |
|---|---|
| Paleta `#0B0B12`, `#F2EFE6`, `#FF5A1F`, `#6B3BFF` | aprovada |
| Anybody Variable (títulos) e Instrument Sans (texto) | aprovadas |
| Conceito "A linha do limite" | aprovado |

Contrastes sobre `#0B0B12`: `#F2EFE6` 17,1:1; `#FF5A1F` 6,3:1; `#6B3BFF` 3,5:1 (só texto grande e gráficos). Texto `#0B0B12` sobre `#FF5A1F`: 6,3:1.

Derivados usados no código, a partir das cores aprovadas: `surface` (92% fundo + 8% texto) e `muted` (74% texto + 26% fundo).

**Pacotes instalados (T010)**: `@fontsource-variable/anybody` 6.0.1 e `@fontsource-variable/instrument-sans` 6.0.0.

Não aprovados por esta mensagem: logo e linha (T029), sabores (T030), texto do manifesto (T058), ferramenta 3D (T032), fotos (T076).

## Direção A: confirmação e alcance

**Data**: 2026-12-28. O responsável confirmou que a Direção A já está aprovada e não deve ser perguntada de novo. A confirmação **não inclui**: nomes dos três sabores, identidade de cada sabor, ferramenta 3D (Blender/`bpy`), renders finais nem outras decisões ainda não aprovadas (entre elas, logo e linha da T029).

Liberado pela Direção A: T010 e T059 (concluídas), T029 (produzida, aguarda aprovação), T030 e T076 (GATEs, aguardam decisão).

## Sete decisões aceitas

**Data**: 2026-12-28. **Autorização do responsável**: "Aceitar as sete", em resposta à pergunta que listava as recomendações de `checkpoint/decisoes.pdf`.

| # | Tarefa | Decisão |
|---|---|---|
| 1 | T029 | logo, símbolo e linha (L01, L02, T02) aprovados |
| 2 | T030 | sabores aprovados (tabela abaixo) |
| 3 | T058 | texto do manifesto aprovado (`src/sections/Manifesto/frames.ts`) |
| 4 | T032 | autorizada a instalação de `bpy` 5.3.1, só para renderizar |
| 5 | T076 | composições gráficas originais em duotom no lugar de fotos; nenhuma foto de terceiros |
| 6 | T028 | preview por capturas de tela |
| 7 | — | um commit e push desta rodada na `claude/trusting-turing-mq4w59`, sem merge, sem PR e sem os arquivos das skills |

| Sabor | Descrição sensorial | Fundo / texto | Contraste | Ambiente |
|---|---|---|---|---|
| Sódio | cítrico, quente, fim seco | `#FF5A1F` / `#0B0B12` | 6,3:1 | rastro de luz de rua |
| Ultravioleta | frutas escuras, gelado | `#5A2BF0` / `#F2EFE6` | 6,0:1 | feixes de pista |
| Giz | limpo, mineral, leve | `#F2EFE6` / `#0B0B12` | 17,1:1 | nuvem de giz |

Ainda precisam de aprovação própria: rótulo L00 (T109), quadro de prova e renders da lata (T034). A autorização de commit vale uma vez.

## Elevação visual

**Data**: 2026-12-28. **Autorização do responsável** (mensagem "Quero elevar a qualidade visual da VOLT").

- Direção A, logo/símbolo/linha (V1), nomes dos sabores e texto do manifesto (versão inicial): confirmados.
- `bpy` 5.3.1: só para produzir assets 3D, em ambiente isolado. Conferido: Python 3.13.18, x86_64, Ubuntu 24.04 (glibc 2.39), 58 GB livres.
- GSAP + ScrollTrigger: autorizado "para sequências cinematográficas em que realmente seja superior". Instalado `gsap` 3.15.1 (exato). Licença: "Standard no charge license" do GSAP (https://gsap.com/standard-license), gratuita, mas não é código aberto.
- Skill `emil-design-eng`: instalada do repositório de Emil Kowalski (commit em `skills-lock.json`).
- Imagens: renders e composições originais como prioridade; fotografia licenciada quando for importante para a narrativa (revê a decisão 5).
- Preview: capturas; investigar alternativa privada navegável. Nenhuma publicação autorizada.
- Commit e push: **não autorizados** nesta rodada.

## Commit e push desta rodada

2026-12-28: o responsável autorizou commit e push para `claude/trusting-turing-mq4w59` ("Autorizo commit e push"). Sem merge, sem PR. A aprovação formal dos renders e rótulos (T109, T034) segue pendente.

## Publicação na Vercel

**Data**: 2026-12-28.

- Projeto importado na Vercel pelo responsável (plano Hobby); preview gerado da branch `claude/trusting-turing-mq4w59` no commit `7136f22`.
- Preview validado: 105 testes passaram, 13 pulados por perfil, 4 falharam apenas pela barra de ferramentas que a Vercel injeta (`vercel.live`).
- Promovido para produção: https://projeto-1-lilac-seven.vercel.app. Abre sem login; 109 testes passaram, 13 pulados por perfil.
- Commit e push dos registros da publicação: autorizados ("Pode, pode fzr os commits necessários"). Sem merge e sem PR.
- Seguem pendentes: aprovação formal do rótulo e dos renders (T109, T034), que já estão públicos; auditorias do Codex; Safari, Firefox, Edge, aparelho real e leitor de tela.

## Lata e rótulo

**Data**: 2026-12-28. O responsável respondeu "Sim" à pergunta "Você aprova a lata e o rótulo como estão publicados?" (rótulo L00 e renders da lata em produção; T109, T034). As caixas em `tasks.md` não foram marcadas: os arquivos exigidos por elas ainda precisam ser conferidos.
