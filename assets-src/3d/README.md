# Lata VOLT em 3D (T032, T033)

Ferramenta autorizada: `bpy` 5.3.1 (Blender como módulo Python, PyPI, GPL). Só renderiza; nada dela vai para o site.
Testada com Python 3.13 em Linux, render por CPU (Cycles).

## Reproduzir

```bash
python3 -m venv /tmp/bpyenv
```

```bash
/tmp/bpyenv/bin/pip install bpy==5.3.1
```

```bash
node scripts/rasterize-labels.mjs
```

Dentro de `assets-src/3d/`:

```bash
/tmp/bpyenv/bin/python render.py --camera hero --label ../masters/label-l00-linha.png --out ../masters/a01-proof.png --width 600 --samples 64 --save can.blend
```

O ambiente virtual fica fora do repositório (cerca de 1 GB). Modelo, materiais, luzes e câmeras estão todos em `render.py`; `can.blend` é a cena salva pelo mesmo script.

## Peças finais

Latas (1200 x 2400): `--camera hero --line --drops --width 1200 --samples 48`, com o rótulo de cada sabor e `--accent`. Frente: `--camera front --drops`.

A apresentação em "A lata" não usa mais quadros renderizados: a volta é desenhada ao vivo (`src/components/can3d`), com a mesma câmera de `--frames`.
O verso dos rótulos (slogan e frase do sabor) foi acrescentado depois dos renders parados, que mostram só a frente.

Cenas do Universo: `python scenes.py ../masters 960 48`.
