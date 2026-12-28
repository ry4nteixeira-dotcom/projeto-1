/**
 * Uma rua à noite em canvas 2D: três fileiras de prédios, janelas que acendem e apagam
 * cada uma na sua hora, o trem no elevado, carros, postes, chuva fina e o asfalto molhado.
 * As fileiras são desenhadas uma vez; cada quadro só as compõe e pinta o que se move.
 */
import { random } from '../../motion/random';

export interface CityPalette {
  readonly bg: string;
  readonly text: string;
  readonly accent: string;
  readonly violet: string;
}

export interface CityFrame {
  /** Segundos de animação. */
  readonly time: number;
  /** 0 a 1: quanto a cidade já acendeu. */
  readonly light: number;
  /** 0 a 1: chegada do quadro; separa as fileiras em paralaxe. */
  readonly arrival: number;
}

interface Window {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly color: string;
  /** Ponto da chegada em que acende. */
  readonly at: number;
  /** Televisão ligada: a luz treme. */
  readonly screen: boolean;
  on: boolean;
  level: number;
}

interface Row {
  readonly canvas: HTMLCanvasElement;
  readonly context: CanvasRenderingContext2D;
  readonly body: string;
  readonly windows: Window[];
  readonly beacons: readonly (readonly [number, number])[];
  /** Deslocamento máximo da paralaxe, em px. */
  readonly depth: number;
}

interface Vehicle {
  readonly offset: number;
  readonly speed: number;
  readonly length: number;
  readonly paint: string;
}

const WARM = ['#ffc46b', '#ffb04d', '#ff9a3c', '#ffd9a0'];
const COOL = ['#bcd4ff', '#d9e6ff', '#9d84ff'];
const ROAD = 0.16;

export interface CityScene {
  readonly draw: (frame: CityFrame) => void;
}

export function createCity(canvas: HTMLCanvasElement, width: number, height: number, scale: number, palette: CityPalette): CityScene | null {
  const main = canvas.getContext('2d');
  if (!main || width < 1 || height < 1) return null;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);

  const next = random(17);
  const pick = <T>(list: readonly T[]): T => list[Math.floor(next() * list.length)]!;
  const roadTop = height - Math.max(34, height * ROAD);
  const unit = Math.min(1.25, Math.max(0.6, width / 1280));

  const layer = (body: string, depth: number, tall: readonly [number, number], wide: readonly [number, number], pane: number, lit: number): Row => {
    const surface = document.createElement('canvas');
    const total = width + depth * 2;
    surface.width = Math.round(total * scale);
    surface.height = canvas.height;
    const context = surface.getContext('2d')!;
    context.scale(scale, scale);
    const windows: Window[] = [];
    const beacons: [number, number][] = [];

    for (let left = -next() * 30; left < total; ) {
      const w = (wide[0] + next() * (wide[1] - wide[0])) * unit;
      const h = roadTop * (tall[0] + next() ** 1.6 * (tall[1] - tall[0]));
      const top = roadTop - h;
      context.fillStyle = body;
      context.fillRect(left, top, w, h);
      // Aresta que pega a luz da rua.
      context.fillStyle = 'rgba(255, 180, 110, 0.07)';
      context.fillRect(left, top, 1, h);
      context.fillStyle = 'rgba(190, 170, 255, 0.10)';
      context.fillRect(left, top, w, 1);

      // Cobertura: caixa d'água, casa de máquinas ou antena.
      const roof = next();
      context.fillStyle = body;
      if (roof < 0.22) {
        const tank = Math.min(w * 0.35, pane * 5);
        context.fillRect(left + w * 0.2, top - tank * 0.9, tank, tank * 0.6);
        context.fillRect(left + w * 0.2 + 2, top - tank * 0.3, 2, tank * 0.3);
        context.fillRect(left + w * 0.2 + tank - 4, top - tank * 0.3, 2, tank * 0.3);
      } else if (roof < 0.55) {
        context.fillRect(left + w * 0.3, top - pane * 1.6, w * 0.4, pane * 1.6);
      } else if (roof < 0.72) {
        const mast = pane * (3 + next() * 5);
        context.fillRect(left + w * 0.5, top - mast, 1.5, mast);
        beacons.push([left + w * 0.5 + 0.75, top - mast]);
      }

      // Janelas: andares regulares, alguns escritórios com a faixa inteira.
      const gapX = pane * (1.7 + next() * 0.6);
      const gapY = pane * (2.2 + next() * 0.5);
      const office = next() < 0.18;
      const tone = next() < 0.3 ? COOL : WARM;
      for (let y = top + gapY * 0.7; y < roadTop - gapY * 0.6; y += gapY) {
        const floorLit = office && next() < 0.3;
        for (let x = left + gapX * 0.6; x < left + w - pane - 2; x += gapX) {
          const on = floorLit || next() < lit;
          const window: Window = {
            x,
            y,
            w: office ? gapX * 0.82 : pane,
            h: pane * 1.35,
            color: next() < 0.12 ? pick(COOL) : pick(tone),
            at: 0.12 + next() * 0.7,
            screen: next() < 0.015,
            on,
            level: 0,
          };
          windows.push(window);
          context.fillStyle = 'rgba(160, 170, 200, 0.07)';
          context.fillRect(window.x, window.y, window.w, window.h);
        }
      }
      left += w + (next() < 0.25 ? next() * 18 * unit : 1);
    }
    return { canvas: surface, context, body, windows, beacons, depth };
  };

  const rows = [
    layer('#211a33', 18, [0.3, 0.78], [28, 62], 2.4, 0.2),
    layer('#161426', 46, [0.2, 0.66], [52, 110], 3.6, 0.26),
    layer('#0d0c16', 96, [0.1, 0.46], [80, 170], 5.5, 0.22),
  ] as const;

  const paintWindow = (row: Row, window: Window, level: number) => {
    const { context } = row;
    context.fillStyle = row.body;
    context.fillRect(window.x, window.y, window.w, window.h);
    context.fillStyle = 'rgba(160, 170, 200, 0.07)';
    context.fillRect(window.x, window.y, window.w, window.h);
    if (level <= 0) return;
    context.globalAlpha = level * (row === rows[0] ? 0.55 : 0.92);
    context.fillStyle = window.color;
    context.fillRect(window.x, window.y, window.w, window.h);
    // Persiana: a parte de cima um pouco mais escura.
    context.fillStyle = 'rgba(0, 0, 0, 0.35)';
    context.fillRect(window.x, window.y, window.w, window.h * ((window.x * 7 + window.y) % 3) * 0.16);
    context.globalAlpha = 1;
  };

  // A mesma velocidade na faixa: um carro nunca atravessa o outro.
  const car = (index: number, speed: number): Vehicle => ({
    offset: (index + next() * 0.45) / 3,
    speed,
    length: (58 + next() * 24) * unit,
    paint: pick(['#1d1b2b', '#272235', '#141320']),
  });
  const away = Array.from({ length: 3 }, (_, index) => car(index, 0.082));
  const toward = Array.from({ length: 3 }, (_, index) => car(index, 0.11));
  const rain = Array.from({ length: Math.round(width / 14) }, () => ({ x: next(), y: next(), speed: 0.7 + next() * 0.7, length: 8 + next() * 14 }));
  const lamps = Array.from({ length: Math.ceil(width / (290 * unit)) + 1 }, (_, index) => (index * 290 + 90) * unit);

  const glow = (x: number, y: number, radius: number, color: string, alpha: number) => {
    const fill = main.createRadialGradient(x, y, 0, x, y, radius);
    fill.addColorStop(0, color);
    fill.addColorStop(1, 'transparent');
    main.globalAlpha = alpha;
    main.fillStyle = fill;
    main.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    main.globalAlpha = 1;
  };

  const train = (time: number, light: number) => {
    const deck = roadTop - Math.max(28, roadTop * 0.17);
    main.fillStyle = '#100f1b';
    main.fillRect(0, deck, width, 7 * unit);
    main.fillStyle = 'rgba(255, 180, 110, 0.16)';
    main.fillRect(0, deck, width, 1);
    main.fillStyle = '#100f1b';
    for (let x = 40; x < width; x += 210 * unit) main.fillRect(x, deck, 9 * unit, roadTop - deck);

    const carWidth = 112 * unit;
    const total = carWidth * 5;
    // Uma passagem a cada 11 s; o resto do tempo o elevado fica vazio.
    const x = ((((time + 2.5) / 11) % 1) * (width + total) * 1.7) - total;
    const top = deck - 25 * unit;
    for (let i = 0; i < 5; i += 1) {
      const left = x + i * carWidth;
      if (left > width || left + carWidth < 0) continue;
      main.fillStyle = '#2a2740';
      main.beginPath();
      main.roundRect(left, top, carWidth - 4, 25 * unit, i === 4 ? [3, 12, 3, 3] : 3);
      main.fill();
      main.globalAlpha = 0.35 + light * 0.6;
      main.fillStyle = '#ffe2b0';
      for (let w = 0; w < 6; w += 1) main.fillRect(left + (8 + w * 16.5) * unit, top + 6 * unit, 11 * unit, 9 * unit);
      main.fillStyle = palette.accent;
      main.fillRect(left, top + 19 * unit, carWidth - 4, 2);
      main.globalAlpha = 1;
    }
  };

  const vehicle = (v: Vehicle, time: number, direction: 1 | -1, lane: number) => {
    const span = width + 320;
    const travel = ((v.offset + time * v.speed) % 1) * span - 160;
    const x = direction === 1 ? travel : width - travel;
    const size = v.length / 70;
    main.save();
    main.translate(x, lane);
    main.scale(direction * size, size);
    // Reflexo das luzes no asfalto.
    const smear = main.createLinearGradient(0, 0, 0, 24);
    smear.addColorStop(0, 'rgba(255, 214, 150, 0.35)');
    smear.addColorStop(1, 'transparent');
    main.fillStyle = smear;
    main.fillRect(32, 0, 5, 24);
    const tail = main.createLinearGradient(0, 0, 0, 18);
    tail.addColorStop(0, 'rgba(255, 90, 31, 0.45)');
    tail.addColorStop(1, 'transparent');
    main.fillStyle = tail;
    main.fillRect(-37, 0, 4, 18);
    // Facho do farol.
    const beam = main.createLinearGradient(34, 0, 150, 0);
    beam.addColorStop(0, 'rgba(255, 232, 190, 0.34)');
    beam.addColorStop(1, 'transparent');
    main.fillStyle = beam;
    main.beginPath();
    main.moveTo(34, -10);
    main.lineTo(150, -20);
    main.lineTo(150, 6);
    main.lineTo(34, -5);
    main.fill();
    // Carroceria, vidros e rodas.
    main.fillStyle = v.paint;
    main.beginPath();
    main.moveTo(-35, -4);
    main.lineTo(-35, -13);
    main.quadraticCurveTo(-32, -16, -22, -16);
    main.quadraticCurveTo(-14, -27, -2, -27);
    main.lineTo(8, -26);
    main.quadraticCurveTo(16, -22, 20, -16);
    main.quadraticCurveTo(34, -14, 35, -9);
    main.lineTo(35, -4);
    main.fill();
    main.strokeStyle = 'rgba(255, 196, 120, 0.45)';
    main.lineWidth = 1;
    main.stroke();
    main.fillStyle = 'rgba(150, 170, 220, 0.3)';
    main.beginPath();
    main.moveTo(-18, -17);
    main.quadraticCurveTo(-12, -25, -2, -25);
    main.lineTo(-2, -17);
    main.moveTo(1, -25);
    main.quadraticCurveTo(12, -23, 16, -17);
    main.lineTo(1, -17);
    main.fill();
    for (const wheel of [-21, 21]) {
      main.fillStyle = '#05050a';
      main.beginPath();
      main.arc(wheel, -4, 6, 0, Math.PI * 2);
      main.fill();
      main.fillStyle = '#4a4660';
      main.beginPath();
      main.arc(wheel, -4, 2, 0, Math.PI * 2);
      main.fill();
    }
    main.fillStyle = '#fff4da';
    main.fillRect(32, -11, 4, 3.5);
    main.fillStyle = palette.accent;
    main.fillRect(-36, -12, 3, 4);
    main.restore();
    glow(x + direction * 34 * size, lane - 9 * size, 14 * size, '#ffe6b8', 0.7);
    glow(x - direction * 35 * size, lane - 10 * size, 11 * size, palette.accent, 0.75);
  };

  let last = 0;
  let toggle = 0;
  const flicker = random(31);

  const draw = ({ time, light, arrival }: CityFrame) => {
    const step = Math.min(0.1, Math.max(0, time - last));
    last = time;
    toggle += step;
    // De vez em quando alguém acende ou apaga uma luz.
    while (toggle > 0.16) {
      toggle -= 0.16;
      const row = rows[1 + Math.floor(flicker() * 2)]!;
      const window = row.windows[Math.floor(flicker() * row.windows.length)];
      if (window) window.on = !window.on && flicker() < 0.55;
    }
    for (const row of rows) {
      for (const window of row.windows) {
        const goal = window.on && light >= window.at ? 1 : 0;
        const tremor = window.screen && goal ? 0.55 + 0.45 * Math.abs(Math.sin(time * 7.3 + window.x) * Math.sin(time * 3.1 + window.y)) : goal;
        if (window.level === tremor) continue;
        // Parado (pausa, movimento reduzido), vai direto ao estado.
        const move = step ? step * 3.5 : 1;
        window.level = window.screen && goal ? tremor : window.level + Math.sign(goal - window.level) * Math.min(move, Math.abs(goal - window.level));
        paintWindow(row, window, window.level);
      }
    }

    main.setTransform(scale, 0, 0, scale, 0, 0);
    main.clearRect(0, 0, width, height);
    // Clarão da cidade no céu.
    const sky = main.createLinearGradient(0, 0, 0, roadTop);
    sky.addColorStop(0, 'transparent');
    sky.addColorStop(0.62, 'rgba(107, 59, 255, 0.14)');
    sky.addColorStop(1, 'rgba(255, 90, 31, 0.34)');
    main.globalAlpha = 0.35 + light * 0.65;
    main.fillStyle = sky;
    main.fillRect(0, 0, width, roadTop);
    main.globalAlpha = 1;

    rows.forEach((row, index) => {
      const x = -row.depth + (1 - arrival) * row.depth;
      main.drawImage(row.canvas, x, 0, width + row.depth * 2, height);
      for (const [bx, by] of row.beacons) {
        const on = (time * 0.7 + bx * 0.013) % 1 < 0.45;
        main.fillStyle = on ? '#ff3b2f' : '#4a1c22';
        main.fillRect(x + bx - 1.5, by - 1.5, 3, 3);
        if (on) glow(x + bx, by, 9, '#ff3b2f', 0.6);
      }
      // Névoa entre uma fileira e outra.
      if (index < 2) {
        const haze = main.createLinearGradient(0, roadTop * 0.55, 0, roadTop);
        haze.addColorStop(0, 'transparent');
        haze.addColorStop(1, 'rgba(120, 70, 120, 0.2)');
        main.fillStyle = haze;
        main.fillRect(0, roadTop * 0.55, width, roadTop * 0.45);
      }
    });
    // O elevado passa na frente dos prédios, atrás dos postes.
    train(time, light);

    // Asfalto molhado: os prédios refletidos em faixas que ondulam.
    const road = height - roadTop;
    main.fillStyle = '#08080e';
    main.fillRect(0, roadTop, width, road);
    main.save();
    main.beginPath();
    main.rect(0, roadTop, width, road);
    main.clip();
    const slice = 3;
    for (let y = 0; y < road; y += slice) {
      const source = Math.max(0, roadTop - (y + slice) * 2.2);
      const sway = Math.sin(time * 2.2 + y * 0.55) * (1 + y * 0.09);
      main.globalAlpha = 0.34 * (1 - y / road);
      for (const row of [rows[1], rows[2]]) {
        const x = -row.depth + (1 - arrival) * row.depth + sway;
        main.drawImage(row.canvas, 0, source * scale, row.canvas.width, slice * 2.2 * scale, x, roadTop + y, width + row.depth * 2, slice);
      }
    }
    main.restore();
    main.fillStyle = 'rgba(242, 239, 230, 0.22)';
    for (let x = -((arrival * 60) % 90); x < width; x += 90 * unit) main.fillRect(x, roadTop + road * 0.55, 34 * unit, 1.5);

    for (const x of lamps) {
      const head = roadTop - 62 * unit;
      main.fillStyle = '#2b2839';
      main.fillRect(x, head, 2.5, roadTop - head);
      main.fillRect(x, head, 15 * unit, 2);
      const cone = main.createLinearGradient(0, head, 0, roadTop + 6);
      cone.addColorStop(0, 'rgba(255, 190, 100, 0.3)');
      cone.addColorStop(1, 'rgba(255, 190, 100, 0.02)');
      main.fillStyle = cone;
      main.beginPath();
      main.moveTo(x + 11 * unit, head + 2);
      main.lineTo(x + 15 * unit, head + 2);
      main.lineTo(x + 46 * unit, roadTop + 6);
      main.lineTo(x - 20 * unit, roadTop + 6);
      main.fill();
      glow(x + 13 * unit, head + 2, 22 * unit, '#ffc46b', 0.85);
      const pool = main.createLinearGradient(0, roadTop, 0, height);
      pool.addColorStop(0, 'rgba(255, 190, 100, 0.34)');
      pool.addColorStop(1, 'transparent');
      main.fillStyle = pool;
      main.fillRect(x + 9 * unit + Math.sin(time * 2.6 + x) * 1.5, roadTop, 8 * unit, road);
    }

    for (const v of away) vehicle(v, time, -1, roadTop + road * 0.4);
    for (const v of toward) vehicle(v, time + 3, 1, roadTop + road * 0.86);

    main.strokeStyle = 'rgba(200, 210, 255, 0.16)';
    main.lineWidth = 1;
    main.beginPath();
    for (const drop of rain) {
      const y = ((drop.y + time * drop.speed) % 1) * (height + 30) - 30;
      const x = ((drop.x * width - y * 0.12) % width + width) % width;
      main.moveTo(x, y);
      main.lineTo(x - drop.length * 0.12, y + drop.length);
    }
    main.stroke();
  };

  return { draw };
}
