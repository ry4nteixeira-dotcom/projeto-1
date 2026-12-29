# Quickstart: Landing Page da VOLT

> Roteiro técnico de validação, para quem desenvolve. A apresentação pública do projeto é o `README.md` na raiz, planejado em [plan.md](./plan.md#documentação-pública-obrigatória).

> Vale **após a implementação**. Hoje ainda não existe `package.json`; nada foi instalado.

## Pré-requisitos

Node ≥ 22.12. Python não é necessário.

## Rodar e validar

```bash
npm ci
```

```bash
npm run dev
```

```bash
npm run typecheck && npm run lint && npm run build
```

```bash
npm run preview
```

```bash
npm run test:e2e -- --trace off
```

## MVP publicável (US1 + US2)

Build separado, em `dist-mvp/`:

```bash
npm run build:mvp
```

```bash
npm run preview -- --outDir dist-mvp
```

Suíte própria (já faz o `build:mvp`); não roda os testes da aplicação completa:

```bash
npm run test:e2e:mvp -- --trace off
```

Antes de publicar, ver tasks.md, T115–T118 e T114 (inclui o teste de SC-001 e SC-004 com cinco participantes).

## Navegador de teste

Neste ambiente Cloud o Chromium já está instalado; não rodar `playwright install`. Em outra máquina, instalar o navegador uma vez com `npx playwright install chromium`.

## Como ver o site estando no Cloud

O `localhost` da sessão não abre no seu navegador.

| Opção | Serve para | Precisa de |
|---|---|---|
| 1. Capturas e vídeo via Playwright, enviados no chat | acompanhar o progresso | nada |
| 2. Build (`dist/`) publicado como artifact privado | navegar no celular e no desktop por um link | sua aprovação |
| 3. Rodar no seu computador (`npm ci`, `npm run dev`) | teste real, Safari, performance | commit e push autorizados |

Na opção 2, o artifact roda em um quadro isolado com políticas próprias: serve para revisão visual, não para medir performance nem testar âncoras na barra de endereço como em produção.

Para testar no celular pela rede local (opção 3):

```bash
npm run dev -- --host
```

## Cenários de validação

| Cenário | Resultado esperado |
|---|---|
| Abrir em 390 e 1280 px | Hero completo sem rolar (US1) |
| Trocar sabores por toque, mouse e setas | tudo muda junto; última escolha vence (US2) |
| Abrir `/#lata` e recarregar no meio | seção correta e visível (US3) |
| Rolar o Manifesto rápido e voltar | nenhum texto preso invisível (US4) |
| Acionar cada detalhe da lata por teclado | painel e realce corretos (US5) |
| Ativar reduced motion com a página aberta | sem paralaxe nem palco longo, conteúdo intacto |
| 320 px e zoom 200% | sem rolagem horizontal ou cortes |
| Bloquear imagens | layout preservado, textos e alternativas legíveis |
| Desativar JavaScript | nome e slogan visíveis |
| Acionar a chamada do Hero no MVP publicável (toque, clique, teclado) | chega aos sabores com conteúdo |
| Selecionar os três sabores no MVP publicável, em 390 px (toque) e 1280 px (mouse e teclado) | tudo muda junto; última escolha vence |
| Percorrer o MVP publicável inteiro | só Hero, Sabores e Footer mínimo; nenhum bloco vazio, link quebrado ou controle sem função |

Checklist aplicado por entrega: [checklists/validation.md](./checklists/validation.md). Critérios completos em [spec.md](./spec.md); matriz de verificação em [plan.md](./plan.md#validação).
