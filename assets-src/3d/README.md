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

Sequência (60 quadros): `--camera hero --line --drops --width 540 --samples 20 --frames 60 --out <pasta>`, convertidos para AVIF em `public/images/reveal/`.

Cenas do Universo: `python scenes.py ../masters 960 48`.
