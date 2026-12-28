# Feature Specification: Landing Page da VOLT

**Feature Branch**: `claude/trusting-turing-mq4w59`

**Created**: 2026-12-28

**Status**: Draft

**Input**: User description: "Especificar a landing page completa da VOLT, marca fictícia de energético que combina cultura urbana/noturna e performance esportiva (slogan provisório: BREAK THE LIMIT). Experiência digital experimental, de página única e exclusivamente front-end, para jovens adultos a partir de 18 anos, com sete blocos: Hero, Manifesto, Flavors, Product Experience, Lifestyle, Final Experience e Footer; com navegação entre seções, exploração de sabores, interações visuais, narrativa animada na rolagem e microinterações, consistente em celular e desktop."

## Contexto e Objetivo

A VOLT é uma marca fictícia. A landing page existe para apresentar sua personalidade por meio de uma experiência memorável, com direção de arte autoral, em que o movimento conta a história da marca. Ela não vende nem coleta nada: o sucesso é o visitante perceber, lembrar e explorar a marca.

**Público**: jovens adultos (18+) interessados em cultura urbana, música, esportes e estilo de vida ativo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Primeira impressão da marca (Priority: P1)

Como visitante, quero entender em poucos segundos o que é a VOLT e sentir sua atitude, para decidir se vale a pena continuar explorando.

**Why this priority**: é o primeiro contato e a base das demais histórias. Sozinho, serve apenas como versão de revisão: sua chamada principal leva aos sabores, por isso a versão mínima publicável inclui também a User Story 2 (ver "Versões de entrega").

**Independent Test**: abrir a página apenas com o Hero, em celular e desktop, e verificar se o visitante identifica a marca, o tipo de produto, o slogan e o próximo passo.

**Acceptance Scenarios**:

1. **Given** um primeiro acesso, **When** a página carrega, **Then** nome da marca, indicação de que é um energético, produto em destaque, slogan e chamada principal ficam visíveis sem rolar.
2. **Given** o Hero visível, **When** o visitante aciona a chamada principal (toque, clique ou teclado), **Then** é levado à seção de sabores.
3. **Given** uma tela de 320 px de largura, **When** o Hero é exibido, **Then** nenhum texto ou produto fica cortado de forma ilegível e não há rolagem horizontal.
4. **Given** a preferência de movimento reduzido ativada, **When** a página carrega, **Then** o Hero aparece completo, sem movimentos não essenciais.
5. **Given** a apresentação de entrada em andamento, **When** o visitante rola ou interage, **Then** a ação é atendida imediatamente, sem esperar a animação terminar.

---

### User Story 2 - Explorar os três sabores (Priority: P2)

Como visitante, quero alternar entre os sabores e ver a identidade de cada um, para descobrir qual combina comigo.

**Why this priority**: é o principal momento de participação ativa e de diferenciação da linha de produtos.

**Independent Test**: usar somente a seção de sabores e alternar entre os três por toque, mouse e teclado.

**Acceptance Scenarios**:

1. **Given** a seção de sabores visível, **When** o visitante a vê pela primeira vez, **Then** há um sabor já selecionado e os outros dois são claramente selecionáveis.
2. **Given** um sabor selecionado, **When** o visitante escolhe outro, **Then** nome, descrição sensorial, visual da lata, paleta e ambientação mudam para o sabor escolhido.
3. **Given** navegação por teclado, **When** o visitante percorre e aciona os sabores, **Then** o foco é visível, o sabor selecionado é identificado também por tecnologias assistivas e a troca não é atrasada por animação.
4. **Given** uma transição de sabor em andamento, **When** o visitante escolhe outro, **Then** a transição é interrompida e o último sabor escolhido prevalece.
5. **Given** um dispositivo de toque, **When** o visitante interage, **Then** tudo o que dependeria de passar o mouse está disponível por toque.

---

### User Story 3 - Navegar pela experiência (Priority: P3)

Como visitante, quero saber onde estou e saltar para qualquer seção, para explorar no meu ritmo sem ficar preso à narrativa.

**Why this priority**: garante que a experimentação visual não prejudique a usabilidade.

**Independent Test**: acessar cada seção a partir da navegação e do footer, em celular e desktop, por toque, clique e teclado.

**Acceptance Scenarios**:

1. **Given** qualquer ponto da página, **When** o visitante abre ou usa a navegação, **Then** pode ir diretamente a qualquer seção.
2. **Given** uma seção atual, **When** o visitante rola a página, **Then** a navegação indica a seção em que ele está.
3. **Given** um endereço que aponta para uma seção, **When** a página é aberta, **Then** essa seção é exibida com todo o conteúdo visível.
4. **Given** um usuário de teclado, **When** começa a percorrer a página, **Then** pode pular direto para o conteúdo principal.
5. **Given** uma tela pequena com o menu aberto, **When** o visitante escolhe um destino ou fecha o menu, **Then** o menu fecha e o foco é levado a um lugar previsível.

---

### User Story 4 - Absorver o manifesto (Priority: P4)

Como visitante, quero percorrer um manifesto que se revela com a rolagem, para entender no que a VOLT acredita.

**Why this priority**: dá personalidade à marca e liga cultura noturna à performance.

**Independent Test**: rolar apenas o Manifesto e, ao final, pedir ao visitante que descreva a atitude da marca.

**Acceptance Scenarios**:

1. **Given** o início do Manifesto, **When** o visitante rola, **Then** texto e imagens se revelam em sequência, no ritmo da rolagem.
2. **Given** a narrativa em andamento, **When** o visitante rola para trás ou muito rápido, **Then** o conteúdo permanece coerente, sem trechos travados ou invisíveis.
3. **Given** movimento reduzido, **When** o visitante percorre o Manifesto, **Then** todo o texto está disponível em leitura sequencial estática ou com transições discretas.

---

### User Story 5 - Conhecer a lata (Priority: P5)

Como visitante, quero examinar a lata e seus detalhes, para perceber o produto como algo concreto e desejável.

**Why this priority**: aprofunda o desejo pelo produto depois de a marca e os sabores terem sido apresentados.

**Independent Test**: usar somente a seção de produto e acessar todos os detalhes destacados.

**Acceptance Scenarios**:

1. **Given** a seção de produto, **When** o visitante a explora, **Then** vê a lata em destaque e pelo menos três detalhes identificados, cada um com uma explicação curta.
2. **Given** um ponto de detalhe, **When** é acionado por toque, clique ou teclado, **Then** o detalhe correspondente é destacado e sua informação exibida.
3. **Given** qualquer texto da seção, **When** é lido, **Then** não contém alegação médica, nutricional ou de efeito no corpo, e fica claro que o produto é conceitual.

---

### User Story 6 - Entrar no universo VOLT (Priority: P6)

Como visitante, quero ver onde a VOLT vive (rua, noite, música, esporte), para me reconhecer na marca.

**Why this priority**: cria identificação, mas depende da identidade já estabelecida nas seções anteriores.

**Independent Test**: exibir apenas a seção Lifestyle e verificar se o visitante reconhece cultura urbana, música noturna e performance esportiva.

**Acceptance Scenarios**:

1. **Given** a seção Lifestyle, **When** o visitante a percorre, **Then** os três universos (cultura urbana, música noturna, performance esportiva) aparecem e se conectam visualmente.
2. **Given** elementos visuais interativos, **When** o visitante os aciona, **Then** há resposta perceptível, e nenhum conteúdo essencial depende apenas dessa interação.

---

### User Story 7 - Encerrar com impacto (Priority: P7)

Como visitante, quero um final marcante e um caminho claro para continuar, para sair lembrando da VOLT.

**Why this priority**: consolida a memória da marca, mas só tem valor depois da jornada.

**Independent Test**: exibir apenas a Final Experience e o Footer e verificar slogan, ações disponíveis e navegação complementar.

**Acceptance Scenarios**:

1. **Given** o fim da narrativa, **When** a Final Experience aparece, **Then** o slogan e a identidade VOLT são o foco, com ações para voltar ao início e rever os sabores.
2. **Given** o Footer, **When** o visitante o usa, **Then** encontra navegação para as seções, assinatura da marca, aviso de marca fictícia e nenhum link quebrado ou sem destino.

---

### Versões de entrega

| Versão | Conteúdo | Pode ser publicada? |
|---|---|---|
| MVP técnico | Hero (US1), ainda com valores visuais provisórios e a lata vetorial | **Não.** Serve apenas para revisão |
| MVP publicável | Hero (US1), Sabores (US2) e um Footer mínimo | Sim, com autorização do responsável |
| Experiência completa | os sete blocos (US1 a US7) | Sim, após os quality gates |

**Regras do MVP publicável** (definição aprovada em 2026-12-28):

- A chamada principal do Hero leva a uma seção de sabores implementada e com conteúdo, por toque, clique e teclado.
- A seleção dos sabores funciona em celular (toque) e em desktop (mouse e teclado).
- Seções ainda não implementadas são omitidas por completo: sem bloco vazio ou "em construção" e sem link, item de menu ou controle que aponte para elas ou não funcione.
- O Footer mínimo traz a assinatura da marca e o aviso de marca fictícia; a navegação complementar chega com a US7.
- Nomes, descrições, paletas e ambientes dos sabores, e a identidade visual, precisam estar aprovados; nenhum valor provisório é publicado.
- Não há movimento automático contínuo por mais de 5 segundos, já que o controle de pausa (FR-022) chega com a navegação.
- SC-001 e SC-004 são obrigatórios: o teste com cinco participantes adultos é aprovado antes da publicação (decisão aprovada em 2026-12-28).

**Requisitos da experiência completa**: os que dependem de blocos ou histórias ausentes no MVP publicável (os sete blocos de FR-001; navegação, seção atual, endereços de todas as seções e atalho para o conteúdo, FR-002 a FR-004 e FR-006; FR-009, FR-012, FR-014, FR-015, a navegação do FR-016, FR-017 e a parte do FR-018 sobre Product Experience e Lifestyle; e os critérios de sucesso que medem a página inteira) valem para a experiência completa e não são dados como atendidos no MVP publicável. Os demais valem para tudo o que for publicado, assim como os requisitos não funcionais.

### Edge Cases

- Uma imagem, fonte ou outro recurso visual falha ou demora: o texto continua legível, o espaço é preservado e há alternativa textual ou visual.
- O visitante rola muito rápido, pula seções pela navegação ou recarrega no meio da página: cada seção aparece no estado correto, sem depender de ter visto as anteriores.
- A tela é girada ou redimensionada durante uma animação ou com um sabor selecionado: o layout se adapta e o sabor escolhido é mantido.
- A preferência de movimento reduzido muda com a página aberta: passa a valer sem perda de conteúdo.
- O texto é ampliado a 200% ou a página vista com zoom equivalente a 320 px de largura: a tipografia expressiva não se sobrepõe nem fica cortada.
- Telas muito baixas (celular na horizontal) ou muito largas: conteúdo e controles continuam alcançáveis.
- Trocas repetidas e rápidas de sabor: não há estados misturados.
- O conteúdo interativo não pode ser ativado no navegador do visitante (por exemplo, scripts bloqueados): a página não fica em branco; no mínimo, identifica a marca.

## Requirements *(mandatory)*

### Functional Requirements

**Estrutura e navegação**

- **FR-001**: A experiência MUST ser uma única página com, nesta ordem: Hero, Manifesto, Flavors, Product Experience, Lifestyle, Final Experience e Footer.
- **FR-002**: Visitantes MUST poder ir diretamente a qualquer seção principal, de qualquer ponto da página, por toque, clique ou teclado.
- **FR-003**: A navegação MUST indicar a seção atual.
- **FR-004**: Cada seção principal MUST ter endereço próprio, que abre a página nela.
- **FR-005**: A rolagem MUST permanecer sob controle do visitante; a página MUST NOT sequestrar, travar ou inverter a direção da rolagem.
- **FR-006**: A página MUST oferecer um atalho para pular ao conteúdo principal.

**Conteúdo por seção**

- **FR-007**: O Hero MUST exibir nome da marca, identificação do produto como energético, produto em destaque, slogan, chamada principal em tipografia expressiva e uma ação que leve aos sabores.
- **FR-008**: O slogan MUST ser tratado como provisório e definido em um único lugar, de modo que uma troca se reflita em todas as ocorrências.
- **FR-009**: O Manifesto MUST apresentar a personalidade da marca em narrativa textual e visual, revelada em sequência pela rolagem, unindo cultura noturna e performance.
- **FR-010**: Flavors MUST apresentar exatamente três sabores conceituais, cada um com nome, descrição sensorial, lata, paleta e ambientação próprias.
- **FR-011**: Visitantes MUST poder selecionar qualquer sabor a qualquer momento; a seleção MUST ser evidente por mais de um sinal além da cor e anunciada a tecnologias assistivas.
- **FR-012**: Product Experience MUST exibir a lata em destaque com pelo menos três detalhes exploráveis e informações conceituais (por exemplo: conceito do design, acabamento, identidade da linha).
- **FR-013**: Nenhum conteúdo MUST alegar benefícios médicos, nutricionais ou de desempenho corporal, nem informar ingredientes, dosagens ou valores nutricionais inventados.
- **FR-014**: Lifestyle MUST representar cultura urbana, música noturna e performance esportiva, com pessoas retratadas claramente adultas.
- **FR-015**: A Final Experience MUST reforçar slogan e identidade e oferecer ações para voltar ao início e rever os sabores.
- **FR-016**: O Footer MUST conter navegação complementar, assinatura da marca e elementos institucionais, incluindo aviso de que a VOLT é fictícia e o produto não está à venda.

**Interação e movimento**

- **FR-017**: A rolagem MUST conduzir uma narrativa animada ao longo da página, com continuidade perceptível entre seções.
- **FR-018**: Além dos sabores, pelo menos o Hero, Product Experience e Lifestyle MUST ter elementos visuais que respondem ao visitante.
- **FR-019**: Todo botão, link e controle MUST ter resposta perceptível de foco e pressionado, e de hover quando houver ponteiro; estados de carregamento MUST existir onde houver espera perceptível.
- **FR-020**: Toda interação MUST ter equivalente em toque e em teclado; nenhum conteúdo MUST depender exclusivamente de hover ou gesto.
- **FR-021**: Com movimento reduzido, a página MUST remover ou substituir movimentos não essenciais, sem perder conteúdo nem função.
- **FR-022**: Se houver movimento automático contínuo por mais de 5 segundos, o visitante MUST poder pausá-lo ou pará-lo.

**Direção de arte**

- **FR-023**: A identidade MUST combinar, em todas as seções, referências urbanas/noturnas e esportivas, com sistema consistente de cor, tipografia, espaçamento e movimento.
- **FR-024**: Cada seção MUST ter composição própria, evitando repetir a mesma estrutura genérica (como blocos centralizados idênticos ou grades de cartões padronizados).

### Non-Functional Requirements

- **NFR-001 (Acessibilidade)**: MUST buscar conformidade WCAG 2.2 nível AA, incluindo contraste, navegação por teclado, foco visível, estrutura semântica e texto alternativo.
- **NFR-002 (Responsividade)**: MUST ser utilizável a partir de 320 px de largura, em celulares, tablets e desktops, sem rolagem horizontal não intencional.
- **NFR-003 (Performance)**: Objetivos de LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1; recursos pesados fora da primeira dobra MUST ser carregados somente quando necessários.
- **NFR-004 (Motion)**: Toda animação MUST ter propósito declarável (feedback, orientação, hierarquia, continuidade ou expressão da marca), ser interrompível quando acionada pelo visitante e não atrasar ações frequentes ou de teclado.
- **NFR-005 (Segurança visual)**: A página MUST NOT ter conteúdo que pisque mais de 3 vezes por segundo.
- **NFR-006 (Privacidade)**: A página MUST NOT coletar dados pessoais nem usar formulários, rastreamento ou cookies não essenciais.
- **NFR-007 (Compatibilidade)**: MUST funcionar nas duas versões estáveis mais recentes dos principais navegadores de desktop e celular.
- **NFR-008 (Publicação)**: O conteúdo MUST ser estático, publicável sem serviços de servidor próprios.

### Key Entities

- **Seção**: bloco da narrativa; tem posição, título, endereço e conteúdo.
- **Sabor**: um dos três conceitos; tem nome, descrição sensorial, paleta, ambientação e visual de lata.
- **Detalhe do produto**: ponto explorável da lata; tem título e explicação conceitual.
- **Identidade da marca**: nome, slogan provisório, assinatura e linguagem visual, compartilhados por toda a página.

Todo o conteúdo é fixo e definido pelo projeto; nenhum dado é criado ou armazenado pelo visitante.

## Success Criteria *(mandatory)*

### Measurable Outcomes

Os critérios com participantes usam um teste informal com pelo menos 5 pessoas do público-alvo (18+).

- **SC-001**: Após 10 segundos no Hero, pelo menos 4 de 5 participantes identificam que se trata de uma marca de energético e reconhecem sua atitude.
- **SC-002**: Após percorrer a página, pelo menos 4 de 5 citam tanto a referência urbana/noturna quanto a esportiva.
- **SC-003**: Pelo menos 4 de 5 descrevem a página como diferente de um site genérico, atribuindo nota 4 ou 5 (de 5) para originalidade.
- **SC-004**: 100% dos participantes conseguem ver os três sabores sem ajuda, em até 30 segundos depois de chegar à seção.
- **SC-005**: Qualquer seção principal é alcançada em no máximo 2 ações a partir de qualquer ponto.
- **SC-006**: 100% do conteúdo e das funções são acessíveis só por teclado, só por toque e com movimento reduzido.
- **SC-007**: Nenhuma violação crítica ou séria de acessibilidade em verificação automatizada, e nenhuma falha de nível A ou AA conhecida e não justificada na verificação manual.
- **SC-008**: Em celular de porte médio com rede móvel: conteúdo principal visível em até 2,5 s, resposta às interações em até 200 ms e deslocamento de layout ≤ 0,1.
- **SC-009**: Zero rolagem horizontal não intencional e zero conteúdo cortado em larguras de 320, 390, 768, 1280 e 1920 px.
- **SC-010**: Zero alegações médicas ou nutricionais e zero campos de coleta de dados em revisão do conteúdo publicado.

## Scope

### Dentro do escopo

- Uma única landing page, somente front-end, com as sete seções e interações descritas.
- Conteúdo textual e visual da marca fictícia, incluindo os três sabores.

### Fora do escopo

- Backend, banco de dados, cadastro, login e contas.
- Checkout, pagamentos, carrinho, preços ou loja.
- Formulários, newsletter ou qualquer coleta de dados pessoais.
- Páginas adicionais, blog, painel de administração ou edição de conteúdo.
- Análise de uso (analytics), pixels de rastreamento e integrações com redes sociais.
- Múltiplos idiomas.
- Reprodução de áudio ou música.
- Produto real, rotulagem regulatória e informações nutricionais.
- Portão de verificação de idade.

## Assumptions

- O texto é em português do Brasil, com slogan e expressões de marca em inglês.
- A chamada principal do Hero é o slogan "BREAK THE LIMIT"; a ação associada convida a explorar os sabores.
- Os nomes, descrições e paletas dos três sabores serão criados no projeto, com revisão do responsável; são conceituais e não prometem ingredientes reais.
- Os visuais (lata, cenas de lifestyle) são criações originais para o projeto ou materiais com direito de uso, sem marcas de terceiros nem pessoas reais identificáveis sem autorização.
- O universo musical é expresso visualmente; não há som, o que evita reprodução indesejada.
- Por ser uma marca fictícia, sem venda nem coleta de dados, não há verificação de idade; o público 18+ orienta o tom e a representação das pessoas.
- O Footer não aponta para perfis, empresas ou páginas legais inexistentes; traz apenas navegação, assinatura e avisos.
- Sem analytics, os critérios de sucesso são medidos por testes manuais, verificações automatizadas e testes com participantes.
- A conclusão da funcionalidade segue os quality gates da Constitution, incluindo a auditoria independente do Codex.
