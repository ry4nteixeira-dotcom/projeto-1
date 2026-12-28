// T01: grão de filme procedural, 512 x 512, repetível. Semente fixa para reproduzir.
import sharp from 'sharp';

const size = 512;
let seed = 7;
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
// Dois níveis de cinza, sem perdas: ~1 bit por pixel, dentro do limite de 40 KB.
const pixels = Buffer.from(Uint8Array.from({ length: size * size }, () => (random() < 0.5 ? 96 : 160)));

const info = await sharp(pixels, { raw: { width: size, height: size, channels: 1 } })
  .webp({ lossless: true, effort: 6 })
  .toFile('public/images/t01-grain.webp');
console.log(`t01-grain.webp ${(info.size / 1024).toFixed(1)} KB`);
