# Plano de Assets: VOLT

Planejamento apenas: **nenhuma imagem foi gerada ou baixada**.

## Critérios aprovados para a lata (2026-12-28)

Produção por **render original em 3D**. Critérios obrigatórios:

| # | Critério | Como se verifica |
|---|---|---|
| C1 | Embalagem original e exclusiva da VOLT | modelo e arte criados para o projeto, sem modelos, rótulos ou marcas de terceiros |
| C2 | Identidade única nos três sabores | mesma geometria, câmeras e sistema gráfico; variam cor, nome do sabor e luz |
| C3 | Logotipo e textos aplicados separadamente | arte vetorial própria aplicada como textura, nunca gerada por IA; legibilidade conferida no tamanho real de exibição, celular incluído |
| C4 | Render principal, ângulos complementares e detalhes | A01–A04 e A08–A10 |
| C5 | Arquivo-fonte 3D preservado | com Blender ou outra ferramenta, versionar o `.blend` (ou equivalente), os scripts usados e as texturas em `assets-src/3d/`, com versão da ferramenta e passos para renderizar de novo |
| C6 | Exportações otimizadas para a web | AVIF + WebP com alpha, larguras responsivas, dentro dos orçamentos do plan.md; masters fora de `public/` |
| C7 | Imagens estáticas renderizadas têm prioridade | 3D interativo no navegador exige justificativa técnica registrada no plan.md e aprovação |

O quadro de prova de A01 continua sujeito a aprovação antes das variações. A alternativa vetorial (SVG) é apenas contingência, e adotá-la também exige aprovação. Se os arquivos-fonte ficarem grandes demais para o Git, decidir o armazenamento antes de versioná-los.

## Regras

- Lata: imagem original; texto e logotipo nunca gerados por IA, sempre aplicados a partir do vetor.
- Fotos: sem marcas de terceiros; pessoas claramente adultas e, sem autorização de modelo verificada, **não identificáveis** (silhueta, costas, desfoque de movimento, mãos, pés).
- Sem insinuar que alguém retratado endossa a VOLT.
- Dimensões abaixo são do master; os derivados saem em AVIF + WebP.

## 1. Lata principal (Hero)

| ID | A01 `can-hero` |
|---|---|
| Finalidade / seção | produto em destaque / Hero |
| Descrição | lata alta e fina, alumínio escuro fosco, linha do limite em relevo gráfico, luz lateral laranja (sódio) e contraluz violeta, gotas de condensação discretas, vista 3/4 |
| Formato / proporção | PNG com alpha (master), 1:2 |
| Dimensões | 1600 × 3200; derivados 360, 560, 800, 1120 px de largura |
| Origem | render original |
| Alternativa | lata vetorial em SVG com gradientes e o mesmo rótulo |
| Rótulo | L00, rótulo de linha: marca, sem nome de sabor |

A Final Experience reutiliza A01.

**Rótulo de A01 (L00)**: logotipo, símbolo, linha do limite e "bebida conceitual", nas cores aprovadas da marca, sem nome, descrição ou cor de sabor. Assim o Hero não depende da aprovação dos sabores.

**Rota B (fallback como peça final)**: se a ferramenta 3D for recusada ou inviável, ou o quadro de prova for recusado sem nova rodada, o responsável pode aprovar a lata vetorial como peça final (tasks.md, T106). Nesse caso: A01 é a lata vetorial com L00; A02–A04 são a mesma lata com L03–L05; A08–A10 seguem as alternativas vetoriais da tabela; L06 usa a lata vetorial. C1–C3, C5 (fontes SVG) e C6 continuam valendo; em C4, as vistas são vetoriais; C7 não muda.

## 2. Sabores e vistas de detalhe

Nomes e textos são propostas de trabalho, a confirmar antes da produção dos rótulos; descrevem só sensação, sem ingredientes ou efeitos.

| Sabor | Sensação proposta | Cor |
|---|---|---|
| **Sódio** | cítrico, quente, fim seco | laranja |
| **Ultravioleta** | frutas escuras, gelado | violeta |
| **Giz** | limpo, mineral, leve | branco giz |

| ID | Finalidade / seção | Descrição | Formato, proporção, dimensões | Origem | Alternativa |
|---|---|---|---|---|---|
| A02–A04 `can-{sabor}` | representar cada sabor / Sabores | mesma cena e câmera de A01, rótulo e luz próprios | PNG alpha, 1:2, 1200 × 2400; derivados 360, 560, 800, 1120 | render original | SVG recolorido |
| A05–A07 `ambience-{sabor}` | ambiente do sabor / Sabores | abstrato: rastro de luz de rua; feixes de pista; nuvem de giz | 16:9 2400 × 1350 e recorte 4:5 1200 × 1500 | composição original (procedural) | gradientes e grão em CSS |
| A08 `can-front` | detalhe "design" / Lata | vista frontal | PNG alpha, 1:2, 1200 × 2400; derivados 360, 560, 800, 1120 | render original | SVG |
| A09 `can-top` | detalhe "topo e anel" / Lata | vista superior inclinada | PNG alpha, 1:1, 1600 × 1600; derivados 480, 800, 1200, 1600 | render original | ilustração técnica vetorial |
| A10 `can-finish` | detalhe "acabamento" / Lata | macro do relevo e da textura fosca | 4:5, 1600 × 2000; derivados 480, 800, 1200, 1600 | render original | ampliação estilizada em SVG |

### Derivados dos ambientes (A05–A07)

AVIF com fallback WebP, sem alpha. Os limites valem por arquivo, nos dois formatos, e são alvos a confirmar na medição (tasks.md, T115 e T095).

| Uso | Proporção | Larguras | Limite por largura |
|---|---|---|---|
| Tela estreita (abaixo do breakpoint de `tokens.css`, referência 768 px) | 4:5 | 480, 800, 1200 px | 40, 70, 110 KB |
| Tablet e desktop | 16:9 | 960, 1280, 1920, 2400 px | 60, 90, 150, 200 KB |

Dimensões: 4:5 em 480×600, 800×1000 e 1200×1500; 16:9 em 960×540, 1280×720, 1920×1080 e 2400×1350. A página usa `<picture>` com o recorte por largura de tela, `srcset`/`sizes`, `loading="lazy"` e `dominantColor`. Se um arquivo passar do limite, reduzir a qualidade ou simplificar o grão da composição.

## 3. Cultura urbana e noturna (Universo)

Destino dos derivados: 480, 800, 1200, 1600 px.

| ID | Descrição | Formato / proporção / master | Origem | Alternativa |
|---|---|---|---|---|
| U01 | rua molhada à noite com luz de sódio, sem letreiros legíveis | JPG, 16:9, 2400 × 1350 | Unsplash ou Pexels | ilustração gráfica original em duotom |
| U02 | silhuetas em pista com luz violeta | JPG, 4:5, 1600 × 2000 | Unsplash ou Pexels | feixes abstratos + silhuetas vetoriais |
| U03 | mãos em equipamento de som, em close | JPG, 1:1, 1600 × 1600 | Unsplash ou Pexels | composição tipográfica com ondas gráficas |

U01 também pode aparecer em um quadro do Manifesto.

## 4. Performance esportiva (Universo)

| ID | Descrição | Formato / proporção / master | Origem | Alternativa |
|---|---|---|---|---|
| S01 | corrida noturna, desfoque de movimento | JPG, 16:9, 2400 × 1350 | Unsplash ou Pexels | silhueta vetorial com rastros |
| S02 | salto de skate, figura em contraluz | JPG, 4:5, 1600 × 2000 | Unsplash ou Pexels | ilustração de trajetória |
| S03 | mãos com giz, escalada ou barra, em close | JPG, 4:5, 1600 × 2000 | Unsplash ou Pexels | textura de giz + tipografia |

Todas recebem o mesmo tratamento de cor (duotom da paleta) para parecerem uma única série.

## 5. Texturas e elementos gráficos

| ID | Finalidade / seção | Descrição | Formato / dimensões | Origem | Alternativa |
|---|---|---|---|---|---|
| T01 | unidade visual / global | grão de filme | WebP repetível, 512 × 512, ≤ 40 KB | procedural original | ruído SVG ou nenhum |
| T02 | assinatura e transições / global | linha do limite, íntegra e rompida | SVG, viewBox 1440 × 200 | desenho original | borda em CSS |
| T03 | esporte / Manifesto, Lata | marcações de pista, medidas, números | SVG, variável | desenho original | linhas em CSS |
| T04 | rua / Manifesto, Final | respingo e adesivo abstratos, sem texto | SVG (preferido) ou WebP 1200 × 1200 | original | formas vetoriais simples |

## 6. Logo e identidade

| ID | Finalidade / seção | Descrição | Formato / dimensões | Origem | Alternativa |
|---|---|---|---|---|---|
| L01 | logotipo / navegação, Footer, rótulo | "VOLT" com corte diagonal da linha | SVG, cerca de 4:1, curvas convertidas | desenho original | wordmark em Anybody |
| L02 | símbolo / favicon, Final | V rompido pela linha | SVG 1:1; PNG 180 e 512 | original | letra V da fonte |
| L00 | rótulo de linha / lata principal | logo, símbolo, linha e "bebida conceitual", sem sabor | SVG, cerca de 3:2 (2400 × 1600) | original | — (necessário para A01) |
| L03–L05 | rótulos / lata | arte plana por sabor: logo, sabor, "bebida conceitual"; **sem** tabela nutricional, volume ou alegações | SVG, proporção do cilindro, cerca de 3:2 (2400 × 1600) | original | — (necessário para as latas) |
| L06 | compartilhamento / meta | lata, logo e slogan | JPG 1200 × 630 | composição de A01 + L01 | cartão tipográfico |

O slogan nas peças rasterizadas (L06) deve ser regenerado se mudar. Na página ele é texto, não imagem, e não entra nos rótulos.

## Registro de origem e licença

Arquivo `assets-src/LICENSES.md`, uma linha por recurso, preenchido **no momento da obtenção**:

`ID · arquivo · origem · autor · URL da página · licença · data de acesso · atribuição · marcas visíveis? · pessoa identificável? · edições`

- Atribuição não é exigida pelas licenças padrão do Unsplash e do Pexels; será registrada de todo modo e, se você quiser, listada como texto no Footer.
- Para originais: ferramenta, script ou prompt e responsável.
- Sem registro completo, o recurso não entra no build.
- **Responsável**: só o coordenador escreve em `assets-src/LICENSES.md`; não há registros por recurso em outros arquivos.
- **Atualização**: quem obtém ou produz o recurso entrega a linha completa junto com a tarefa; o coordenador a grava no mesmo momento. Troca, edição ou remoção de recurso atualiza a linha na mesma entrega.

## Ordem de produção

1. L01, L02, T02 (identidade).
2. L00 (rótulo de linha) → **aprovação**.
3. Quadro de prova de A01 → **aprovação**.
4. L03–L05 (rótulos dos sabores, após a aprovação dos sabores) e A02–A10.
5. Seleção de U e S (3 candidatas por item) → **aprovação**.
6. Texturas e L06.

A implementação pode começar com os fallbacks vetoriais, sem esperar os finais.
