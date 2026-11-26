/**
 * Re-exporta o motor genérico + presets de `./kit/*` e define `createHomeScene` da plataforma.
 */
export * from "./kit/scene";
export * from "./kit/presets";

import { BOUNCY, BZ, makeScene, sinkTo, type Group, type PartDef, type Scene } from "./kit/scene";

/* ================================================================== */
/* Cena da home                                                        */
/* ================================================================== */

const RACK = Array.from({ length: 12 }, (_, i) => ({ i, col: i % 6, row: Math.floor(i / 6) })).filter((c) => c.i !== 7);
const CART_IN_RACK = { x: 46.5, y: 66, w: 12, d: 28, z: BZ + 7, h: 26 };
const LINE_W = [46, 30, 54, 24, 38];

const HOME_PARTS: PartDef[] = [
  { id: "tray", kind: "slab", tone: "base", r: 3, bevel: 0.8, enter: () => ({ h: 0 }) },
  ...RACK.map(({ i }): PartDef => ({ id: `t${i}`, kind: "slab", tone: "mid", r: 1.6, steps: 3, bevel: 0.5, enter: sinkTo(BZ) })),
  { id: "console", kind: "slab", tone: "ink", r: 8, bevel: 1.2, ariaLabel: "Console de código", enter: () => ({ h: 0 }) },
  { id: "screen", kind: "slab", tone: "screen", r: 3, steps: 4, enter: sinkTo(BZ) },
  { id: "slot", kind: "slab", tone: "mid", r: 2, steps: 3, bevel: 0.5, enter: sinkTo(BZ) },
  { id: "cart", kind: "slab", tone: "brand", r: 1.6, steps: 3, bevel: 0.5, hatch: true, ariaLabel: "Cartucho da trilha", enter: sinkTo(BZ) },
  ...LINE_W.map(
    (_, k): PartDef => ({
      id: `ln${k}`,
      kind: "slab",
      tone: k === 4 ? "ok" : k % 2 ? "mid" : "brand",
      r: 0.8,
      steps: 2,
      enter: () => ({ w: 0 }),
      bias: 2,
    }),
  ),
  { id: "cursor", kind: "slab", tone: "ok", r: 0.5, steps: 2, blink: true, enter: () => ({ w: 0 }), bias: 2 },
  { id: "tester", kind: "slab", tone: "mid", r: 6, bevel: 1.2, ariaLabel: "Executor de testes", enter: () => ({ h: 0 }) },
  ...[0, 1, 2, 3].map((k): PartDef => ({ id: `lamp${k}`, kind: "cyl", tone: "base", steps: 28, bevel: 0.6, knurl: 14, glow: true, enter: sinkTo(BZ) })),
  ...[0, 1, 2, 3, 4, 5].map(
    (k): PartDef => ({
      id: `coin${k}`,
      kind: "cyl",
      tone: "brand",
      steps: 44,
      bevel: 0.8,
      knurl: 28,
      hatch: k % 2 === 1,
      label: k === 5 ? "XP" : undefined,
      labelSize: 11,
      ariaLabel: "Pilha de XP",
      spring: BOUNCY,
      enter: (p) => ({ z: p.z + 90 }),
    }),
  ),
  { id: "stand", kind: "slab", tone: "base", r: 4, bevel: 0.8, enter: () => ({ h: 0 }) },
  { id: "plate", kind: "slab", tone: "brand", r: 1, steps: 3, bevel: 0.6, hatch: true, ariaLabel: "Certificado verificável", enter: (p) => ({ h: 0, z: p.z }) },
  { id: "seal", kind: "cyl", tone: "ok", steps: 28, bevel: 0.5, knurl: 16, spring: BOUNCY, enter: (p) => ({ z: p.z + 40 }) },
];

const rack = (cartLifted: boolean): Group => {
  const g: Group = { tray: { x: 22, y: 26, w: 118, d: 76, z: BZ, h: 7 } };
  for (const { i, col, row } of RACK) {
    g[`t${i}`] = { x: 28 + col * 18.5, y: 32 + row * 34, w: 12, d: 28, z: BZ + 7, h: 26, delay: 60 + (col + row) * 22 };
  }
  g.cart = cartLifted ? { ...CART_IN_RACK, z: CART_IN_RACK.z + 42, delay: 380 } : CART_IN_RACK;
  return g;
};

const consoleGroup = (typed: boolean): Group => {
  const g: Group = {
    console: { x: 150, y: 36, w: 122, d: 100, z: BZ, h: 24, delay: 0 },
    screen: { x: 160, y: 46, w: 76, d: 80, z: BZ + 24, h: 1.2, delay: 90 },
    slot: { x: 246, y: 50, w: 20, d: 44, z: BZ + 24, h: 3, delay: 90 },
    cart: { x: 250, y: 58, w: 12, d: 28, z: BZ + 27, h: 16, delays: { z: 520, h: 520 } },
  };
  LINE_W.forEach((w, k) => {
    g[`ln${k}`] = { x: 167, y: 55 + k * 14, w, d: 5, z: BZ + 25.2, h: 0.9, delay: typed ? 0 : 760 + k * 120 - k * k * 6 };
  });
  g.cursor = { x: 167 + LINE_W[4] + 4, y: 55 + 4 * 14, w: 3, d: 5, z: BZ + 25.2, h: 0.9, delay: typed ? 0 : 1250 };
  return g;
};

const LAMP_AT: Array<[number, number]> = [
  [50, 50],
  [86, 50],
  [50, 86],
  [86, 86],
];

const testerGroup = (): Group => {
  const g: Group = { tester: { x: 30, y: 30, w: 76, d: 76, z: BZ, h: 58 } };
  LAMP_AT.forEach(([cx, cy], k) => {
    g[`lamp${k}`] = { x: cx - 8, y: cy - 8, w: 16, d: 16, z: BZ + 58, h: 5, g: 1, delays: { g: 950 + k * 230 - k * k * 18 } };
  });
  return g;
};

const coins = (): Group => {
  const g: Group = {};
  for (let k = 0; k < 6; k++) g[`coin${k}`] = { x: 46, y: 46, w: 44, d: 44, z: BZ + k * 6.6, h: 6, delay: 120 + k * 135 - k * k * 6 };
  return g;
};

const certificate = (): Group => ({
  stand: { x: 166, y: 70, w: 100, d: 36, z: BZ, h: 8, delay: 140 },
  plate: { x: 176, y: 84, w: 80, d: 5, z: BZ + 8, h: 74, delay: 300 },
  seal: { x: 244, y: 92, w: 14, d: 14, z: BZ + 8, h: 4, delay: 820 },
});

export function createHomeScene(tracksCount: number, level: number): Scene {
  return makeScene({
    parts: HOME_PARTS,
    poses: [
      rack(true),
      { ...consoleGroup(false) },
      { ...consoleGroup(true), ...testerGroup() },
      { ...consoleGroup(true), ...coins() },
      { ...coins(), ...certificate() },
    ],
    wires: [
      {
        id: "w-tests",
        points: [
          [150, 112, BZ + 0.6],
          [128, 112, BZ + 0.6],
          [128, 82, BZ + 0.6],
          [106, 82, BZ + 0.6],
        ],
        steps: [2],
        tone: "ok",
      },
    ],
    callouts: [
      { id: "a", part: "cart", text: "java · 90 exercícios", tone: "brand", steps: [0] },
      { id: "b", part: "t3", text: `${tracksCount} trilhas`, tone: "ink", steps: [0], stem: 18 },
      { id: "c", part: "screen", text: "Desconto.java", tone: "brand", steps: [1] },
      { id: "d", part: "tester", text: "4/4 testes ✓", tone: "ok", steps: [2], stem: 34 },
      { id: "e", part: "coin5", text: `+120 XP · nível ${level}`, tone: "brand", steps: [3] },
      { id: "f", part: "plate", text: "certificado verificável", tone: "brand", steps: [4] },
    ],
  });
}
