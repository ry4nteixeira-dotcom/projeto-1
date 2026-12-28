# Checkpoint único de decisões — 2026-12-28

Nada aqui está aprovado. Os valores só entram no código depois da sua resposta.

## 1. Identidade visual (T008) — recomendo A

| Direção | Imagem | Fontes (OFL) | Cores | Consequência |
|---|---|---|---|---|
| **A. A linha do limite** | `direcao-A.png` | Anybody + Instrument Sans | #0B0B12 #F2EFE6 #FF5A1F #6B3BFF | já prevista no plano e nas dependências autorizadas |
| B. Cronômetro | `direcao-B.png` | Big Shoulders + Instrument Sans | #E9EDF2 #0A0C10 #1638FF #D81E2C | página clara, mais esportiva, menos noturna |
| C. Alta tensão | `direcao-C.png` | Archivo + Instrument Sans | #101A3A #EDF1F7 #FF2D87 #8FE3F5 | mais noturna; o raio é um clichê do setor |

Contraste medido (texto / destaque / 2º destaque / botão): A 17,1 · 6,3 · 3,5 · 6,3. B 16,6 · 5,9 · 4,3 · 6,9. C 15,1 · 4,9 · 11,8 · 4,9.
O 2º destaque de A (3,5) e o de B (4,3) ficam restritos a texto grande e gráficos.
B e C exigem autorizar o pacote da fonte de títulos (`@fontsource-variable/big-shoulders@6.0.2` ou `@fontsource-variable/archivo@6.0.1`).

Libera: T010, depois T029, T030, T059, T061, T076, T082.

## 2. Logo e linha (T029) — `identidade-esboco.png`

Esboços de L01, L02 e T02 para a direção A. Aprovando o caminho, produzo os SVGs finais em curvas. Libera: navegação (T110, T049–T054), Footer final e favicon.

## 3. Sabores (T030) — `sabores-proposta.png`

| Sabor | Descrição | Fundo / texto | Contraste |
|---|---|---|---|
| Sódio | cítrico, quente, fim seco | #FF5A1F / #0B0B12 | 6,3 |
| Ultravioleta | frutas escuras, gelado | #5A2BF0 / #F2EFE6 | 6,0 |
| Giz | limpo, mineral, leve | #F2EFE6 / #0B0B12 | 17,1 |

Ambientes: rastro de luz de rua, feixes de pista, nuvem de giz. Libera: T031, T046, T047.

## 4. Texto do manifesto (T058)

1. A cidade não fecha. Você também não.
2. Uma volta a mais, quando as pernas pedem para parar.
3. O grave segura a madrugada.
4. BREAK THE LIMIT (vem de `brand.ts`).

O quadro 2 fala de atitude, não de efeito do produto. Se soar como promessa de desempenho, troco por "Mais uma volta.". Libera: T060–T063.

## 5. Lata em 3D (T032) — recomendo autorizar `bpy` 5.3.1

Blender como módulo Python (PyPI, GPL), usado só para renderizar; não entra no site. A compatibilidade com o Python 3.13 daqui ainda não foi testada; sem GPU, o render é por CPU (4 núcleos). Alternativa: rota B, lata vetorial como peça final (mais rápida, menos realista). Libera: T033–T036.

## 6. Fotos (T076)

- (a) **Recomendo**: composições gráficas originais em duotom, sem fotos: sem risco de licença, mas sem a fotografia que você pediu.
- (b) Você baixa de Unsplash ou Pexels e envia: fotografia real, depende de você.
- (c) Você libera os hosts no ambiente e eu reúno 3 candidatas por item.

## 7. Preview e commit

Este ambiente não expõe `localhost` para o seu computador. Opções: capturas (atual), artifact privado com o build (precisa do seu OK) ou rodar na sua máquina (precisa de commit e push).

## Pendências que não são de agora

- A Skill `emil-design-eng`, `web-design-guidelines` e `vercel-react-best-practices` não estão instaladas aqui.
- Auditoria do Codex (T022, T038, T048…) indisponível.
- SC-001 e SC-004: teste com 5 pessoas, depois dos assets finais.
