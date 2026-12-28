// Ambientes A05–A07: composição procedural original e reproduzível (semente fixa).
//
//   node scripts/ambience/generate.mjs
//
// Masters sem grão em assets-src/masters/; o grão entra só nos derivados.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const random = (seed) => () => ((seed = (seed * 48271) % 2147483647) - 1) / 2147483646;
const range = (next, min, max) => min + next() * (max - min);

const scenes = {
  // Rastro de luz de rua: traços longos em diagonal.
  sodio: (w, h, next) => {
    const colors = ['#FFD9A0', '#FF8A4F', '#E4460E', '#FFF1DA'];
    const trails = Array.from({ length: 26 }, (_, i) => {
      const y = range(next, -0.1, 1.1) * h;
      const x = range(next, -0.3, 0.8) * w;
      const len = range(next, 0.25, 0.8) * w;
      const width = range(next, 0.003, 0.028) * h;
      return `<path d="M${x} ${y}l${len} ${-len * 0.32}" stroke="${colors[i % 4]}" stroke-width="${width}" opacity="${range(next, 0.35, 0.8).toFixed(2)}"/>`;
    }).join('');
    return `<rect width="${w}" height="${h}" fill="#FF5A1F"/><g filter="url(#soft)" stroke-linecap="round">${trails}</g>`;
  },
  // Feixes de pista: cones de luz saindo do alto.
  ultravioleta: (w, h, next) => {
    const beams = Array.from({ length: 9 }, (_, i) => {
      const from = range(next, 0.1, 0.9) * w;
      const to = range(next, -0.2, 1.2) * w;
      const spread = range(next, 0.04, 0.13) * w;
      const color = i % 3 === 0 ? '#2A0E8F' : '#A98BFF';
      return `<path d="M${from - 6} -20h12L${to + spread} ${h}h${-2 * spread}Z" fill="${color}" opacity="${range(next, 0.16, 0.42).toFixed(2)}"/>`;
    }).join('');
    return `<rect width="${w}" height="${h}" fill="#5A2BF0"/><g filter="url(#soft)">${beams}</g>`;
  },
  // Nuvem de giz: poeira mais densa no centro.
  giz: (w, h, next) => {
    const gauss = () => (next() + next() + next() + next() - 2) / 2;
    const cloud = Array.from({ length: 16 }, () => {
      return `<circle cx="${w / 2 + gauss() * w * 0.7}" cy="${h * 0.6 + gauss() * h * 0.5}" r="${range(next, 0.08, 0.2) * h}" fill="#CFC9B6" opacity="0.4"/>`;
    }).join('');
    const dust = Array.from({ length: 900 }, () => {
      return `<circle cx="${w / 2 + gauss() * w * 1.2}" cy="${h * 0.58 + gauss() * h * 1.1}" r="${next() ** 3 * h * 0.008 + 1}" fill="#8A877F" opacity="${range(next, 0.25, 0.7).toFixed(2)}"/>`;
    }).join('');
    return `<rect width="${w}" height="${h}" fill="#F2EFE6"/><g filter="url(#cloud)">${cloud}</g>${dust}`;
  },
};

const svg = (scene, w, h) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${h * 0.006}"/></filter>
<filter id="cloud" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${h * 0.06}"/></filter>
${scene(w, h, random(7))}</svg>`;

/** Grão neutro e determinístico, misturado por `overlay`. */
function grain(w, h) {
  const next = random(11);
  const data = Buffer.alloc(w * h);
  for (let i = 0; i < data.length; i += 1) data[i] = 108 + Math.floor(next() * 40);
  return { input: data, raw: { width: w, height: h, channels: 1 }, blend: 'overlay' };
}

const formats = [
  { suffix: '', master: [2400, 1350], widths: [[960, 60], [1280, 90], [1920, 150], [2400, 200]] },
  { suffix: '-tall', master: [1200, 1500], widths: [[480, 40], [800, 70], [1200, 110]] },
];

await mkdir('public/images', { recursive: true });
for (const [name, scene] of Object.entries(scenes)) {
  for (const { suffix, master: [w, h], widths } of formats) {
    const master = `assets-src/masters/ambience-${name}${suffix}.png`;
    await sharp(Buffer.from(svg(scene, w, h))).removeAlpha().png({ compressionLevel: 9 }).toFile(master);
    for (const [width, limit] of widths) {
      const height = Math.round((width * h) / w);
      const resized = await sharp(master).resize(width, height).toBuffer();
      const grained = await sharp(resized).composite([grain(width, height)]).png().toBuffer();
      for (const format of ['avif', 'webp']) {
        const file = `public/images/ambience-${name}${suffix}-${width}.${format}`;
        let quality = format === 'avif' ? 55 : 76;
        let info;
        do {
          info = await sharp(grained).toFormat(format, { quality }).toFile(file);
          quality -= 8;
        } while (info.size > limit * 1024 && quality > 10);
        if (info.size > limit * 1024) throw new Error(`${file}: acima de ${limit} KB`);
      }
    }
  }
}
