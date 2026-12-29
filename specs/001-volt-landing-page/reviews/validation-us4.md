# Validação técnica da US4 (parte A)

**Data**: 2026-12-28. Feita por quem implementou; não substitui a auditoria independente (T064, pendente).

| # | Item | Resultado | Evidência |
|---|---|---|---|
| A1 | Tipos, lint e build | passou | sem erros |
| A2 | Fluxos em móvel e desktop | passou | `us4-manifesto.spec.ts`, 6 de 6, com `--trace off` |
| A3 | axe | passou | sem violação na página (`smoke.spec.ts`) |
| A4 | Teclado e toque | não se aplica | a seção não tem controles |
| A5 | Reduced motion | passou | layout estático, sem palco |
| A6 | Motion | passou | propósito: marca; só `transform`, ligado à rolagem, texto sempre opaco |
| A7 | Responsividade | passou, com ressalva | 320, 390, 768, 1280, 1920, 640×400 e 844×390 sem rolagem lateral nem corte; 640×400 usado como equivalente a zoom de 200% |
| A8 | Contraste | passou | 17,1 · 17,1 · 4,9 · 6,3 nos quatro quadros |
| A9 | Performance | passou no local | LCP 1,59 s e CLS 0 (móvel simulado); JavaScript 115 KB gzip |
| A10 | Conteúdo e licenças | passou | texto aprovado na T058, sem alegações; T03 e T04 registrados |

**Não verificado**: Safari, Firefox, Edge, aparelho real, leitor de tela.
