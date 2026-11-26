/**
 * Cena isométrica instrucional de cada aula da trilha de Introdução.
 * Em vez de gráficos genéricos de barras para listar conceitos, cada aula
 * monta uma máquina física real do tema (UI/API/DB, CPU/RAM/SSD, DNS/HTTP,
 * Entrada/Decisão/Saída) que se movimenta e troca sinais pelos cabos a cada passo.
 */
import type { IntroLessonConfig } from "@/lib/intro-lessons";
import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type CalloutDef,
  type Group,
  type PartDef,
  type PartTone,
  type Scene,
  type WireDef,
} from "./bench-scene";

export interface LessonLive {
  selections: Record<string, string>;
  memStep: number;
  powerLost: boolean;
  fired: Record<string, boolean>;
  activeEp: string;
  order: string[];
  verified: boolean;
}

export const emptyLive = (lesson: IntroLessonConfig): LessonLive => ({
  selections: {},
  memStep: 0,
  powerLost: false,
  fired: {},
  activeEp: lesson.httpSim?.endpoints[0]?.id ?? "",
  order: lesson.algorithmBuilder?.blocks.map((b) => b.id) ?? [],
  verified: false,
});

export const stepCount = (lesson: IntroLessonConfig) => 2 + lesson.keyTakeaways.length;

const shorten = (t: string, n = 26) => {
  const clean = t.replace(/\s+/g, " ").trim();
  if (clean.length <= n) return clean;
  const cut = clean.slice(0, n);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 10)) + "…";
};

const ACCENT_TONE: Record<string, PartTone> = { sky: "brand", emerald: "ok", violet: "ink", amber: "mid" };
const ACCENT_PILL: Record<string, "brand" | "ok" | "ink"> = { sky: "brand", emerald: "ok", violet: "ink", amber: "ink" };

const MAX_CUBES = 6;

function maxOf(steps: Array<{ ram: unknown[]; disk: unknown[] }>, key: "ram" | "disk") {
  return Math.min(MAX_CUBES, Math.max(1, ...steps.map((s) => s[key].length)));
}

type ThemeKind = "arch" | "hardware" | "network" | "flow";

function themeOf(lesson: IntroLessonConfig): ThemeKind {
  if (lesson.activityKind === "memory-sim" || lesson.slug === "ex04" || lesson.slug === "ex06") {
    return "hardware";
  }
  if (lesson.activityKind === "http-sim" || lesson.slug === "ex07" || lesson.slug === "ex09") {
    return "network";
  }
  if (lesson.slug === "ex02" || lesson.slug === "ex03") {
    return "arch";
  }
  return "flow";
}

function conceptParts(theme: ThemeKind): PartDef[] {
  if (theme === "hardware") {
    return [
      { id: "hw-cpu", kind: "slab", tone: "ink", r: 4, bevel: 0.9, label: "CPU", labelSize: 8.5, dots: { cols: 3, rows: 3, gap: 11, glow: true }, enter: () => ({ h: 0 }) },
      { id: "hw-ram", kind: "slab", tone: "brand", r: 4, bevel: 0.9, label: "RAM", labelSize: 8.5, glow: true, enter: () => ({ h: 0 }) },
      { id: "hw-ssd0", kind: "cyl", tone: "mid", steps: 32, bevel: 0.7, knurl: 20, enter: sinkTo(BZ) },
      { id: "hw-ssd1", kind: "cyl", tone: "ok", steps: 32, bevel: 0.7, knurl: 20, hatch: true, label: "SSD", labelSize: 8.5, enter: sinkTo(BZ) },
      { id: "hw-pkt", kind: "slab", tone: "ok", r: 2, bevel: 0.5, spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 24 }) },
    ];
  }
  if (theme === "network") {
    return [
      { id: "net-cli", kind: "slab", tone: "mid", r: 5, bevel: 0.9, label: "CLI", labelSize: 8.5, enter: () => ({ h: 0 }) },
      { id: "net-dns", kind: "cyl", tone: "warn", steps: 28, bevel: 0.7, knurl: 18, glow: true, label: "DNS", labelSize: 8, enter: sinkTo(BZ) },
      { id: "net-srv", kind: "slab", tone: "ink", r: 5, bevel: 1, label: "SRV", labelSize: 8.5, dots: { cols: 2, rows: 2, gap: 14, glow: true }, enter: () => ({ h: 0 }) },
      { id: "net-pkt", kind: "slab", tone: "brand", r: 2, bevel: 0.5, spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 22 }) },
      { id: "net-ok", kind: "cyl", tone: "ok", steps: 24, bevel: 0.5, glow: true, enter: sinkTo(BZ + 44) },
    ];
  }
  if (theme === "arch") {
    return [
      { id: "ar-ui", kind: "slab", tone: "brand", r: 4, bevel: 0.9, label: "UI", labelSize: 8.5, enter: () => ({ h: 0 }) },
      { id: "ar-api", kind: "slab", tone: "ink", r: 4, bevel: 0.9, hatch: true, label: "API", labelSize: 8.5, glow: true, enter: () => ({ h: 0 }) },
      { id: "ar-db0", kind: "cyl", tone: "mid", steps: 32, bevel: 0.7, knurl: 20, enter: sinkTo(BZ) },
      { id: "ar-db1", kind: "cyl", tone: "ok", steps: 32, bevel: 0.7, knurl: 20, label: "DB", labelSize: 8.5, enter: sinkTo(BZ) },
      { id: "ar-req", kind: "slab", tone: "ok", r: 2, bevel: 0.5, spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 20 }) },
    ];
  }
  // flow: Entrada -> Processamento/Decisão -> Saída
  return [
    { id: "fl-in", kind: "slab", tone: "mid", r: 4, bevel: 0.8, label: "IN", labelSize: 8.5, enter: () => ({ h: 0 }) },
    { id: "fl-proc", kind: "slab", tone: "brand", r: 5, bevel: 0.9, hatch: true, label: "PROC", labelSize: 8, glow: true, enter: () => ({ h: 0 }) },
    { id: "fl-out", kind: "slab", tone: "ok", r: 4, bevel: 0.8, label: "OUT", labelSize: 8.5, glow: true, enter: () => ({ h: 0 }) },
    { id: "fl-unit", kind: "slab", tone: "brand", r: 2.5, bevel: 0.6, spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 24 }) },
    { id: "fl-led", kind: "cyl", tone: "ok", steps: 24, bevel: 0.4, glow: true, enter: sinkTo(BZ + 32) },
  ];
}

function conceptStepPoses(
  theme: ThemeKind,
  lesson: IntroLessonConfig,
  s: number, // 0..n (0 = analogia, 1..n = conceitos)
): { group: Group; wires: WireDef[]; callouts: CalloutDef[] } {
  const n = lesson.keyTakeaways.length;
  const label =
    s === 0
      ? shorten(lesson.analogyTitle.replace(/^Analogia:\s*/i, ""), 28)
      : shorten(lesson.keyTakeaways[s - 1] ?? "", 28);

  if (theme === "hardware") {
    const stepOn = s >= 1;
    const pktPos =
      s === 0
        ? { x: 220, y: 92, z: BZ + 36 } // no SSD
        : s === 1
          ? { x: 136, y: 92, z: BZ + 34 } // na RAM
          : s === 2
            ? { x: 46, y: 92, z: BZ + 34 } // na CPU
            : { x: 220, y: 92, z: BZ + 38 }; // persistido no SSD
    const host = s === 0 ? "hw-ssd1" : s === 1 ? "hw-ram" : s === 2 ? "hw-cpu" : "hw-ssd1";
    return {
      group: {
        "hw-cpu": { x: 24, y: 66, w: 66, d: 66, z: BZ, h: s === 2 ? 32 : 22, delay: 0 },
        "hw-ram": { x: 118, y: 68, w: 64, d: 62, z: BZ, h: s === 1 ? 30 : 20, g: s === 1 || s === 2 ? 1 : 0.15, delay: 70 },
        "hw-ssd0": { x: 206, y: 70, w: 64, d: 64, z: BZ, h: 15, delay: 120 },
        "hw-ssd1": { x: 206, y: 70, w: 64, d: 64, z: BZ + 17, h: 15, delay: 160 },
        "hw-pkt": { ...pktPos, w: 22, d: 22, h: 14, delay: 220 },
      },
      wires: [
        {
          id: `w-hw-ram-${s}`,
          points: [
            [90, 99, BZ + 0.8],
            [118, 99, BZ + 0.8],
          ],
          steps: stepOn ? [s] : [],
          tone: "brand",
        },
        {
          id: `w-hw-ssd-${s}`,
          points: [
            [182, 99, BZ + 0.8],
            [206, 99, BZ + 0.8],
          ],
          steps: s === 1 || s >= 3 ? [s] : [],
          tone: "ok",
        },
      ],
      callouts: [
        { id: `cal-hw-${s}`, part: host, text: label, tone: s === n ? "ok" : "brand", steps: [s], stem: 24 },
      ],
    };
  }

  if (theme === "network") {
    const pktPos =
      s === 0
        ? { x: 42, y: 92, z: BZ + 26 }
        : s === 1
          ? { x: 138, y: 92, z: BZ + 30 } // passando pelo DNS
          : s === 2
            ? { x: 224, y: 92, z: BZ + 54 } // no Servidor
            : { x: 42, y: 92, z: BZ + 28 }; // resposta voltou ao Cliente
    const host = s === 0 || s >= 3 ? "net-cli" : s === 1 ? "net-dns" : "net-srv";
    return {
      group: {
        "net-cli": { x: 24, y: 68, w: 64, d: 64, z: BZ, h: 24, delay: 0 },
        "net-dns": { x: 124, y: 74, w: 50, d: 50, z: BZ, h: 26, g: s === 1 ? 1 : 0.1, delay: 80 },
        "net-srv": { x: 204, y: 62, w: 72, d: 74, z: BZ, h: 50, delay: 130 },
        "net-ok": { x: 252, y: 70, w: 14, d: 14, z: BZ + 50, h: 4, g: s >= 2 ? 1 : 0, delay: 240 },
        "net-pkt": { ...pktPos, w: 22, d: 22, h: 12, delay: 200 },
      },
      wires: [
        {
          id: `w-net-1-${s}`,
          points: [
            [88, 100, BZ + 0.8],
            [124, 100, BZ + 0.8],
          ],
          steps: [s],
          tone: "brand",
        },
        {
          id: `w-net-2-${s}`,
          points: [
            [174, 100, BZ + 0.8],
            [204, 100, BZ + 0.8],
          ],
          steps: s >= 1 ? [s] : [],
          tone: s >= 2 ? "ok" : "brand",
          reverse: s >= 3,
        },
      ],
      callouts: [
        { id: `cal-net-${s}`, part: host, text: label, tone: s >= 2 ? "ok" : "brand", steps: [s], stem: 24 },
      ],
    };
  }

  if (theme === "arch") {
    const reqPos =
      s === 0
        ? { x: 42, y: 92, z: BZ + 26 }
        : s === 1
          ? { x: 134, y: 92, z: BZ + 36 }
          : s === 2
            ? { x: 224, y: 92, z: BZ + 38 }
            : { x: 42, y: 92, z: BZ + 28 };
    const host = s === 0 || s >= 3 ? "ar-ui" : s === 1 ? "ar-api" : "ar-db1";
    return {
      group: {
        "ar-ui": { x: 24, y: 68, w: 66, d: 64, z: BZ, h: 24, delay: 0 },
        "ar-api": { x: 118, y: 64, w: 64, d: 70, z: BZ, h: 34, g: s === 1 ? 1 : 0.2, delay: 70 },
        "ar-db0": { x: 208, y: 70, w: 62, d: 62, z: BZ, h: 16, delay: 120 },
        "ar-db1": { x: 208, y: 70, w: 62, d: 62, z: BZ + 18, h: 16, delay: 160 },
        "ar-req": { ...reqPos, w: 22, d: 22, h: 12, delay: 200 },
      },
      wires: [
        {
          id: `w-ar-1-${s}`,
          points: [
            [90, 100, BZ + 0.8],
            [118, 100, BZ + 0.8],
          ],
          steps: [s],
          tone: "brand",
          reverse: s >= 3,
        },
        {
          id: `w-ar-2-${s}`,
          points: [
            [182, 100, BZ + 0.8],
            [208, 100, BZ + 0.8],
          ],
          steps: s >= 1 ? [s] : [],
          tone: "ok",
        },
      ],
      callouts: [
        { id: `cal-ar-${s}`, part: host, text: label, tone: s >= 2 ? "ok" : "brand", steps: [s], stem: 24 },
      ],
    };
  }

  // flow: Entrada -> Processamento -> Saída
  const unitX = s === 0 ? 44 : s === 1 ? 136 : s === 2 ? 228 : 228;
  const host = s === 0 ? "fl-in" : s === 1 ? "fl-proc" : "fl-out";
  return {
    group: {
      "fl-in": { x: 24, y: 70, w: 64, d: 62, z: BZ, h: 20, delay: 0 },
      "fl-proc": { x: 114, y: 64, w: 72, d: 74, z: BZ, h: 32, g: s === 1 ? 1 : 0.2, delay: 70 },
      "fl-out": { x: 212, y: 70, w: 64, d: 62, z: BZ, h: 24, g: s >= 2 ? 1 : 0.15, delay: 130 },
      "fl-unit": { x: unitX, y: 90, w: 22, d: 22, z: BZ + (s === 1 ? 34 : 26), h: 14, delay: 200 },
      "fl-led": { x: 256, y: 76, w: 12, d: 12, z: BZ + 24, h: 4, g: s >= 2 ? 1 : 0, delay: 260 },
    },
    wires: [
      {
        id: `w-fl-1-${s}`,
        points: [
          [88, 101, BZ + 0.8],
          [114, 101, BZ + 0.8],
        ],
        steps: [s],
        tone: "brand",
      },
      {
        id: `w-fl-2-${s}`,
        points: [
          [186, 101, BZ + 0.8],
          [212, 101, BZ + 0.8],
        ],
        steps: s >= 1 ? [s] : [],
        tone: "ok",
      },
    ],
    callouts: [
      { id: `cal-fl-${s}`, part: host, text: label, tone: s >= 2 ? "ok" : "brand", steps: [s], stem: 24 },
    ],
  };
}

function activityParts(lesson: IntroLessonConfig): PartDef[] {
  const out: PartDef[] = [];
  if (lesson.activityKind === "classify" && lesson.classify) {
    lesson.classify.categories.forEach((c, i) =>
      out.push({ id: `bin${i}`, kind: "slab", tone: ACCENT_TONE[c.accent] ?? "mid", r: 3, bevel: 0.8, enter: () => ({ h: 0 }) }),
    );
    lesson.classify.items.forEach((_, j) =>
      out.push({ id: `it${j}`, kind: "slab", tone: "brand", r: 2, steps: 3, bevel: 0.6, hatch: j % 2 === 1, enter: sinkTo(BZ) }),
    );
  } else if (lesson.activityKind === "memory-sim" && lesson.memorySim) {
    out.push({ id: "ram", kind: "slab", tone: "mid", r: 4, bevel: 1, enter: () => ({ h: 0 }) });
    out.push({ id: "disk", kind: "slab", tone: "base", r: 4, bevel: 1, enter: () => ({ h: 0 }) });
    for (let i = 0; i < maxOf(lesson.memorySim.steps, "ram"); i++)
      out.push({ id: `r${i}`, kind: "slab", tone: "brand", r: 2, steps: 3, bevel: 0.5, enter: sinkTo(BZ + 10) });
    for (let i = 0; i < maxOf(lesson.memorySim.steps, "disk"); i++)
      out.push({ id: `d${i}`, kind: "slab", tone: "ok", r: 2, steps: 3, bevel: 0.5, hatch: true, enter: sinkTo(BZ + 10) });
  } else if (lesson.activityKind === "http-sim" && lesson.httpSim) {
    out.push({ id: "cli", kind: "slab", tone: "mid", r: 6, bevel: 1.1, enter: () => ({ h: 0 }) });
    out.push({ id: "srv", kind: "slab", tone: "ink", r: 5, bevel: 1.1, hatch: true, enter: () => ({ h: 0 }) });
    lesson.httpSim.endpoints.slice(0, 4).forEach((_, i) =>
      out.push({ id: `lp${i}`, kind: "cyl", tone: "base", steps: 28, bevel: 0.5, glow: true, enter: sinkTo(BZ + 70) }),
    );
  } else if (lesson.activityKind === "algorithm-builder" && lesson.algorithmBuilder) {
    lesson.algorithmBuilder.blocks.forEach((_, i) =>
      out.push({ id: `b${i}`, kind: "slab", tone: "brand", r: 2, steps: 3, bevel: 0.7, hatch: i % 2 === 1, enter: sinkTo(BZ) }),
    );
    out.push({ id: "lamp", kind: "cyl", tone: "base", steps: 28, bevel: 0.6, glow: true, enter: sinkTo(BZ) });
  }
  return out;
}

function activityPoses(lesson: IntroLessonConfig, live: LessonLive): { group: Group; callouts: Omit<CalloutDef, "steps">[]; wire?: boolean } {
  const g: Group = {};
  const callouts: Omit<CalloutDef, "steps">[] = [];

  if (lesson.activityKind === "classify" && lesson.classify) {
    const cats = lesson.classify.categories;
    const items = lesson.classify.items;
    const cell = 260 / cats.length;
    const bw = Math.min(66, cell - 14);
    const stack: number[] = cats.map(() => 0);
    cats.forEach((c, i) => {
      g[`bin${i}`] = { x: 20 + i * cell + (cell - bw) / 2, y: 36, w: bw, d: 64, z: BZ, h: 10, delay: i * 70 };
      callouts.push({ id: `cb${i}`, part: `bin${i}`, text: c.label, tone: ACCENT_PILL[c.accent] ?? "ink", stem: 18 });
    });
    const cell2 = 260 / items.length;
    items.forEach((it, j) => {
      const binIdx = cats.findIndex((c) => c.id === live.selections[it.id]);
      if (binIdx >= 0) {
        const bw2 = g[`bin${binIdx}`]!;
        g[`it${j}`] = { x: bw2.x + (bw2.w - 20) / 2, y: bw2.y + (bw2.d - 20) / 2, z: BZ + 10 + stack[binIdx]! * 20, w: 20, d: 20, h: 20 };
        stack[binIdx]! += 1;
      } else {
        g[`it${j}`] = { x: 20 + j * cell2 + (cell2 - 20) / 2, y: 150, z: BZ, w: 20, d: 20, h: 20, delay: 120 + j * 60 };
      }
    });
  } else if (lesson.activityKind === "memory-sim" && lesson.memorySim) {
    const cur = lesson.memorySim.steps[Math.min(live.memStep, lesson.memorySim.steps.length - 1)]!;
    g.ram = { x: 18, y: 48, w: 124, d: 112, z: BZ, h: 10, delay: 0 };
    g.disk = { x: 158, y: 48, w: 124, d: 112, z: BZ, h: 10, delay: 70 };
    const cube = (base: { x: number; y: number }, i: number, changed?: boolean) => ({
      x: base.x + 12 + (i % 2) * 54,
      y: base.y + 12 + Math.floor(i / 2) * 32,
      z: BZ + 10,
      w: 46,
      d: 26,
      h: changed ? 24 : 14,
    });
    if (!live.powerLost) cur.ram.slice(0, MAX_CUBES).forEach((s, i) => (g[`r${i}`] = cube(g.ram!, i, s.changed)));
    cur.disk.slice(0, MAX_CUBES).forEach((s, i) => (g[`d${i}`] = cube(g.disk!, i, s.changed)));
    callouts.push({ id: "ram", part: "ram", text: live.powerLost ? "RAM zerada ⚡" : "RAM · volátil", tone: live.powerLost ? "ink" : "brand", stem: 16 });
    callouts.push({ id: "disk", part: "disk", text: "SSD · persistente", tone: "ok", stem: 16 });
  } else if (lesson.activityKind === "http-sim" && lesson.httpSim) {
    const eps = lesson.httpSim.endpoints.slice(0, 4);
    g.cli = { x: 18, y: 62, w: 72, d: 72, z: BZ, h: 18 };
    g.srv = { x: 204, y: 56, w: 78, d: 78, z: BZ, h: 70, delay: 80 };
    eps.forEach((e, i) => {
      g[`lp${i}`] = { x: 212 + (i % 2) * 34, y: 64 + Math.floor(i / 2) * 34, w: 22, d: 22, z: BZ + 70, h: 5, g: live.fired[e.id] ? 1 : 0, delay: 200 };
    });
    const active = eps.find((e) => e.id === live.activeEp);
    callouts.push({ id: "cli", part: "cli", text: "cliente", tone: "ink", stem: 18 });
    callouts.push({
      id: "srv",
      part: "srv",
      text: active && live.fired[active.id] ? `GET ${shorten(active.path, 16)} → ${active.status}` : shorten(lesson.httpSim.baseUrl.replace(/^https?:\/\//, ""), 22),
      tone: active && live.fired[active.id] ? "ok" : "ink",
      stem: 22,
    });
    return { group: g, callouts, wire: true };
  } else if (lesson.activityKind === "algorithm-builder" && lesson.algorithmBuilder) {
    const blocks = lesson.algorithmBuilder.blocks;
    const n = blocks.length;
    const cell = 272 / n;
    blocks.forEach((b, i) => {
      const pos = Math.max(0, live.order.indexOf(b.id));
      g[`b${i}`] = { x: 14 + pos * cell + 3, y: 66, w: cell - 6, d: 64, z: BZ, h: 14 + pos * 5 };
    });
    g.lamp = { x: 137, y: 156, w: 26, d: 26, z: BZ, h: 6, g: live.verified ? 1 : 0 };
    const first = blocks.findIndex((b) => b.id === live.order[0]);
    const last = blocks.findIndex((b) => b.id === live.order[n - 1]);
    if (first >= 0) callouts.push({ id: "first", part: `b${first}`, text: "início", tone: "ink", stem: 16 });
    if (last >= 0 && last !== first) callouts.push({ id: "last", part: `b${last}`, text: "fim", tone: "ink", stem: 16 });
    if (live.verified) callouts.push({ id: "ok", part: "lamp", text: "ordem correta ✓", tone: "ok", stem: 22 });
  }
  return { group: g, callouts };
}

export function createLessonScene(lesson: IntroLessonConfig, live: LessonLive): Scene {
  const n = lesson.keyTakeaways.length;
  const last = n + 1;
  const theme = themeOf(lesson);
  const poses: Group[] = [];
  const callouts: CalloutDef[] = [];
  const wires: WireDef[] = [];

  for (let s = 0; s <= n; s++) {
    const built = conceptStepPoses(theme, lesson, s);
    poses.push(built.group);
    wires.push(...built.wires);
    callouts.push(...built.callouts);
  }

  // última etapa · atividade interativa (reage ao estado vivo)
  const act = activityPoses(lesson, live);
  poses.push(act.group);
  act.callouts.forEach((c) => callouts.push({ ...c, steps: [last] }));

  if (act.wire && lesson.httpSim) {
    wires.push({
      id: "w-act-http",
      points: [
        [90, 98, BZ + 0.6],
        [204, 98, BZ + 0.6],
      ],
      steps: [last],
      tone: "brand",
    });
  }

  return makeScene({
    parts: [...conceptParts(theme), ...activityParts(lesson)],
    poses,
    callouts,
    wires,
    fit: LIVE_FIT,
    headroom: 50,
  });
}
