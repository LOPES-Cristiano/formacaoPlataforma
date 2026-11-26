/**
 * Gerador declarativo de cena isométrica viva para as Aulas de Módulo (`ModuleLesson`).
 * Cada passo `0 .. lesson.cards.length - 1` representa fisicamente o card atual da aula
 * (Comparativo Evite/Prefira, Esteira de Fluxo, Console de Código ou Pilares Progressivos),
 * e o último passo (`lesson.cards.length`) representa o Micro-Check final valendo +10 XP.
 */
import type { LessonCard, ModuleLesson } from "@/lib/module-lessons";
import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type CalloutDef,
  type Group,
  type PartDef,
  type Scene,
  type WireDef,
} from "./kit/scene";

type CardVisualKind = "compare" | "flow" | "code" | "pillars";

const CODE_LINE_WIDTHS = [66, 44, 76, 38, 56];

function shorten(text: string, max = 26): string {
  const clean = text.replace(/[`*]/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max);
  const spaceIdx = sliced.lastIndexOf(" ");
  return (spaceIdx >= 10 ? sliced.slice(0, spaceIdx) : sliced) + "…";
}

function classifyCard(card: LessonCard): CardVisualKind {
  if (card.compare) return "compare";
  if (card.flowSteps && card.flowSteps.length > 0) return "flow";
  if (card.codeBlock) return "code";
  return "pillars";
}

function getPillarMetrics(count: number) {
  const safeCount = Math.max(1, Math.min(8, count));
  const gap = safeCount >= 6 ? 10 : 14;
  const pw = Math.min(54, Math.floor((252 - (safeCount - 1) * gap) / safeCount));
  const span = safeCount * pw + (safeCount - 1) * gap;
  const startX = Math.round((300 - span) / 2);
  return { safeCount, gap, pw, startX };
}

function getFlowMetrics(stationCount: number) {
  const n = Math.max(2, Math.min(4, stationCount));
  const gap = 16;
  const sw = Math.floor((252 - (n - 1) * gap) / n);
  const span = n * sw + (n - 1) * gap;
  const startX = Math.round((300 - span) / 2);
  return { n, gap, sw, startX };
}

/** Mapa de clique em peças 3D -> índice do card / micro-check correspondente. */
export function createModulePartToStep(lesson: ModuleLesson): Record<string, number> {
  const map: Record<string, number> = {};
  const pillarCount = Math.min(8, Math.max(1, lesson.cards.length));
  for (let i = 0; i < pillarCount; i++) {
    map[`pil-ped-${i}`] = i;
    map[`pil-wait-${i}`] = i;
    map[`pil-cur-${i}`] = i;
    map[`pil-ok-${i}`] = i;
  }
  const last = lesson.cards.length;
  map["chk-stand"] = last;
  map["chk-plate"] = last;
  map["chk-seal"] = last;
  map["chk-coin0"] = last;
  map["chk-coin1"] = last;
  map["chk-coin2"] = last;
  map["chk-coin3"] = last;
  return map;
}

export function createModuleLessonScene(lesson: ModuleLesson, checkPassed: boolean): Scene {
  const cards = lesson.cards;
  const cardKinds = cards.map(classifyCard);

  const hasPillars = cardKinds.includes("pillars");
  const hasCompare = cardKinds.includes("compare");
  const hasFlow = cardKinds.includes("flow");
  const hasCode = cardKinds.includes("code");

  const { safeCount: pillarCount, gap: pillarGap, pw: pillarW, startX: pillarStartX } =
    getPillarMetrics(cards.length);

  const maxFlowStations = hasFlow
    ? Math.max(
        2,
        Math.min(
          4,
          ...cards
            .filter((c) => c.flowSteps && c.flowSteps.length > 0)
            .map((c) => c.flowSteps!.length),
        ),
      )
    : 0;

  /* ------------------------------------------------------------------ */
  /* 1. Catálogo determinístico de peças (independente de checkPassed)  */
  /* ------------------------------------------------------------------ */
  const parts: PartDef[] = [];

  if (hasPillars) {
    for (let i = 0; i < pillarCount; i++) {
      const numLabel = String(i + 1).padStart(2, "0");
      parts.push(
        {
          id: `pil-ped-${i}`,
          kind: "slab",
          tone: "base",
          r: 4,
          bevel: 0.7,
          ariaLabel: `Card ${numLabel}`,
          enter: () => ({ h: 0 }),
        },
        {
          id: `pil-wait-${i}`,
          kind: "slab",
          tone: "mid",
          r: 3,
          bevel: 0.6,
          ariaLabel: `Card ${numLabel}`,
          enter: sinkTo(BZ + 7),
        },
        {
          id: `pil-cur-${i}`,
          kind: "slab",
          tone: "brand",
          r: 4,
          bevel: 1,
          hatch: true,
          label: numLabel,
          labelSize: 9.5,
          ariaLabel: `Card atual ${numLabel}`,
          enter: sinkTo(BZ + 7),
        },
        {
          id: `pil-ok-${i}`,
          kind: "slab",
          tone: "ok",
          r: 3.5,
          bevel: 0.8,
          label: numLabel,
          labelSize: 8.5,
          ariaLabel: `Card consolidado ${numLabel}`,
          enter: sinkTo(BZ + 7),
        },
      );
    }
  }

  if (hasCompare) {
    parts.push(
      { id: "cmp-pad-bad", kind: "slab", tone: "base", r: 5, bevel: 0.8, enter: () => ({ h: 0 }) },
      {
        id: "cmp-bad",
        kind: "slab",
        tone: "danger",
        r: 4,
        bevel: 1,
        hatch: true,
        label: "EVITE",
        labelSize: 9.5,
        ariaLabel: "Abordagem a evitar",
        enter: sinkTo(BZ + 7),
      },
      {
        id: "cmp-bad-lamp",
        kind: "cyl",
        tone: "danger",
        steps: 24,
        bevel: 0.5,
        knurl: 12,
        enter: sinkTo(BZ + 7),
      },
      { id: "cmp-pad-ok", kind: "slab", tone: "base", r: 5, bevel: 0.8, enter: () => ({ h: 0 }) },
      {
        id: "cmp-ok",
        kind: "slab",
        tone: "ok",
        r: 5,
        bevel: 1.1,
        glow: true,
        label: "PREFIRA",
        labelSize: 9.5,
        ariaLabel: "Abordagem recomendada",
        enter: sinkTo(BZ + 8),
      },
      {
        id: "cmp-ok-lamp",
        kind: "cyl",
        tone: "ok",
        steps: 28,
        bevel: 0.6,
        knurl: 14,
        glow: true,
        enter: sinkTo(BZ + 8),
      },
    );
  }

  if (hasFlow) {
    parts.push({ id: "flw-rail", kind: "slab", tone: "base", r: 5, bevel: 0.8, enter: () => ({ h: 0 }) });
    for (let k = 0; k < maxFlowStations; k++) {
      parts.push(
        {
          id: `flw-st${k}`,
          kind: "slab",
          tone: k === 0 ? "brand" : k === maxFlowStations - 1 ? "ok" : "ink",
          r: 4,
          bevel: 0.9,
          hatch: k === 0,
          glow: k > 0,
          label: `0${k + 1}`,
          labelSize: 9,
          ariaLabel: `Estação ${k + 1} do fluxo`,
          enter: sinkTo(BZ + 6),
        },
        {
          id: `flw-led${k}`,
          kind: "cyl",
          tone: "ok",
          steps: 20,
          bevel: 0.4,
          glow: true,
          enter: sinkTo(BZ + 20),
        },
      );
    }
  }

  if (hasCode) {
    parts.push(
      {
        id: "cod-body",
        kind: "slab",
        tone: "ink",
        r: 7,
        bevel: 1.2,
        ariaLabel: "Console de código",
        enter: () => ({ h: 0 }),
      },
      { id: "cod-screen", kind: "slab", tone: "screen", r: 3, steps: 4, enter: sinkTo(BZ) },
      {
        id: "cod-cart",
        kind: "slab",
        tone: "brand",
        r: 2,
        steps: 3,
        bevel: 0.6,
        hatch: true,
        enter: (p) => ({ z: p.z + 36 }),
      },
      ...CODE_LINE_WIDTHS.map(
        (_, k): PartDef => ({
          id: `cod-ln${k}`,
          kind: "slab",
          tone: k === 4 ? "ok" : k % 2 ? "mid" : "brand",
          r: 0.8,
          steps: 2,
          enter: () => ({ w: 0 }),
          bias: 2,
        }),
      ),
      {
        id: "cod-cur",
        kind: "slab",
        tone: "ok",
        r: 0.5,
        steps: 2,
        blink: true,
        enter: () => ({ w: 0 }),
        bias: 2,
      },
      {
        id: "cod-out",
        kind: "slab",
        tone: "mid",
        r: 5,
        bevel: 1,
        label: "OUT",
        labelSize: 9,
        ariaLabel: "Saída validada",
        enter: () => ({ h: 0 }),
      },
      { id: "cod-lamp0", kind: "cyl", tone: "ok", steps: 24, bevel: 0.5, knurl: 12, glow: true, enter: sinkTo(BZ) },
      { id: "cod-lamp1", kind: "cyl", tone: "ok", steps: 24, bevel: 0.5, knurl: 12, glow: true, enter: sinkTo(BZ) },
    );
  }

  // Peças do passo final (Micro-Check + +10 XP + Selo)
  for (let k = 0; k < 4; k++) {
    parts.push({
      id: `chk-coin${k}`,
      kind: "cyl",
      tone: k === 3 ? "ok" : "brand",
      steps: 40,
      bevel: 0.8,
      knurl: 28,
      hatch: k % 2 === 1,
      glow: k === 3,
      label: k === 2 ? "XP" : k === 3 ? "+10" : undefined,
      labelSize: 10,
      ariaLabel: "Bônus +10 XP",
      spring: BOUNCY,
      enter: (p) => ({ z: p.z + 75 }),
    });
  }
  parts.push(
    {
      id: "chk-stand",
      kind: "slab",
      tone: "base",
      r: 4,
      bevel: 0.8,
      ariaLabel: "Base da Missão",
      enter: () => ({ h: 0 }),
    },
    {
      id: "chk-plate",
      kind: "slab",
      tone: "brand",
      r: 1.4,
      steps: 3,
      bevel: 0.7,
      hatch: true,
      ariaLabel: "Placa da Missão",
      enter: (p) => ({ h: 0, z: p.z }),
    },
    {
      id: "chk-seal",
      kind: "cyl",
      tone: "ok",
      steps: 28,
      bevel: 0.6,
      knurl: 16,
      glow: true,
      spring: BOUNCY,
      ariaLabel: "Selo do Micro-Check",
      enter: (p) => ({ z: p.z + 42 }),
    },
  );

  /* ------------------------------------------------------------------ */
  /* 2. Poses, cabos (WireDef) e callouts passo a passo                 */
  /* ------------------------------------------------------------------ */
  const poses: Group[] = [];
  const callouts: CalloutDef[] = [];
  const wireMap = new Map<string, WireDef>();

  const registerWire = (id: string, points: Array<[number, number, number]>, stepIdx: number, tone: WireDef["tone"] = "brand") => {
    const existing = wireMap.get(id);
    if (existing) {
      if (!existing.steps.includes(stepIdx)) existing.steps.push(stepIdx);
    } else {
      wireMap.set(id, { id, points, steps: [stepIdx], tone });
    }
  };

  cards.forEach((card, s) => {
    const kind = cardKinds[s]!;
    const g: Group = {};

    if (kind === "compare" && card.compare) {
      g["cmp-pad-bad"] = { x: 24, y: 52, w: 108, d: 100, z: BZ, h: 7, delay: 0 };
      g["cmp-bad"] = { x: 34, y: 64, w: 88, d: 74, z: BZ + 7, h: 34, delay: 70 };
      g["cmp-bad-lamp"] = { x: 98, y: 55, w: 16, d: 16, z: BZ + 7, h: 6, delay: 160 };

      g["cmp-pad-ok"] = { x: 166, y: 48, w: 112, d: 104, z: BZ, h: 8, delay: 90 };
      g["cmp-ok"] = { x: 176, y: 60, w: 92, d: 74, z: BZ + 8, h: 58, g: 0.45, delay: 170 };
      g["cmp-ok-lamp"] = { x: 248, y: 136, w: 18, d: 18, z: BZ + 8, h: 7, g: 1, delay: 300 };

      callouts.push(
        {
          id: `cal-bad-${s}`,
          part: "cmp-bad",
          text: shorten(card.compare.avoidLabel ?? "Evite · armadilha", 24),
          tone: "danger",
          steps: [s],
          stem: 18,
        },
        {
          id: `cal-ok-${s}`,
          part: "cmp-ok",
          text: `${shorten(card.compare.preferLabel ?? "Prefira", 22)} ✓`,
          tone: "ok",
          steps: [s],
          stem: 22,
        },
      );
    } else if (kind === "flow" && card.flowSteps) {
      const { n, gap, sw, startX } = getFlowMetrics(card.flowSteps.length);
      g["flw-rail"] = { x: 16, y: 60, w: 268, d: 88, z: BZ, h: 6, delay: 0 };

      for (let k = 0; k < n; k++) {
        const sx = startX + k * (sw + gap);
        const sh = 24 + k * 9;
        g[`flw-st${k}`] = {
          x: sx,
          y: 72,
          w: sw,
          d: 62,
          z: BZ + 6,
          h: sh,
          g: k === n - 1 ? 0.55 : 0,
          delay: 70 + k * 105,
        };
        g[`flw-led${k}`] = {
          x: sx + sw - 16,
          y: 78,
          w: 10,
          d: 10,
          z: BZ + 6 + sh,
          h: 3.5,
          g: 1,
          delay: 220 + k * 115,
        };

        if (k < n - 1) {
          const nextSx = startX + (k + 1) * (sw + gap);
          registerWire(
            `w-flw-${n}-${k}`,
            [
              [sx + sw / 2, 134, BZ + 6.4],
              [sx + sw / 2, 156, BZ + 0.8],
              [nextSx + sw / 2, 156, BZ + 0.8],
              [nextSx + sw / 2, 134, BZ + 6.4],
            ],
            s,
            k === n - 2 ? "ok" : "brand",
          );
        }
      }

      const firstStep = card.flowSteps[0]!;
      const lastStep = card.flowSteps[Math.min(n - 1, card.flowSteps.length - 1)] ?? firstStep;
      callouts.push(
        {
          id: `cal-flw0-${s}`,
          part: "flw-st0",
          text: `01 · ${shorten(firstStep.badge ?? firstStep.title, 20)}`,
          tone: "brand",
          steps: [s],
          stem: 18,
        },
        {
          id: `cal-flwlast-${s}`,
          part: `flw-st${n - 1}`,
          text: `0${n} · ${shorten(lastStep.badge ?? lastStep.title, 20)} ✓`,
          tone: "ok",
          steps: [s],
          stem: 22,
        },
      );
    } else if (kind === "code" && card.codeBlock) {
      g["cod-body"] = { x: 24, y: 44, w: 148, d: 112, z: BZ, h: 22, delay: 0 };
      g["cod-screen"] = { x: 34, y: 54, w: 104, d: 92, z: BZ + 22, h: 1.4, delay: 70 };
      g["cod-cart"] = { x: 146, y: 68, w: 16, d: 36, z: BZ + 22, h: 16, delay: 150 };

      CODE_LINE_WIDTHS.forEach((w, k) => {
        g[`cod-ln${k}`] = {
          x: 42,
          y: 64 + k * 15,
          w,
          d: 5,
          z: BZ + 23.4,
          h: 0.9,
          delay: 240 + k * 90,
        };
      });
      g["cod-cur"] = {
        x: 42 + CODE_LINE_WIDTHS[4]! + 4,
        y: 64 + 4 * 15,
        w: 3.5,
        d: 5,
        z: BZ + 23.4,
        h: 0.9,
        delay: 720,
      };

      g["cod-out"] = { x: 202, y: 62, w: 74, d: 76, z: BZ, h: 44, delay: 160 };
      g["cod-lamp0"] = { x: 214, y: 74, w: 16, d: 16, z: BZ + 44, h: 5, g: 1, delay: 540 };
      g["cod-lamp1"] = { x: 246, y: 74, w: 16, d: 16, z: BZ + 44, h: 5, g: 1, delay: 680 };

      registerWire(
        "w-cod-out",
        [
          [172, 100, BZ + 0.8],
          [202, 100, BZ + 0.8],
        ],
        s,
        "ok",
      );

      callouts.push(
        {
          id: `cal-cod-${s}`,
          part: "cod-screen",
          text: shorten(card.codeBlock.title, 26),
          tone: "brand",
          steps: [s],
          stem: 20,
        },
        {
          id: `cal-codout-${s}`,
          part: "cod-out",
          text: "saída validada ✓",
          tone: "ok",
          steps: [s],
          stem: 22,
        },
      );
    } else {
      const activeSlot = Math.min(s, pillarCount - 1);
      for (let i = 0; i < pillarCount; i++) {
        const xi = pillarStartX + i * (pillarW + pillarGap);
        g[`pil-ped-${i}`] = { x: xi, y: 68, w: pillarW, d: 68, z: BZ, h: 7, delay: 0 };

        if (i < activeSlot) {
          g[`pil-ok-${i}`] = {
            x: xi + 4,
            y: 72,
            w: pillarW - 8,
            d: 60,
            z: BZ + 7,
            h: 32 + Math.min(i * 4, 16),
            delay: 0,
          };
          const nextXi = pillarStartX + (i + 1) * (pillarW + pillarGap);
          registerWire(
            `w-pil-${i}`,
            [
              [xi + pillarW / 2, 136, BZ + 7],
              [xi + pillarW / 2, 154, BZ + 0.8],
              [nextXi + pillarW / 2, 154, BZ + 0.8],
              [nextXi + pillarW / 2, 136, BZ + 7],
            ],
            s,
            "ok",
          );
        } else if (i === activeSlot) {
          g[`pil-cur-${i}`] = {
            x: xi + 2,
            y: 70,
            w: pillarW - 4,
            d: 64,
            z: BZ + 7,
            h: 66,
            delay: 70,
          };
        } else {
          g[`pil-wait-${i}`] = {
            x: xi + 5,
            y: 73,
            w: pillarW - 10,
            d: 58,
            z: BZ + 7,
            h: 12,
            delay: 30 + i * 25,
          };
        }
      }

      callouts.push({
        id: `cal-pil-${s}`,
        part: `pil-cur-${activeSlot}`,
        text: `${card.badge} · ${shorten(card.title, 24)}`,
        tone: "brand",
        steps: [s],
        stem: 22,
      });

      if (activeSlot > 0) {
        callouts.push({
          id: `cal-pilok-${s}`,
          part: `pil-ok-${activeSlot - 1}`,
          text: "consolidado ✓",
          tone: "ok",
          steps: [s],
          stem: 16,
        });
      }
    }

    poses.push(g);
  });

  /* ------------------------------------------------------------------ */
  /* 3. Passo final (`lesson.cards.length`): Micro-Check + +10 XP       */
  /* ------------------------------------------------------------------ */
  const lastIdx = cards.length;
  const finalGroup: Group = {
    "chk-coin0": { x: 42, y: 78, w: 48, d: 48, z: BZ, h: 6.4, delay: 60 },
    "chk-coin1": { x: 42, y: 78, w: 48, d: 48, z: BZ + 7.2, h: 6.4, delay: 150 },
    "chk-coin2": { x: 42, y: 78, w: 48, d: 48, z: BZ + 14.4, h: 6.4, delay: 240 },
    "chk-stand": { x: 140, y: 58, w: 126, d: 48, z: BZ, h: 9, delay: 90 },
    "chk-plate": { x: 152, y: 72, w: 102, d: 7, z: BZ + 9, h: 70, delay: 190 },
    "chk-seal": checkPassed
      ? { x: 226, y: 84, w: 26, d: 26, z: BZ + 9, h: 10, g: 1, delay: 80 }
      : { x: 228, y: 86, w: 22, d: 22, z: BZ + 9, h: 4, g: 0, delay: 320 },
  };

  if (checkPassed) {
    finalGroup["chk-coin3"] = {
      x: 42,
      y: 78,
      w: 48,
      d: 48,
      z: BZ + 21.6,
      h: 7,
      g: 0.9,
      delay: 120,
    };
  }

  registerWire(
    "w-chk-reward",
    [
      [140, 96, BZ + 0.8],
      [90, 102, BZ + 0.8],
    ],
    lastIdx,
    "ok",
  );

  poses.push(finalGroup);

  callouts.push(
    {
      id: "cal-chk-xp",
      part: "chk-coin2",
      text: checkPassed ? "+10 XP creditado ✓" : "Recompensa · +10 XP",
      tone: checkPassed ? "ok" : "brand",
      steps: [lastIdx],
      stem: 22,
    },
    {
      id: "cal-chk-seal",
      part: "chk-seal",
      text: checkPassed ? "Missão validada ✓" : "Micro-Check da Missão",
      tone: checkPassed ? "ok" : "ink",
      steps: [lastIdx],
      stem: 24,
    },
  );

  return makeScene({
    parts,
    poses,
    callouts,
    wires: Array.from(wireMap.values()),
    fit: LIVE_FIT,
    headroom: 52,
  });
}
