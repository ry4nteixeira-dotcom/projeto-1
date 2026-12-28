# Registro de origem e licença

Registro único dos recursos visuais e das fontes (assets-plan.md). **Só o coordenador escreve neste arquivo.**

## Procedimento

- Uma linha por recurso, preenchida no momento da obtenção ou da produção.
- Quem obtém ou produz o recurso entrega a linha completa junto com a tarefa; o coordenador a grava no mesmo momento.
- Sem linha completa, o recurso não entra no build.
- Para originais: ferramenta, script ou prompt e responsável.
- Troca, edição ou remoção de recurso atualiza a linha na mesma entrega.

## Recursos

| ID | arquivo | origem | autor | URL da página | licença | data de acesso | atribuição | marcas visíveis? | pessoa identificável? | edições |
|---|---|---|---|---|---|---|---|---|---|---|
| L01 `logo` | `assets-src/vector/l01-logo.svg`, `public/images/l01-logo.svg` | original (SVG escrito no projeto) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | aprovado na T029 |
| L02 `simbolo` | `assets-src/vector/l02-simbolo.svg`, `public/images/l02-simbolo.svg`, `public/images/l02-simbolo-{180,512}.png` | original (SVG escrito no projeto) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | aprovado na T029 |
| T02 `linha` | `assets-src/vector/t02-linha.svg`, `public/images/t02-linha.svg` | original (SVG escrito no projeto) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | aprovado na T029 |
| T03 `pista` | `assets-src/vector/t03-pista.svg`, `public/images/t03-pista.svg` | original (SVG escrito no projeto) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| T04 `adesivo` | `assets-src/vector/t04-adesivo.svg`, `public/images/t04-adesivo.svg` | original (SVG escrito no projeto) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| Fonte `anybody` | `@fontsource-variable/anybody` 6.0.1 (latin) | Fontsource (npm) | The Anybody Project Authors | https://github.com/Etcetera-Type-Co/Anybody | OFL-1.1 | 2026-12-28 | texto da licença no pacote | não | não | nenhuma |
| Fonte `instrument-sans` | `@fontsource-variable/instrument-sans` 6.0.0 (latin) | Fontsource (npm) | The Instrument Sans Project Authors | https://github.com/Instrument/instrument-sans | OFL-1.1 | 2026-12-28 | texto da licença no pacote | não | não | nenhuma |
| A05–A07 `ambience-{sabor}` | `assets-src/masters/ambience-*.png`, `public/images/ambience-*` | original (`scripts/ambience/generate.mjs`, procedural com semente fixa) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | grão nos derivados |
| L00 `rotulo-linha` | `assets-src/vector/labels/l00-linha.svg`, `assets-src/masters/label-l00-linha.png` | original (SVG do projeto; `scripts/rasterize-labels.mjs`; Instrument Sans, OFL-1.1) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| L03–L05 `rotulo-{sabor}` | `assets-src/vector/labels/l0{3,4,5}-*.svg`, `assets-src/masters/label-l0{3,4,5}-*.png` | original (SVG do projeto; `scripts/rasterize-labels.mjs`; Anybody e Instrument Sans, OFL-1.1) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| A01 `can-hero` | `assets-src/3d/can.blend`, `assets-src/masters/can-hero.png`, `public/images/can-hero-*` | original (modelo 3D próprio, `assets-src/3d/render.py`, `bpy` 5.3.1) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| A02–A04 `can-{sabor}` | `assets-src/masters/can-{sodio,ultravioleta,giz}.png`, `public/images/can-{sodio,ultravioleta,giz}-*` | original (modelo 3D próprio, `assets-src/3d/render.py`, `bpy` 5.3.1) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| A08 `can-front` | `assets-src/masters/can-front.png`, `public/images/can-front-*` | original (modelo 3D próprio, `assets-src/3d/render.py`, `bpy` 5.3.1) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| A11 `reveal` | `public/images/reveal/000–059.avif` | original (modelo 3D próprio, `assets-src/3d/render.py`, `bpy` 5.3.1); sequência de 60 quadros | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| U01–U03 `universo-{rua,noite,treino}` | `assets-src/masters/universo-*.png`, `public/images/universo-*` | original (cenas 3D próprias, `assets-src/3d/scenes.py`, `bpy` 5.3.1) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| T01 `grao` | `public/images/t01-grain.webp` | original (`scripts/grain.mjs`, semente fixa) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |
| L06 `cartao` | `public/images/l06-share.jpg` | original (`scripts/share-card.mjs`: A01 + L01 + slogan) | projeto VOLT | — | própria do projeto | 2026-12-28 | não exigida | não | não | — |

## Bibliotecas com licença própria

- GSAP 3.15.1 (com ScrollTrigger): licença padrão "no charge" da GreenSock/Webflow, https://gsap.com/standard-license. Não é licença OSI. Usado só na sequência da lata.
- React, React DOM e Motion: MIT.
