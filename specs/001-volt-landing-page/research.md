# Research: Landing Page da VOLT

Versões consultadas no registro npm em 2026-12-28. Fixar as versões exatas na instalação (lockfile).

## Base

**Decisão**: React 19.3, Vite 8.4, TypeScript ~6.0.
**Motivo**: stack da Constitution. O TypeScript 7.1 já existe, mas o `typescript-eslint` atual exige `<6.1.0`.
**Alternativas**: TypeScript 7 sem lint com tipos; Next.js (não há necessidade de servidor).

## Estilos

**Decisão**: CSS Modules + custom properties.
**Motivo**: sem dependência, sem estética herdada, escopo por componente.
**Alternativas**: Tailwind e kits de componentes (empurram para o visual genérico); CSS-in-JS (custo em execução).

## Animação

**Decisão**: `motion` 15 como única biblioteca.
**Motivo**: cobre entradas, saídas, gestos, springs e scroll ligado a `sticky`.
**Alternativas**: GSAP + ScrollTrigger. Hoje é gratuito, inclusive para uso comercial, sob a [licença própria "no charge"](https://gsap.com/community/standard-license/) (não é open source). Não há caso na v1 que o justifique. Só reconsiderar se um quadro do Manifesto exigir uma timeline com várias fases encadeadas que fique ilegível em `useTransform`, registrando a justificativa no plano e sem dividir propriedades com o Motion.

## 3D

**Decisão**: sem Three.js nem React Three Fiber.
**Motivo**: a spec pede detalhes exploráveis, não rotação livre. Vistas pré-renderizadas dão o mesmo resultado visual, com muito menos peso e sem requisito de WebGL.
**Alternativas**: R3F com `lazy` só na seção da lata. Reabrir apenas se a aprovação exigir girar a lata livremente.

## Produção da lata

**Decisão**: render original offline, com o rótulo vetorial aplicado como textura.
**Motivo**: identidade consistente entre três sabores e várias vistas, sem texto artificial e sem licença de terceiros.
**Alternativas**: (1) lata em branco gerada por IA + rótulo composto por script: não há gerador de imagens nesta sessão e os ângulos não seriam consistentes; (2) lata em SVG/CSS: leve e nítida, porém menos realista (é o fallback).
**Ferramenta**: Blender, ou o módulo `bpy` do PyPI, que precisa ser validado em um teste antes de ser adotado.

## Python

**Decisão**: opcional e somente offline (render e composição). Os derivados finais são versionados; `npm ci && npm run build` não usa Python.
**Derivados web**: script Node com `sharp` (dependência de desenvolvimento, execução manual).

## Fontes

**Decisão**: `@fontsource-variable/anybody` e `@fontsource-variable/instrument-sans` (OFL-1.1).
**Motivo**: auto-hospedadas, sem chamadas externas. A existência do eixo de largura no pacote deve ser conferida na instalação.
**Alternativas**: Google Fonts remoto (terceiro em execução); fontes pagas (licenciamento).

## Testes e qualidade

**Decisão**: Playwright 1.63 (igual ao pré-instalado), axe, ESLint 10 com `typescript-eslint` e `eslint-plugin-react-hooks`.
**Motivo**: cobre os fluxos da spec sem uma segunda ferramenta de teste.
**Alternativas**: Vitest (há pouca lógica isolada; adicionar se surgir); `eslint-plugin-jsx-a11y` (não declara suporte a ESLint 10; axe cobre).

## Roteamento e rolagem

**Decisão**: âncoras nativas, `IntersectionObserver`, `scroll-behavior` condicionado a não haver reduced motion.
**Alternativas**: roteador (uma só página); bibliotecas de rolagem suave (ferem FR-005 e pesam).

## Preview no ambiente Cloud

**Achado**: não encontrei recurso oficial para abrir o `localhost` de uma sessão cloud; as fontes são secundárias ([pedido aberto no repositório do Claude Code](https://github.com/anthropics/claude-code/issues/115913)).
**Decisão**: capturas pelo Playwright no dia a dia; build estático publicado como artifact privado, com sua aprovação, para navegar; execução local para o teste final.
**Alternativas**: túnel público (expõe o servidor e exige liberar rede); hospedagem estática (decisão de publicação).

## Licenças de imagens

- **Unsplash** (licença padrão): sem atribuição obrigatória; marcas e pessoas reconhecíveis podem exigir autorização ([licença](https://unsplash.com/license), [releases e marcas](https://help.unsplash.com/articles/2612329-releases-and-trademarks)). Não usar Unsplash+ sem assinatura.
- **Pexels**: sem atribuição obrigatória; há restrições para pessoas identificáveis, endosso implícito e marcas ([regras](https://help.pexels.com/hc/en-us/articles/360042332714-What-are-the-rules-for-using-Pexels-photos-or-videos), [termos](https://pexels.com/terms-of-service)).

Os textos foram vistos por resultados de busca; reler a licença vigente no momento de cada download.

## Ferramentas e procedimentos de assets

Nada foi instalado. Só entram as ferramentas já previstas no plano, todas sujeitas à autorização de instalação (T001); a ferramenta 3D depende de autorização própria (T032). Qualquer outra (editor vetorial, conversor de texto em curvas, biblioteca de imagem) exige justificativa no plan.md e aprovação.

| Produto | Procedimento proposto | Ferramenta |
|---|---|---|
| L01, L02, T02–T04 | SVG desenhado à mão, com formas e letras do logotipo já como caminhos | nenhuma |
| L00, L03–L05 (textura) | SVG rasterizado no Chromium com a fonte aprovada incorporada; o texto não precisa virar curva | Playwright |
| PNG 180 e 512 de L02 | captura do SVG em tamanho exato | Playwright |
| Lata e vistas | render offline por script | Blender ou `bpy` (T032) |
| Lata vetorial (rota B) | SVG em componente; exportação rasterizada quando necessário | Playwright |
| Ambientes A05–A07 | script Node gera SVG, rasterizado | Node, `sharp` |
| Duotom das fotos e derivados AVIF/WebP | script Node | `sharp` |
| Grão T01 | script Node gera o ruído | Node, `sharp` |
| Cartão L06 | página HTML local capturada, com o slogan lido de `brand.ts` | Playwright |
| Screenshots do README | captura do build real | Playwright |

Os scripts ficam em `scripts/`, rodam manualmente, leem as cores de `src/styles/tokens.css` e registram os passos para reprodução.

## Acesso do auditor

O auditor precisa ler o código sem que isso exija commit ou push (Constitution VII). Opções, nesta ordem:

1. **No mesmo ambiente**: o auditor lê a árvore de trabalho, sem escrever nela.
2. **Pacote para revisão**: o coordenador gera em `review-package/` (ignorado pelo Git) um arquivo com os fontes, specs e testes, sem `node_modules/`, `dist/` nem dados pessoais, mais o hash; o responsável o entrega ao auditor.
3. **Por branch**: somente se o responsável autorizar commit e push, a cada vez.

O relatório identifica o que foi revisado. **Decisão pendente**: qual opção usar, e se um segundo agente Claude revisor complementa ou substitui o Codex. A Constitution VI nomeia o Codex: até haver decisão, ele continua sendo o auditor exigido. Um segundo Claude pode complementar sem contar como essa auditoria; substituir exige emenda à Constitution, aprovada pelo responsável.
