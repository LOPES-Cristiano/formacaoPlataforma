/**
 * Cena de uma aula da trilha de Introdução. Montada só a partir dos dados da
 * aula (INTRO_LESSONS) + o estado vivo da atividade, para que as 12 aulas
 * ganhem palco sem desenhar uma cena à mão para cada uma.
 *
 * Passos: 0 analogia · 1..N conceitos (um pilar sobe por vez) · último atividade.
 */
import type { IntroLessonConfig } from "@/lib/intro-lessons";
import { BZ, LIVE_FIT, makeScene, sinkTo, type CalloutDef, type Group, type PartDef, type PartTone, type Scene } from "./bench-scene";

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

const shorten = (t: string, n = 30) => {
  const clean = t.replace(/\s+/g, " ").trim();
  if (clean.length <= n) return clean;
  const cut = clean.slice(0, n);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 12)) + "…";
};

const ACCENT_TONE: Record<string, PartTone> = { sky: "brand", emerald: "ok", violet: "ink", amber: "mid" };
const ACCENT_PILL: Record<string, "brand" | "ok" | "ink"> = { sky: "brand", emerald: "ok", violet: "ink", amber: "ink" };

const MAX_CUBES = 6;

function maxOf(steps: Array<{ ram: unknown[]; disk: unknown[] }>, key: "ram" | "disk") {
  return Math.min(MAX_CUBES, Math.max(1, ...steps.map((s) => s[key].length)));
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

function lessonParts(lesson: IntroLessonConfig): PartDef[] {
  return [
    { id: "stand", kind: "slab", tone: "base", r: 4, bevel: 0.8, enter: () => ({ h: 0 }) },
    { id: "card", kind: "slab", tone: "brand", r: 1, steps: 3, bevel: 0.6, hatch: true, enter: () => ({ h: 0 }) },
    ...lesson.keyTakeaways.map(
      (_, i): PartDef => ({ id: `k${i}`, kind: "slab", tone: i % 2 ? "ok" : "brand", r: 4, bevel: 0.9, hatch: i % 2 === 1, enter: sinkTo(BZ) }),
    ),
    ...activityParts(lesson),
  ];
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
    // empilha na ordem em que as peças foram classificadas (ordem dos itens)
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
  const poses: Group[] = [];
  const callouts: CalloutDef[] = [];

  // 0 · analogia: um cartão em pé
  poses.push({
    stand: { x: 86, y: 78, w: 128, d: 40, z: BZ, h: 8, delay: 0 },
    card: { x: 100, y: 93, w: 100, d: 6, z: BZ + 8, h: 76, delay: 160 },
  });
  callouts.push({ id: "analogia", part: "card", text: shorten(lesson.analogyTitle.replace(/^Analogia:\s*/i, ""), 34), tone: "brand", steps: [0], stem: 20 });

  // 1..n · conceitos: um pilar sobe por vez
  const pw = n > 3 ? 48 : 62;
  const gap = (260 - n * pw) / Math.max(1, n - 1);
  for (let s = 1; s <= n; s++) {
    const grp: Group = {};
    lesson.keyTakeaways.forEach((_, i) => {
      grp[`k${i}`] = { x: 20 + i * (pw + gap), y: 74, w: pw, d: 64, z: BZ, h: i === s - 1 ? 78 : 16, delay: i === s - 1 ? 60 : 0 };
    });
    poses.push(grp);
    callouts.push({ id: `kt${s}`, part: `k${s - 1}`, text: `${String(s).padStart(2, "0")} · ${shorten(lesson.keyTakeaways[s - 1]!, 30)}`, tone: "brand", steps: [s], stem: 20 });
  }

  // última · atividade (reage ao estado vivo)
  const act = activityPoses(lesson, live);
  poses.push(act.group);
  act.callouts.forEach((c) => callouts.push({ ...c, steps: [last] }));

  const wire =
    act.wire && lesson.httpSim
      ? ([
          [90, 98, BZ + 0.6],
          [204, 98, BZ + 0.6],
        ] as Array<[number, number, number]>)
      : undefined;

  return makeScene({ parts: lessonParts(lesson), poses, callouts, wire, wireSteps: wire ? [last] : [], fit: LIVE_FIT, headroom: 50 });
}
