# VOLT Constitution

Slogan provisório: **BREAK THE LIMIT**

## Core Principles

### I. Identidade Autoral

- A VOLT MUST ter identidade visual experimental, autoral e diferenciada.
- A direção de arte MUST combinar cultura urbana/noturna e performance esportiva; as duas
  referências MUST estar presentes, e não apenas uma delas.
- Layouts, componentes e estilos genéricos de template MUST NOT ser usados sem adaptação à
  identidade da marca.
- Cores, tipografia, espaçamento e movimento MUST ser definidos como tokens reutilizáveis.
- O slogan "BREAK THE LIMIT" é provisório e MUST ficar em um único ponto do código, para ser
  trocado sem retrabalho.

Rationale: a diferenciação visual é o principal valor do projeto.

### II. Motion Intencional

O motion design MUST seguir princípios inspirados em Emil Kowalski:

- Toda animação MUST ter um propósito declarável: feedback, orientação, hierarquia,
  continuidade ou expressão da marca.
- Ações muito frequentes ou iniciadas por teclado MUST NOT ser atrasadas por animação.
- Entradas e saídas SHOULD usar curvas *ease-out* personalizadas; *ease-in* SHOULD NOT ser
  usado em elementos de interface.
- A duração MUST seguir a função da animação. Os critérios abaixo são referências por
  categoria e MUST NOT ser tratados como limites globais:
  - Microinterações: referência de 120 a 300 ms.
  - Transições: duração adequada à função.
  - Animações cinematográficas e controladas pelo scroll: duração variável, conforme a
    intenção artística.
- Elementos MUST NOT surgir de `scale(0)`; popovers e menus SHOULD crescer a partir da origem
  que os disparou.
- Animações acionadas pelo usuário MUST ser interrompíveis; *springs* SHOULD ser preferidas em
  gestos.
- Microinterações MUST existir nos estados de hover, foco, pressionado e carregamento, quando
  esses estados se aplicarem. Efeitos de hover MUST ter alternativa em telas de toque.
- Animações SHOULD alterar apenas `transform` e `opacity`; outras propriedades exigem
  verificação de desempenho.
- Com `prefers-reduced-motion`, movimentos não essenciais MUST ser removidos ou substituídos,
  sem perda de conteúdo ou função.

Rationale: movimento sem intenção gera ruído, atraso e desconforto.

### III. Acessibilidade, Responsividade e Performance

- O objetivo de conformidade é WCAG 2.2 nível AA. A interface MUST buscá-lo, incluindo
  contraste, navegação por teclado, foco visível, HTML semântico e texto alternativo.
- A experiência MUST ser utilizável a partir de 320 px de largura, incluindo telas pequenas,
  tablets e desktops, sem rolagem horizontal não intencional.
- Os objetivos de Core Web Vitals são LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1.
- Imagens, fontes e vídeos MUST ser otimizados; recursos pesados fora da primeira dobra MUST
  ser carregados sob demanda.
- A experimentação visual MUST NOT justificar o descumprimento destas regras.

### IV. Código Tipado e Sustentável

- O código MUST usar TypeScript em modo `strict`; `any` exige justificativa em comentário.
- Componentes MUST ter responsabilidade única e nomes claros, organizados por seção ou
  funcionalidade.
- Tokens, variantes de animação e conteúdo repetido MUST NOT ser duplicados entre componentes.
- Cada nova dependência MUST ter necessidade justificada no plano.

### V. Front-end Exclusivo

- O projeto MUST ser exclusivamente front-end.
- Backend, banco de dados, autenticação, cadastro e contas de usuário MUST NOT ser criados.
- Formulários ou serviços que coletem dados pessoais MUST NOT ser incluídos.
- O conteúdo MUST ser estático ou local; o build MUST poder ser publicado como site estático.

### VI. Validação e Auditoria Independente

- Quando Playwright estiver configurado, os fluxos e layouts afetados MUST ser validados com
  ele, incluindo viewports móvel e desktop e o modo de movimento reduzido.
- Quando não estiver configurado, a validação feita MUST ser descrita, junto com o que não foi
  verificado.
- O Codex atua como auditor independente e MUST revisar cada funcionalidade antes de ela ser
  considerada concluída.
- A auditoria MUST NOT ser substituída por autorrevisão do agente que implementou.
- Achados do Codex MUST ser corrigidos ou recusados com justificativa registrada.
- Se o Codex não estiver disponível, a auditoria MUST ser informada como pendente.

### VII. Controle Humano do Repositório (NON-NEGOTIABLE)

- Nenhum commit ou push MUST ser feito sem autorização explícita do responsável pelo projeto.
- A autorização vale apenas para a ação solicitada; MUST NOT ser presumida para ações futuras.

## Stack e Restrições Técnicas

- Base: React, TypeScript e Vite.
- Animação: Motion for React é a ferramenta principal.
- GSAP MAY ser usado quando Motion e CSS não atenderem bem ao caso, como em timelines
  complexas ou sequências ligadas ao scroll. A justificativa MUST ser registrada no plano.
- Motion e GSAP MUST NOT controlar a mesma propriedade do mesmo elemento.

## Fluxo de Desenvolvimento e Quality Gates

O trabalho segue o fluxo do Spec Kit: especificação, plano, tarefas e implementação. Uma
funcionalidade só está concluída quando:

1. A checagem de tipos e o build passam sem erros.
2. Acessibilidade, responsividade, performance e movimento reduzido foram verificados.
3. A validação com Playwright passou, quando configurado.
4. A auditoria do Codex foi concluída e seus achados foram tratados.
5. Commit e push, se desejados, foram autorizados.

## Governance

- Esta Constitution prevalece sobre outras práticas do projeto.
- Emendas MUST ser propostas com motivo e impacto, e aprovadas pelo responsável pelo projeto.
- O versionamento é semântico: MAJOR para remoção ou redefinição incompatível de princípios,
  MINOR para novos princípios ou expansão relevante, PATCH para esclarecimentos.
- Todo plano MUST conter uma checagem de conformidade com esta Constitution; exceções MUST ser
  justificadas por escrito. O princípio VII não admite exceção.

**Version**: 1.0.0 | **Ratified**: 2026-12-28 | **Last Amended**: 2026-12-28
