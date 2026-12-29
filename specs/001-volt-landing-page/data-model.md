# Data Model: Landing Page da VOLT

Não há banco, persistência nem dados de visitantes. Este documento descreve apenas o **conteúdo estático tipado** em `src/content/` e o estado efêmero da interface.

## Conteúdo

| Entidade | Campos | Regras |
|---|---|---|
| Brand | `name`, `slogan`, `descriptor`, `signature`, `fictionNotice` | `slogan` só existe aqui (FR-008) |
| Section | `id`, `navLabel`, `title` | 6 itens, na ordem: `inicio`, `manifesto`, `sabores`, `lata`, `universo`, `final` (FR-001, FR-004); o Footer não é destino. No MVP publicável só `inicio` e `sabores` são renderizados |
| Flavor | `id`, `name`, `sensory`, `palette {bg, fg, accent}`, `canImage`, `ambienceImage` | exatamente 3 (tupla tipada); `fg`/`bg` com contraste AA |
| ProductDetail | `id`, `title`, `description`, `view`, `hotspot {x, y}` | pelo menos 3; coordenadas em % da vista; texto sem alegações (FR-013) |
| ImageAsset | `src` por formato e largura, `width`, `height`, `alt`, `dominantColor`, `narrow?` (`src`, `width`, `height`) | `alt` vazio só em decorativas; `narrow` só quando há recorte próprio para tela estreita (ambientes 4:5) |

## Estado da interface (memória)

| Estado | Inicial | Transição |
|---|---|---|
| `selectedFlavor` | primeiro sabor | qualquer → qualquer; a última escolha vence |
| `activeSection` | pela âncora ou `inicio` | pela rolagem |
| `openDetail` | nenhum | no máximo um aberto |
| `menuOpen` | falso | fecha ao escolher destino, Esc ou botão |
| `motionPaused` | falso | botão global |
| `reducedMotion` | preferência do sistema | muda ao vivo |

Recarregar a página restaura os valores iniciais.
