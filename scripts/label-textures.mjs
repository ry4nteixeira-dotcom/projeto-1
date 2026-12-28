// Texturas dos rótulos para a lata em tempo real (src/components/can3d).
//
//   node scripts/label-textures.mjs
import sharp from 'sharp';

const labels = { linha: 'l00-linha', sodio: 'l03-sodio', ultravioleta: 'l04-ultravioleta', giz: 'l05-giz' };

for (const [name, file] of Object.entries(labels)) {
  const out = `public/images/label-${name}.webp`;
  await sharp(`assets-src/masters/label-${file}.png`).resize(1536, 1024).webp({ quality: 88 }).toFile(out);
  console.log(out);
}
