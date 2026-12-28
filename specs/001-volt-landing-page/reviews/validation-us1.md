# Validação US1 (parte A) — 2026-12-28

| # | Resultado | Evidência |
|---|---|---|
| A1 | passou | `typecheck`, `lint`, `build` |
| A2 | passou | `us1-hero.spec.ts`, 390 e 1280 px |
| A3 | passou | axe no Hero, com e sem reduced motion |
| A4 | passou | link acionado por toque e Enter; foco visível global; botão com 52 px |
| A5 | passou | preferência trocada com a página aberta: 5 camadas em movimento → 0 |
| A6 | passou | entrada de 800 ms só com `transform`; mola interrompível; sem loop |
| A7 | passou | 320, 390, 768, 1280, 1920, 640×400 (equivale a zoom 200%) e 844×390, sem overflow |
| A8 | passou | axe; `alt` na lata |
| A9 | passou em parte | móvel simulado: LCP 1,17 s, CLS 0; desktop e INP não medidos |
| A10 | passou | sem alegações; lata registrada em LICENSES.md (F01) |

Capturas: `capturas-desktop.png`, `capturas-mobile.png`. Parte B (Codex): pendente.
