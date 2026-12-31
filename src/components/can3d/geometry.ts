import { random } from '../../motion/random';

/**
 * A mesma lata de assets-src/3d/render.py, montada no navegador: perfil de revolução, anel,
 * rebite, a fita que se rompe e os respingos. No Blender o eixo é Z; aqui é Y, com a
 * câmera em +Z.
 */

export const MATERIAL = { metal: 0, label: 1, ribbon: 2, wire: 3 } as const;
/** posição (3), normal (3), uv (2), material (1) */
export const STRIDE = 9;

export const LABEL_BOTTOM = -2.1;
export const LABEL_TOP = 2.09;

const PROFILE: readonly (readonly [number, number])[] = [
  [0, -2.22], [0.55, -2.25], [0.72, -2.38], [0.8, -2.4], [0.9, -2.33],
  [1, -2.16], [1, LABEL_BOTTOM], [1, LABEL_TOP], [1, 2.14],
  [0.97, 2.22], [0.86, 2.38], [0.855, 2.44], [0.875, 2.47], [0.865, 2.5],
  [0.83, 2.5], [0.8, 2.42], [0.74, 2.4], [0.62, 2.385], [0.57, 2.41], [0, 2.42],
];
const SEGMENTS = 144;
const TAU = Math.PI * 2;

type Vec = [number, number, number];

const add = (a: Vec, b: Vec, scale = 1): Vec => [a[0] + b[0] * scale, a[1] + b[1] * scale, a[2] + b[2] * scale];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => {
  const length = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / length, a[1] / length, a[2] / length];
};

class Builder {
  readonly vertices: number[] = [];
  readonly indices: number[] = [];

  vertex(position: Vec, normal: Vec, material: number, u = 0, v = 0): number {
    this.vertices.push(...position, ...normal, u, v, material);
    return this.vertices.length / STRIDE - 1;
  }

  /** Superfície em grade: `columns` por `rows` quadrados. */
  grid(columns: number, rows: number, at: (column: number, row: number) => number): void {
    const points = Array.from({ length: rows + 1 }, (_, row) =>
      Array.from({ length: columns + 1 }, (_, column) => at(column, row)),
    );
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const a = points[row]![column]!;
        const b = points[row]![column + 1]!;
        const c = points[row + 1]![column + 1]!;
        const d = points[row + 1]![column]!;
        this.indices.push(a, b, c, a, c, d);
      }
    }
  }
}

/** Normal (no plano raio × altura) do trecho `index` do perfil. */
const segmentNormal = (index: number): [number, number] => {
  const [r0, y0] = PROFILE[index]!;
  const [r1, y1] = PROFILE[index + 1]!;
  const length = Math.hypot(r1 - r0, y1 - y0);
  return [(y1 - y0) / length, -(r1 - r0) / length];
};

/** Suaviza com o trecho vizinho, menos nas quinas. */
function smoothed(segment: number, neighbour: number): [number, number] {
  const own = segmentNormal(segment);
  if (neighbour < 0 || neighbour > PROFILE.length - 2) return own;
  const other = segmentNormal(neighbour);
  if (own[0] * other[0] + own[1] * other[1] < 0.6) return own;
  const x = own[0] + other[0];
  const y = own[1] + other[1];
  const length = Math.hypot(x, y);
  return [x / length, y / length];
}

function body(builder: Builder): void {
  for (let row = 0; row < PROFILE.length - 1; row += 1) {
    const printed = PROFILE[row]![1] >= LABEL_BOTTOM && PROFILE[row + 1]![1] <= LABEL_TOP && PROFILE[row]![0] === 1;
    const normals = [smoothed(row, row - 1), smoothed(row, row + 1)];
    builder.grid(SEGMENTS, 1, (column, edge) => {
      const [radius, height] = PROFILE[row + edge]!;
      const [nr, ny] = normals[edge]!;
      const u = column / SEGMENTS;
      const angle = (u - 0.5) * TAU;
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);
      return builder.vertex(
        [radius * sin, height, radius * cos],
        [nr * sin, ny, nr * cos],
        printed ? MATERIAL.label : MATERIAL.metal,
        u,
        (height - LABEL_BOTTOM) / (LABEL_TOP - LABEL_BOTTOM),
      );
    });
  }
}

function sphere(builder: Builder, center: Vec, scale: Vec, material: number, columns = 10, rows = 7, u = 0): void {
  builder.grid(columns, rows, (column, row) => {
    const phi = (row / rows) * Math.PI - Math.PI / 2;
    const theta = (column / columns) * TAU;
    const n: Vec = [Math.cos(phi) * Math.sin(theta), Math.sin(phi), Math.cos(phi) * Math.cos(theta)];
    return builder.vertex(
      [center[0] + n[0] * scale[0], center[1] + n[1] * scale[1], center[2] + n[2] * scale[2]],
      unit([n[0] / scale[0], n[1] / scale[1], n[2] / scale[2]]),
      material,
      u,
    );
  });
}

/** Anel de abertura (um toro achatado) e rebite. */
function lid(builder: Builder): void {
  const [major, minor] = [0.19, 0.045];
  builder.grid(48, 10, (column, row) => {
    const a = (column / 48) * TAU;
    const b = (row / 10) * TAU;
    const radius = major + minor * Math.cos(b);
    return builder.vertex(
      [radius * Math.cos(a), 2.46 + minor * Math.sin(b) * 0.6, 0.16 - radius * Math.sin(a) * 1.35],
      unit([Math.cos(b) * Math.cos(a), Math.sin(b) / 0.6, -(Math.cos(b) * Math.sin(a)) / 1.35]),
      MATERIAL.metal,
    );
  });
  sphere(builder, [0, 2.43, -0.12], [0.12, 0.035, 0.19], MATERIAL.metal, 24, 8);
  // O vinco do bocal, à frente do anel.
  builder.grid(40, 6, (column, row) => {
    const a = (column / 40) * TAU;
    const b = (row / 6) * TAU;
    const radius = 1 + 0.09 * Math.cos(b);
    return builder.vertex(
      [0.17 * radius * Math.cos(a), 2.418 + 0.012 * Math.sin(b), 0.36 - 0.13 * radius * Math.sin(a)],
      unit([Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a)]),
      MATERIAL.metal,
    );
  });
}

/** Trecho da fita em hélice, afinando nas pontas (ribbon() em render.py). */
function ribbon(builder: Builder, material: number, thickness: number, phase: number, start: number, end: number, lift: number): void {
  const points = 120;
  const sides = 10;
  const at = (t: number): Vec => {
    const angle = phase + t * TAU * 1.75;
    const radius = 1.24 + 0.07 * Math.sin(t * Math.PI * 3) + 0.025 * Math.sin(t * 61 + phase);
    return [radius * Math.sin(angle), -1.85 + 2.7 * t + lift + 0.05 * Math.sin(t * 37), radius * Math.cos(angle)];
  };
  builder.grid(sides, points, (column, row) => {
    const local = row / points;
    const t = start + (end - start) * local;
    const center = at(t);
    const tangent = unit(add(at(t + 0.001), at(t - 0.001), -1));
    const outward = unit([center[0], 0, center[2]]);
    const along = outward[0] * tangent[0] + outward[2] * tangent[2];
    const side = unit(add(outward, tangent, -along));
    const up = cross(tangent, side);
    const swell = 1 + 0.55 * Math.sin(t * 29 + phase) * Math.sin(t * 13);
    const radius = thickness * Math.max(0.02, Math.sin(local * Math.PI) ** 0.55 * swell);
    const turn = (column / sides) * TAU;
    const normal = add([side[0] * Math.cos(turn), side[1] * Math.cos(turn), side[2] * Math.cos(turn)], up, Math.sin(turn));
    return builder.vertex(add(center, normal, radius), normal, material, t);
  });
}

function splashes(builder: Builder): void {
  const next = random(9);
  for (let i = 0; i < 70; i += 1) {
    const t = next();
    const angle = 0.4 + t * TAU * 1.75 + (next() - 0.5) * 0.5;
    const radius = 1.12 + next() * 0.26;
    const height = -1.85 + 2.7 * t - 0.4 + next() * 0.85;
    const size = 0.008 + 0.05 * next() ** 3;
    sphere(builder, [radius * Math.sin(angle), height, radius * Math.cos(angle)], [size, size * (1 + next() * 0.9), size], MATERIAL.ribbon, 10, 7, t);
  }
}

export interface CanMesh {
  readonly vertices: Float32Array;
  readonly indices: Uint32Array;
  /** Índices da lata; o resto é a fita, que gira no próprio ritmo. */
  readonly canCount: number;
}

export function canMesh(): CanMesh {
  const builder = new Builder();
  body(builder);
  lid(builder);
  const canCount = builder.indices.length;
  ribbon(builder, MATERIAL.ribbon, 0.078, 0.4, 0, 0.6, 0);
  ribbon(builder, MATERIAL.ribbon, 0.078, 0.4, 0.665, 1, 0.16);
  ribbon(builder, MATERIAL.wire, 0.012, 0.4 + Math.PI, 0.12, 0.92, 0.45);
  splashes(builder);
  return { vertices: new Float32Array(builder.vertices), indices: new Uint32Array(builder.indices), canCount };
}

export interface DropMap {
  readonly width: number;
  readonly height: number;
  /** RG: inclinação da gota; B: onde há gota; A: a sombra que ela deixa. */
  readonly data: Uint8Array;
}

/** Condensação sobre o rótulo, como textura (no render são 420 gotas modeladas). */
export function dropMap(): DropMap {
  const width = 1024;
  const height = 688;
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < data.length; i += 4) data.set([128, 128, 0, 0], i);
  const pixels = width / TAU;
  const next = random(5);
  const stamp = (cx: number, cy: number, rx: number, ry: number) => {
    for (let dy = -Math.ceil(ry * 2); dy <= Math.ceil(ry * 1.3); dy += 1) {
      const y = Math.round(cy) + dy;
      if (y < 0 || y >= height) continue;
      for (let dx = -Math.ceil(rx * 1.6); dx <= Math.ceil(rx * 1.6); dx += 1) {
        const at = (y * width + ((((Math.round(cx) + dx) % width) + width) % width)) * 4;
        const x = dx / rx;
        const z = dy / ry;
        const distance = x * x + z * z;
        // A linha 0 é o pé do rótulo: a sombra cai para baixo (dy negativo).
        const shade = x * x + (z + 0.45) * (z + 0.45);
        if (shade < 1.3) data[at + 3] = Math.max(data[at + 3]!, Math.round(255 * Math.min(1, (1.3 - shade) * 1.6)));
        if (distance >= 1) continue;
        data[at] = Math.round(128 + x * 127);
        data[at + 1] = Math.round(128 + z * 127);
        data[at + 2] = Math.round(255 * Math.min(1, (1 - distance) * 4));
      }
    }
  };
  for (let i = 0; i < 520; i += 1) {
    const size = Math.max(1.3, (0.008 + 0.045 * next() ** 3) * pixels);
    stamp(next() * width, next() * height, size, size * (1 + next() * 0.7));
  }
  return { width, height, data };
}
