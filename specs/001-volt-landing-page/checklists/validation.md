# Checklist de validação: VOLT

Usado pelas tarefas de validação de cada história e do MVP. Cada aplicação é registrada em `reviews/validation-<alvo>.md` com data, resultado por item (**passou**, **falhou**, **não se aplica** ou **não verificado**) e a saída dos comandos.

A parte A e a parte B são independentes: a parte A não substitui a auditoria (Constitution VI).

## A. Validação técnica (feita por quem implementa)

| # | Item | Como verificar |
|---|---|---|
| A1 | Tipos, lint e build sem erros | `npm run typecheck`, `npm run lint`, `npm run build` |
| A2 | Fluxos da história em móvel e desktop | teste Playwright da história, com `--trace off` |
| A3 | Acessibilidade automatizada | axe sem violação crítica ou séria, em cada estado interativo |
| A4 | Teclado e toque | toda função alcançável; foco visível; alvos ≥ 44 px |
| A5 | Reduced motion | ativado com a página aberta; sem perda de conteúdo ou função |
| A6 | Motion | propósito declarado; interrompível; sem atraso no teclado; só `transform`/`opacity` ou medição registrada |
| A7 | Responsividade | 320, 390, 768, 1280 e 1920 px, sem rolagem horizontal nem corte; zoom de 200% |
| A8 | Contraste e texto alternativo | pares texto/fundo AA, inclusive sobre imagem; `alt` adequado |
| A9 | Performance do que existe | CLS e LCP medidos no build local; peso dos recursos novos dentro dos orçamentos do plan.md |
| A10 | Conteúdo e licenças | sem alegações (FR-013); linha em `assets-src/LICENSES.md` para cada recurso novo |

Os orçamentos e as metas finais de performance são medidos na T095; a revisão manual completa de acessibilidade é a T093. No MVP publicável, performance, leitor de tela e compatibilidade são as T115–T117, e a suíte é `test:e2e:mvp` (A2). SC-001 e SC-004 são a T118, obrigatória antes de publicar o MVP; a T099 avalia a aplicação completa.

## B. Auditoria independente (feita pelo auditor)

| # | Item |
|---|---|
| B1 | O auditor não implementou o que revisa |
| B2 | Recebeu o código conforme research.md, "Acesso do auditor" |
| B3 | Relatório salvo em `reviews/`, identificando o que foi revisado (lista de arquivos ou hash do pacote) |
| B4 | Cada achado corrigido ou recusado com justificativa; correções revalidadas na parte A |
| B5 | Sem auditor disponível: registrar "pendente"; a funcionalidade não é declarada concluída |
