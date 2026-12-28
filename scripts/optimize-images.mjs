// Gera derivados AVIF e WebP a partir de masters. Execução manual; não roda no `build`.
//
//   npm run assets:build -- --widths 360,560,800 [--out public/images] master.png [...]
//
// Saída com nomes estáveis: <nome-do-master>-<largura>.<avif|webp>
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const FORMATS = {
  avif: { quality: 55 },
  webp: { quality: 80 },
};

const { values, positionals: masters } = parseArgs({
  allowPositionals: true,
  options: {
    widths: { type: 'string' },
    out: { type: 'string', default: 'public/images' },
  },
});

const widths = (values.widths ?? '').split(',').map(Number);

if (masters.length === 0 || widths.some((width) => !Number.isInteger(width) || width <= 0)) {
  console.error('Uso: optimize-images.mjs --widths 360,560 [--out pasta] master.png [...]');
  process.exit(1);
}

await mkdir(values.out, { recursive: true });

for (const master of masters) {
  const { width: masterWidth } = await sharp(master).metadata();
  const tooWide = widths.filter((width) => width > masterWidth);
  if (tooWide.length > 0) {
    console.error(`${master}: tem ${masterWidth} px; não amplio para ${tooWide.join(', ')} px.`);
    process.exit(1);
  }

  const name = path.parse(master).name;
  for (const width of widths) {
    for (const [format, options] of Object.entries(FORMATS)) {
      const file = path.join(values.out, `${name}-${width}.${format}`);
      const { size } = await sharp(master).resize({ width }).toFormat(format, options).toFile(file);
      console.log(`${file}  ${(size / 1024).toFixed(1)} KB`);
    }
  }
}
