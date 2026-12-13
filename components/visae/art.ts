// Arte procedural de VISAÉ: cejas pelo a pelo en SVG.
//
// Todo es determinista (PRNG con semilla) y se redondea a 1 decimal, así que
// el servidor genera siempre los mismos trazos. Son ilustraciones propias: no
// representan a ninguna clienta ni un resultado.

type Point = readonly [number, number];
export type Spine = readonly [Point, Point, Point, Point];

function prng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v: number) => String(Math.round(v * 10) / 10);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Punto y tangente de una Bézier cúbica. */
function bezier(p: Spine, t: number) {
  const m = 1 - t;
  const at = (i: 0 | 1) =>
    m * m * m * p[0][i] + 3 * m * m * t * p[1][i] + 3 * m * t * t * p[2][i] + t * t * t * p[3][i];
  const d = (i: 0 | 1) =>
    3 * m * m * (p[1][i] - p[0][i]) + 6 * m * t * (p[2][i] - p[1][i]) + 3 * t * t * (p[3][i] - p[2][i]);
  return { x: at(0), y: at(1), angle: Math.atan2(d(1), d(0)) };
}

/** Pelo afilado: contorno cerrado, grueso en la raíz y en punta al final. */
function hair(x: number, y: number, angle: number, length: number, bend: number, width: number) {
  const mx = Math.cos(angle) * length * 0.55;
  const my = Math.sin(angle) * length * 0.55;
  const ex = mx + Math.cos(angle + bend) * length * 0.5;
  const ey = my + Math.sin(angle + bend) * length * 0.5;
  const wx = Math.cos(angle + Math.PI / 2) * width;
  const wy = Math.sin(angle + Math.PI / 2) * width;
  return `M${n(x)} ${n(y)}q${n(mx)} ${n(my)} ${n(ex)} ${n(ey)}q${n(mx - ex + wx)} ${n(my - ey + wy)} ${n(wx - ex)} ${n(wy - ey)}z`;
}

export type BrowShape = {
  /** Eje de la ceja, de la cabeza (inicio) a la cola (final). */
  spine: Spine;
  /** Medio grosor en la parte más ancha. */
  thickness: number;
  /** Largo base del pelo. */
  length: number;
  /** Grosor de la raíz. */
  width?: number;
  /** 0 = dirección natural, 1 = peinada hacia arriba (laminación). */
  lift?: number;
};

/**
 * Agrupa los pelos en columnas de inicio a final. Cada columna es un solo
 * `path`, y las columnas aparecen en orden para dar el efecto de dibujo.
 *
 * `spineAt` da un eje distinto según la posición del pelo (0 = inicio,
 * 1 = final); sirve para transformar una forma en otra. El azar no depende
 * del eje, así que con la misma semilla cada pelo conserva su identidad.
 */
export function browStrokes(
  shape: BrowShape,
  count: number,
  columns: number,
  seed = 7,
  spineAt?: (u: number) => Spine,
) {
  const rand = prng(seed);
  const { spine, thickness, length, width = 2.6, lift = 0 } = shape;
  const groups: string[] = Array.from({ length: columns }, () => "");

  for (let i = 0; i < count; i += 1) {
    // Reparto uniforme con ruido; la cola lleva menos pelo.
    const u = Math.min(0.985, Math.max(0, Math.pow((i + rand()) / count, 1.08)));
    const { x, y, angle } = bezier(spineAt ? spineAt(u) : spine, u);
    const head = Math.min(1, 0.62 + u * 3.2);
    const tail = u > 0.5 ? Math.pow(1 - (u - 0.5) / 0.5, 0.8) : 1;
    const half = thickness * head * Math.max(0.07, tail);
    const v = rand() * 2 - 1;

    const px = x + Math.cos(angle + Math.PI / 2) * half * v;
    const py = y + Math.sin(angle + Math.PI / 2) * half * v;

    // En la cabeza el pelo sube; luego se recuesta siguiendo el eje. El borde
    // superior baja un poco y el inferior sube, para cerrar en el centro.
    const upright = lerp(74, 13, Math.min(1, u * 2.3));
    const converge = v < 0 ? lerp(0, -20, Math.min(1, u * 1.7)) : lerp(0, 13, Math.min(1, u * 1.7));
    const natural = -rad(upright + converge * Math.abs(v) + (rand() - 0.5) * 15);
    const lifted = -rad(lerp(82, 34, u) + (rand() - 0.5) * 8);
    const direction = angle + lerp(natural, lifted, lift);

    const size = length * lerp(0.72, 1, Math.min(1, u * 3)) * lerp(1, 0.6, u * u) * (0.72 + rand() * 0.5);
    const bend = rad(lerp(24, 10, u)) * (0.5 + rand() * 0.8);
    const column = Math.min(columns - 1, Math.floor(u * columns));
    groups[column] += hair(px, py, direction, size, bend, width * (0.65 + rand() * 0.6));
  }
  return groups;
}

/** Ceja del hero, calzada sobre `hero-ceja.webp` (viewBox 1600 × 905). */
export const HERO_BROW: BrowShape = {
  spine: [
    [150, 384],
    [560, 304],
    [960, 92],
    [1418, 352],
  ],
  thickness: 88,
  length: 138,
  width: 2.7,
};

export interface BrowStudy {
  /** Parte final de la URL de su SVG: /visae/formas/<slug>. */
  slug: string;
  name: string;
  note: string;
  shape: BrowShape;
  seed: number;
}

/** Una sola semilla: así cada forma puede transformarse en otra pelo a pelo. */
const STUDY_SEED = 31;
const study = (name: string, note: string, spine: Spine): BrowStudy => ({
  slug: name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(),
  name,
  note,
  shape: { spine, thickness: 30, length: 52, width: 1.5 },
  seed: STUDY_SEED,
});

/** Encuadre, densidad y color de las formas. Deja aire abajo para las guías. */
export const STUDY_ART = { viewBox: "36 0 540 330", width: 540, height: 330, count: 300, ink: "#22090a" };

/** Mezcla dos ejes; `t` de 0 a 1. */
export function lerpSpine(a: Spine, b: Spine, t: number): Spine {
  const at = (i: number): Point => [lerp(a[i][0], b[i][0], t), lerp(a[i][1], b[i][1], t)];
  return [at(0), at(1), at(2), at(3)];
}

/** Puntos guía de una ceja: inicio, arco (el punto más alto) y final. */
export function browGuides(spine: Spine) {
  let arch = bezier(spine, 0);
  for (let t = 0.02; t <= 1; t += 0.02) {
    const point = bezier(spine, t);
    if (point.y < arch.y) arch = point;
  }
  return {
    start: { x: spine[0][0], y: spine[0][1] },
    arch: { x: arch.x, y: arch.y },
    end: { x: spine[3][0], y: spine[3][1] },
  };
}

/** Formas de ceja del carrusel (viewBox 600 × 340). Son ilustraciones. */
export const browStudies: readonly BrowStudy[] = [
  study("Recta", "serena", [[74, 188], [230, 172], [400, 160], [528, 190]]),
  study("Suave", "natural", [[74, 204], [220, 160], [382, 126], [528, 200]]),
  study("Arqueada", "definida", [[74, 222], [230, 158], [404, 66], [528, 212]]),
  study("Angulada", "gráfica", [[74, 226], [280, 172], [442, 44], [528, 208]]),
  study("Redondeada", "dulce", [[74, 218], [180, 108], [420, 96], [528, 222]]),
  study("Ascendente", "abierta", [[74, 236], [230, 186], [400, 104], [528, 142]]),
];
