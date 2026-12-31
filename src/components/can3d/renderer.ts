/**
 * Um só contexto WebGL para todas as latas da página: cada lata desenha aqui e copia o
 * quadro para o seu próprio canvas 2D. Carregado sob demanda (Can3D.tsx).
 */
import { canMesh, dropMap, STRIDE } from './geometry';

export interface CanDraw {
  readonly label: string;
  readonly accent: string;
  /** Giro da lata e da fita, em radianos, a partir do enquadramento do render. */
  readonly angle: number;
  readonly ribbon: number;
  /** Inclinação da lata no plano da tela, em radianos. */
  readonly lean?: number;
  /** Posição do pulso de energia na fita (0 a 1); fora disso, apagado. */
  readonly pulse?: number;
  /** Câmera: 0 olha de cima, 1 é o enquadramento do render. */
  readonly lift?: number;
}

export interface CanRenderer {
  readonly has: (label: string) => boolean;
  readonly load: (label: string) => Promise<void>;
  readonly draw: (target: CanvasRenderingContext2D, scene: CanDraw) => boolean;
}

const vertexSource = `#version 300 es
layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;
layout(location = 2) in vec2 uv;
layout(location = 3) in float material;
uniform mat4 camera;
uniform float angle;
uniform float lean;
out vec3 vWorld;
out vec3 vNormal;
out vec3 vTangent;
out vec2 vUv;
flat out int vMaterial;
void main() {
  float c = cos(angle), s = sin(angle);
  mat3 turn = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
  float cl = cos(lean), sl = sin(lean);
  mat3 spin = mat3(cl, sl, 0.0, -sl, cl, 0.0, 0.0, 0.0, 1.0) * turn;
  vWorld = spin * position;
  vNormal = spin * normal;
  vTangent = spin * normalize(vec3(position.z, 0.0, -position.x) + vec3(1e-5, 0.0, 0.0));
  vUv = uv;
  vMaterial = int(material + 0.5);
  gl_Position = camera * vec4(vWorld, 1.0);
}`;

/* Luzes e câmera de render.py, em softboxes: elas ficam paradas e a lata gira dentro delas. */
const fragmentSource = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vNormal;
in vec3 vTangent;
in vec2 vUv;
flat in int vMaterial;
uniform sampler2D label;
uniform sampler2D drops;
uniform vec3 accent;
uniform vec3 eye;
uniform float pulse;
out vec4 color;

const float PI = 3.14159265;
const vec3 VIOLET = vec3(0.20, 0.08, 1.0);

float softbox(vec3 d, vec2 center, vec2 halfSize, float soft) {
  float az = atan(d.x, d.z);
  float el = asin(clamp(d.y, -1.0, 1.0));
  float away = abs(mod(az - center.x + PI, 2.0 * PI) - PI);
  return (1.0 - smoothstep(halfSize.x - soft, halfSize.x + soft, away))
       * (1.0 - smoothstep(halfSize.y - soft, halfSize.y + soft, abs(el - center.y)));
}

vec3 studio(vec3 d, float rough) {
  vec3 c = mix(vec3(0.008, 0.008, 0.012), vec3(0.07, 0.072, 0.09), smoothstep(-0.7, 0.9, d.y));
  c += vec3(1.0, 0.96, 0.92) * softbox(d, vec2(-0.72, 0.30), vec2(0.20, 0.85), 0.06 + rough) * 1.5 * (1.0 - rough);
  c += vec3(1.0, 0.96, 0.92) * softbox(d, vec2(-0.72, 0.30), vec2(0.55, 1.1), 0.5) * 0.10;
  c += vec3(0.85, 0.88, 1.0) * softbox(d, vec2(0.50, -0.10), vec2(0.45, 0.7), 0.35 + rough) * 0.09;
  c += accent * softbox(d, vec2(2.15, 0.10), vec2(0.55, 1.1), 0.08 + rough) * 3.2;
  c += VIOLET * softbox(d, vec2(-2.20, -0.08), vec2(0.55, 1.1), 0.08 + rough) * 3.0;
  c += vec3(1.0) * smoothstep(0.72, 0.98, d.y) * 0.8;
  return c;
}

float lambert(vec3 n, vec3 toLight) { return max(dot(n, normalize(toLight)), 0.0); }

vec3 irradiance(vec3 n) {
  return vec3(1.0, 0.96, 0.92) * lambert(n, vec3(-6.0, 3.0, 7.0)) * 0.95
       + vec3(0.85, 0.88, 1.0) * lambert(n, vec3(4.0, -1.0, 8.0)) * 0.22
       + accent * lambert(n, vec3(5.5, 1.0, -2.5)) * 1.3
       + VIOLET * lambert(n, vec3(-5.5, -0.5, -3.0)) * 1.3
       + vec3(1.0) * lambert(n, vec3(0.0, 7.0, 1.0)) * 0.25
       + vec3(0.05);
}

vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }

void main() {
  vec3 n = normalize(vNormal);
  vec3 view = normalize(eye - vWorld);
  if (dot(n, view) < 0.0 && vMaterial > 1) n = -n;
  vec3 result;

  if (vMaterial == 0) {
    vec3 r = reflect(-view, n);
    float fresnel = pow(1.0 - max(dot(n, view), 0.0), 5.0);
    vec3 f = mix(vec3(0.55, 0.57, 0.60), vec3(1.0), fresnel);
    result = studio(r, 0.12) * f + irradiance(n) * 0.035;
  } else if (vMaterial == 1) {
    vec4 drop = texture(drops, vUv);
    float wet = drop.b;
    vec2 slope = drop.rg * 2.0 - 1.0;
    vec3 t = normalize(vTangent);
    vec3 up = vec3(0.0, 1.0, 0.0);
    vec3 wetNormal = normalize(n + (t * slope.x + up * slope.y) * 1.25 * wet);
    // A gota funciona como lente: o rótulo aparece deslocado dentro dela.
    vec3 albedo = toLinear(texture(label, vUv - slope * vec2(0.006, 0.009) * wet).rgb);
    float shadow = drop.a * (1.0 - wet);
    float rough = mix(0.30, 0.02, wet);
    float ndv = max(dot(wetNormal, view), 0.0);
    vec3 f0 = mix(vec3(0.04), albedo, 0.35);
    vec3 f = f0 + (max(vec3(1.0 - rough), f0) - f0) * pow(1.0 - ndv, 5.0);
    result = albedo * irradiance(wetNormal) * 0.78 + studio(reflect(-view, wetNormal), rough) * f * mix(1.0, 3.0, wet);
    // Recorte de luz na borda, o que dá o volume no render.
    float edge = pow(1.0 - max(dot(n, view), 0.0), 2.2);
    result += edge * (accent * smoothstep(0.1, 0.9, n.x) * 0.55 + VIOLET * smoothstep(0.1, 0.9, -n.x) * 0.6);
    // Brilho pontual e contorno de cada gota.
    result += wet * pow(max(dot(wetNormal, normalize(vec3(-6.0, 5.0, 7.0) / 10.5 + view)), 0.0), 90.0) * 1.2;
    result += wet * pow(max(-slope.y, 0.0), 2.0) * (albedo * 0.8 + 0.03);
    result *= 1.0 - shadow * 0.45;
  } else {
    vec3 base = vMaterial == 3 ? vec3(0.89, 0.86, 0.79) : accent;
    float facing = max(dot(n, view), 0.0);
    result = base * (0.62 + 0.55 * lambert(n, vec3(-4.0, 5.0, 6.0)) + 0.25 * pow(1.0 - facing, 2.0));
    result += pow(max(dot(reflect(-view, n), normalize(vec3(-6.0, 4.0, 7.0))), 0.0), 40.0) * 0.9;
    // A linha de energia: um clarão que sobe pela fita.
    float band = exp(-pow((vUv.x - pulse) / 0.06, 2.0));
    result += band * mix(base, vec3(1.0), 0.55) * 0.9;
  }

  // Ombro suave: os brilhos do alumínio não estouram em branco chapado.
  vec3 over = max(result - 0.8, 0.0);
  result = min(result, 0.8) + 0.2 * (1.0 - exp(-over / 0.2));
  // Um pouco de ruído desfaz as faixas nos escuros.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  color = vec4(pow(max(result, 0.0), vec3(1.0 / 2.2)) + grain / 255.0, 1.0);
}`;

type Point = readonly [number, number, number];

const EYE: Point = [0, 4.3, 17.5];
/** De onde a apresentação da lata começa (render.py, `--frames`). */
const EYE_TOP: Point = [0, 9.5, 15.5];
const TARGET_Y = 0.02;
/** Lente de 105 mm com sensor vertical de 36 mm, como no Blender. */
const HALF_FOV = 18 / 105;
/** Giro da lata no render principal: -12°. */
const BASE_TURN = (-12 * Math.PI) / 180;

/** Perspectiva × olhar. Em caixas mais estreitas que 1:2, afasta para a lata caber. */
function cameraMatrix(aspect: number, eye: Point): Float32Array {
  const half = HALF_FOV * Math.max(1, 0.5 / aspect);
  const [near, far] = [1, 60];
  const fy = 1 / half;
  const fx = fy / aspect;
  const length = Math.hypot(eye[1] - TARGET_Y, eye[2]);
  const up = eye[2] / length;
  const back = (eye[1] - TARGET_Y) / length;
  // Linhas da visão: direita (x), cima, atrás.
  const rows = [
    [1, 0, 0, 0],
    [0, up, -back, -up * eye[1] + back * eye[2]],
    [0, back, up, -back * eye[1] - up * eye[2]],
  ] as const;
  const a = (far + near) / (near - far);
  const b = (2 * far * near) / (near - far);
  const clip = [
    rows[0].map((value) => value * fx),
    rows[1].map((value) => value * fy),
    rows[2].map((value, column) => value * a + (column === 3 ? b : 0)),
    rows[2].map((value) => -value),
  ];
  return new Float32Array([0, 1, 2, 3].flatMap((column) => clip.map((row) => row[column]!)));
}

const linear = (hex: string): [number, number, number] => {
  const channel = (at: number) => (parseInt(hex.slice(at, at + 2), 16) / 255) ** 2.2;
  return [channel(1), channel(3), channel(5)];
};

export function createRenderer(onLost: () => void): CanRenderer | null {
  const surface = document.createElement('canvas');
  const gl = surface.getContext('webgl2', { antialias: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  let lost = false;
  surface.addEventListener('webglcontextlost', () => {
    lost = true;
    onLost();
  });

  const mesh = canMesh();
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  [[3, 0], [3, 3], [2, 6], [1, 8]].forEach(([size, offset], index) => {
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size!, gl.FLOAT, false, STRIDE * 4, offset! * 4);
  });

  const texture = (unit: number, upload: () => void): WebGLTexture => {
    const created = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, created);
    upload();
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const anisotropy = gl.getExtension('EXT_texture_filter_anisotropic');
    if (anisotropy) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    return created;
  };

  const drops = dropMap();
  texture(1, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, drops.width, drops.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, drops.data));

  const labels = new Map<string, WebGLTexture>();
  const pending = new Map<string, Promise<void>>();
  const load = (url: string): Promise<void> => {
    let promise = pending.get(url);
    if (!promise) {
      const image = new Image();
      image.src = url;
      promise = image.decode().then(() => {
        labels.set(
          url,
          texture(0, () => {
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          }),
        );
      });
      // Falhou: a próxima lata tenta de novo.
      promise.catch(() => pending.delete(url));
      pending.set(url, promise);
    }
    return promise;
  };

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    camera: uniform('camera'),
    angle: uniform('angle'),
    accent: uniform('accent'),
    eye: uniform('eye'),
    lean: uniform('lean'),
    pulse: uniform('pulse'),
  };
  gl.uniform1i(uniform('label'), 0);
  gl.uniform1i(uniform('drops'), 1);
  gl.enable(gl.DEPTH_TEST);

  const draw = (target: CanvasRenderingContext2D, scene: CanDraw): boolean => {
    const map = labels.get(scene.label);
    const { width, height } = target.canvas;
    if (lost || !map || !width || !height) return false;
    // A superfície só cresce: redimensionar a cada lata custaria um quadro.
    if (surface.width < width) surface.width = width;
    if (surface.height < height) surface.height = height;
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, map);
    const lift = scene.lift ?? 1;
    const [x, y, z] = EYE.map((value, i) => EYE_TOP[i]! + (value - EYE_TOP[i]!) * lift) as [number, number, number];
    gl.uniform3f(at.eye, x, y, z);
    gl.uniformMatrix4fv(at.camera, false, cameraMatrix(width / height, [x, y, z]));
    gl.uniform1f(at.lean, scene.lean ?? 0);
    gl.uniform1f(at.pulse, scene.pulse ?? -1);
    gl.uniform3f(at.accent, ...linear(scene.accent));
    gl.uniform1f(at.angle, BASE_TURN + scene.angle);
    gl.drawElements(gl.TRIANGLES, mesh.canCount, gl.UNSIGNED_INT, 0);
    gl.uniform1f(at.angle, scene.ribbon);
    gl.drawElements(gl.TRIANGLES, mesh.indices.length - mesh.canCount, gl.UNSIGNED_INT, mesh.canCount * 4);
    target.clearRect(0, 0, width, height);
    target.drawImage(surface, 0, surface.height - height, width, height, 0, 0, width, height);
    return true;
  };

  return { has: (url) => labels.has(url), load, draw };
}
