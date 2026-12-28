# Validação da US3 (navegação)

Data: 2026-12-28. Chromium (Playwright 1.63), 390 px com toque e 1280 px.

- `us3-navigation.spec.ts`: âncora direta e recarga, seção atual, atalho, menu com Esc e foco, até duas ações (SC-005) e "pausar movimento": aprovados.
- Ajuste no teste SC-005: os títulos de Manifesto e Final são só para leitor de tela; a asserção passou a medir o topo da seção sob o cabeçalho.
- `test:e2e:mvp`: 4 aprovados.
- Não verificado: Safari, Firefox, Edge, aparelho real e leitor de tela.
