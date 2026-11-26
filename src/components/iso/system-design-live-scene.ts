/**
 * Conversor dinâmico de `SystemDesignLesson` -> `Scene` isométrica viva.
 * Transforma cada nó (`SdDiagramNode`) e aresta (`SdDiagramEdge`) dos passos da aula
 * em hardware 3D sólido sobre a bancada (`BENCH`), com cabos animados e balões técnicos.
 */
import type {
  SdDiagramEdge,
  SdDiagramNode,
  SdNodeKind,
  SystemDesignLesson,
} from "@/lib/system-design-lessons";
import type { Point3 } from "./kit/iso-kit";
import {
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type CalloutDef,
  type CalloutTone,
  type DotMatrixCfg,
  type Group,
  type PartDef,
  type PartTone,
  type Scene,
  type WireDef,
} from "./kit/scene";

/* ── Catálogo físico por `SdNodeKind` ──────────────────────────────────────── */

interface NodeHardwareSpec {
  kind: "slab" | "cyl";
  w: number;
  d: number;
  h: number;
  defaultTone: PartTone;
  label: string;
  labelSize?: number;
  r?: number;
  steps?: number;
  bevel?: number;
  hatch?: boolean;
  glow?: boolean;
  knurl?: number;
  dots?: DotMatrixCfg;
}

const HARDWARE_BY_KIND: Record<SdNodeKind, NodeHardwareSpec> = {
  users: {
    kind: "slab",
    w: 36,
    d: 32,
    h: 18,
    defaultTone: "mid",
    label: "CLI",
    labelSize: 8,
    r: 3,
    steps: 4,
    bevel: 0.7,
    dots: { cols: 2, rows: 2, gap: 9 },
  },
  lb: {
    kind: "slab",
    w: 40,
    d: 38,
    h: 24,
    defaultTone: "brand",
    label: "LB",
    labelSize: 8.5,
    r: 4,
    steps: 4,
    bevel: 0.9,
    hatch: true,
    dots: { cols: 3, rows: 1, gap: 11, glow: true },
  },
  server: {
    kind: "slab",
    w: 38,
    d: 36,
    h: 44,
    defaultTone: "brand",
    label: "API",
    labelSize: 8.5,
    r: 4,
    steps: 4,
    bevel: 1.0,
    dots: { cols: 3, rows: 1, gap: 9, glow: true },
  },
  cache: {
    kind: "cyl",
    w: 34,
    d: 34,
    h: 24,
    defaultTone: "ok",
    label: "CACHE",
    labelSize: 6.5,
    steps: 32,
    bevel: 0.7,
    knurl: 18,
    glow: true,
  },
  cdn: {
    kind: "cyl",
    w: 36,
    d: 36,
    h: 22,
    defaultTone: "ok",
    label: "CDN",
    labelSize: 7.8,
    steps: 32,
    bevel: 0.7,
    knurl: 18,
    hatch: true,
    glow: true,
  },
  db: {
    kind: "cyl",
    w: 34,
    d: 34,
    h: 36,
    defaultTone: "brand",
    label: "DB",
    labelSize: 8.5,
    steps: 36,
    bevel: 0.8,
    knurl: 24,
    hatch: true,
  },
  queue: {
    kind: "slab",
    w: 44,
    d: 28,
    h: 16,
    defaultTone: "warn",
    label: "QUEUE",
    labelSize: 6.8,
    r: 3,
    steps: 4,
    bevel: 0.7,
    hatch: true,
    dots: { cols: 4, rows: 1, gap: 8.5, glow: true },
  },
  worker: {
    kind: "slab",
    w: 36,
    d: 34,
    h: 28,
    defaultTone: "brand",
    label: "WRK",
    labelSize: 8,
    r: 3.5,
    steps: 4,
    bevel: 0.8,
    dots: { cols: 2, rows: 2, gap: 10, glow: true },
  },
  limiter: {
    kind: "slab",
    w: 38,
    d: 34,
    h: 26,
    defaultTone: "ok",
    label: "LIMIT",
    labelSize: 7,
    r: 3.5,
    steps: 4,
    bevel: 0.8,
    hatch: true,
    dots: { cols: 3, rows: 1, gap: 9, glow: true },
  },
  breaker: {
    kind: "slab",
    w: 38,
    d: 34,
    h: 26,
    defaultTone: "warn",
    label: "CB",
    labelSize: 8.5,
    r: 3.5,
    steps: 4,
    bevel: 0.8,
    hatch: true,
  },
  ring: {
    kind: "cyl",
    w: 42,
    d: 42,
    h: 18,
    defaultTone: "brand",
    label: "RING",
    labelSize: 7.5,
    steps: 40,
    bevel: 0.8,
    knurl: 28,
    glow: true,
  },
  analytics: {
    kind: "slab",
    w: 38,
    d: 34,
    h: 30,
    defaultTone: "ok",
    label: "BI",
    labelSize: 8.5,
    r: 3.5,
    steps: 4,
    bevel: 0.8,
    dots: { cols: 3, rows: 2, gap: 9, glow: true },
  },
};

/* ── Limites seguros na bancada (`BENCH`: 300x210, `BZ = 10`) ──────────────── */

const MIN_X = 20;
const MAX_X = 276;
const MIN_Y = 24;
const MAX_Y = 184;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

function resolveNodeTone(node: SdDiagramNode, spec: NodeHardwareSpec): PartTone {
  const raw = (node.status ?? "") as string;
  if (
    raw === "error" ||
    raw === "down" ||
    raw === "overloaded" ||
    (typeof node.cpuPct === "number" && node.cpuPct >= 90)
  ) {
    return "danger";
  }
  if (
    raw === "warn" ||
    raw === "warning" ||
    (typeof node.cpuPct === "number" && node.cpuPct >= 82 && raw !== "ok")
  ) {
    return "warn";
  }
  if (raw === "muted") {
    return "base";
  }
  if (node.kind === "breaker" && raw === "ok") {
    return "ok";
  }
  return spec.defaultTone;
}

function resolveDimensions(node: SdDiagramNode, spec: NodeHardwareSpec) {
  const text = `${node.label} ${node.sublabel ?? ""}`;
  if (node.kind === "server" && /\bXL\b|32\s*vCPU/i.test(text)) {
    return { w: spec.w + 4, d: spec.d + 4, h: 54 };
  }
  return { w: spec.w, d: spec.d, h: spec.h };
}

function mapCenter(x2d: number, y2d: number, padW: number, padD: number): [number, number] {
  const nx = clamp((x2d - 80) / (705 - 80), 0, 1);
  const ny = clamp((y2d - 55) / (305 - 55), 0, 1);
  const rawCx = 46 + nx * (250 - 46);
  const rawCy = 44 + ny * (164 - 44);
  return [
    clamp(rawCx, MIN_X + padW / 2, MAX_X - padW / 2),
    clamp(rawCy, MIN_Y + padD / 2, MAX_Y - padD / 2),
  ];
}

interface PlacedNode {
  node: SdDiagramNode;
  spec: NodeHardwareSpec;
  tone: PartTone;
  partId: string;
  padId: string;
  cx: number;
  cy: number;
  w: number;
  d: number;
  h: number;
  padW: number;
  padD: number;
}

/** Separa suavemente peças caso dois nós fiquem muito próximos no mesmo passo. */
function relaxStepPositions(items: PlacedNode[]): void {
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i]!;
        const b = items[j]!;
        const minDx = (a.padW + b.padW) / 2 + 2;
        const minDy = (a.padD + b.padD) / 2 + 2;
        const dx = b.cx - a.cx;
        const dy = b.cy - a.cy;
        if (Math.abs(dx) < minDx && Math.abs(dy) < minDy) {
          const pushX = minDx - Math.abs(dx);
          const pushY = minDy - Math.abs(dy);
          if (pushY <= pushX) {
            const dir = dy >= 0 ? 1 : -1;
            const half = pushY / 2;
            a.cy = clamp(a.cy - dir * half, MIN_Y + a.padD / 2, MAX_Y - a.padD / 2);
            b.cy = clamp(b.cy + dir * half, MIN_Y + b.padD / 2, MAX_Y - b.padD / 2);
          } else {
            const dir = dx >= 0 ? 1 : -1;
            const half = pushX / 2;
            a.cx = clamp(a.cx - dir * half, MIN_X + a.padW / 2, MAX_X - a.padW / 2);
            b.cx = clamp(b.cx + dir * half, MIN_X + b.padW / 2, MAX_X - b.padW / 2);
          }
        }
      }
    }
  }
}

function wireToneOf(edge: SdDiagramEdge): CalloutTone {
  switch (edge.packet) {
    case "error":
      return "danger";
    case "response":
      return "ok";
    case "miss":
      return "warn";
    case "sync":
      return "ink";
    case "async":
    case "request":
    default:
      return "brand";
  }
}

function wirePointsBetween(a: PlacedNode, b: PlacedNode): Point3[] {
  const wz = BZ + 0.8;
  const x1 = round1(a.cx);
  const y1 = round1(a.cy);
  const x2 = round1(b.cx);
  const y2 = round1(b.cy);
  if (Math.abs(x1 - x2) < 6 || Math.abs(y1 - y2) < 6) {
    return [
      [x1, y1, wz],
      [x2, y2, wz],
    ];
  }
  const midX = round1((x1 + x2) / 2);
  return [
    [x1, y1, wz],
    [midX, y1, wz],
    [midX, y2, wz],
    [x2, y2, wz],
  ];
}

function calloutToneOf(tone: PartTone): CalloutTone {
  if (tone === "danger") return "danger";
  if (tone === "warn") return "warn";
  if (tone === "ok") return "ok";
  if (tone === "mid" || tone === "base" || tone === "ink") return "ink";
  return "brand";
}

function trimText(raw: string, maxLen = 25): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function buildCalloutText(node: SdDiagramNode): string {
  const baseLabel = node.label.replace(/\s+/g, " ").trim();
  if (typeof node.cpuPct === "number" && node.cpuPct >= 80) {
    const candidate = `${baseLabel} · ${node.cpuPct}% CPU`;
    if (candidate.length <= 25) return candidate;
  }
  if (node.sublabel) {
    const candidate = `${baseLabel} · ${node.sublabel}`;
    if (candidate.length <= 25) return candidate;
    if (node.sublabel.length <= 25 && baseLabel.length > 14) {
      return trimText(`${node.sublabel}`);
    }
  }
  if (typeof node.cpuPct === "number") {
    const candidate = `${baseLabel} (${node.cpuPct}%)`;
    if (candidate.length <= 25) return candidate;
  }
  return trimText(baseLabel, 25);
}

function priorityOf(item: PlacedNode): number {
  let score = 0;
  if (item.node.highlight) score += 100;
  if (item.tone === "danger") score += 75;
  else if (item.tone === "warn") score += 55;
  if (typeof item.node.cpuPct === "number") score += 25;
  if (item.node.sublabel) score += 18;
  if (item.node.kind !== "users") score += 12;
  if (item.node.status === "muted") score -= 35;
  return score;
}

/* ── Construtor principal ──────────────────────────────────────────────────── */

export function createSystemDesignLessonScene(lesson: SystemDesignLesson): Scene {
  const partMap = new Map<string, PartDef>();
  const poses: Group[] = [];
  const wireBySignature = new Map<string, WireDef>();
  const callouts: CalloutDef[] = [];

  lesson.steps.forEach((step, stepIdx) => {
    const placed: PlacedNode[] = step.nodes.map((node) => {
      const spec = HARDWARE_BY_KIND[node.kind];
      const tone = resolveNodeTone(node, spec);
      const { w, d, h } = resolveDimensions(node, spec);
      const padW = w + 6;
      const padD = d + 6;
      const [cx, cy] = mapCenter(node.x, node.y, padW, padD);
      const padId = `sd-pad-${node.id}`;
      const partId = `sd-node-${node.id}-${tone}`;

      if (!partMap.has(padId)) {
        partMap.set(padId, {
          id: padId,
          kind: "slab",
          tone: "base",
          r: 3.5,
          bevel: 0.5,
          enter: () => ({ h: 0 }),
        });
      }

      if (!partMap.has(partId)) {
        partMap.set(partId, {
          id: partId,
          kind: spec.kind,
          tone,
          r: spec.r,
          steps: spec.steps,
          bevel: spec.bevel,
          hatch: spec.hatch || tone === "danger",
          glow: spec.glow,
          knurl: spec.knurl,
          dots: spec.dots,
          label: spec.label,
          labelSize: spec.labelSize,
          ariaLabel: node.sublabel ? `${node.label} (${node.sublabel})` : node.label,
          enter: sinkTo(BZ + 3),
        });
      }

      return {
        node,
        spec,
        tone,
        partId,
        padId,
        cx,
        cy,
        w,
        d,
        h,
        padW,
        padD,
      };
    });

    relaxStepPositions(placed);

    const group: Group = {};
    const placedById = new Map<string, PlacedNode>();

    placed.forEach((p, idx) => {
      placedById.set(p.node.id, p);
      const padX = round1(clamp(p.cx - p.padW / 2, MIN_X, MAX_X - p.padW));
      const padY = round1(clamp(p.cy - p.padD / 2, MIN_Y, MAX_Y - p.padD));
      const partX = round1(clamp(p.cx - p.w / 2, MIN_X, MAX_X - p.w));
      const partY = round1(clamp(p.cy - p.d / 2, MIN_Y, MAX_Y - p.d));
      const muted = p.node.status === "muted";
      const glowLevel =
        p.spec.glow && !muted && p.tone !== "danger" ? 0.42 : 0;

      group[p.padId] = {
        x: padX,
        y: padY,
        w: p.padW,
        d: p.padD,
        z: BZ,
        h: 3,
        o: muted ? 0.65 : 1,
        delay: idx * 35,
      };

      group[p.partId] = {
        x: partX,
        y: partY,
        w: p.w,
        d: p.d,
        z: BZ + 3,
        h: muted ? Math.max(14, Math.round(p.h * 0.72)) : p.h,
        o: muted ? 0.72 : 1,
        g: glowLevel,
        delay: 45 + idx * 45,
      };
    });

    poses.push(group);

    /* Cabos animados das arestas deste passo */
    step.edges.forEach((edge, edgeIdx) => {
      const from = placedById.get(edge.from);
      const to = placedById.get(edge.to);
      if (!from || !to) return;
      const pts = wirePointsBetween(from, to);
      const wTone = wireToneOf(edge);
      const sig = `${edge.from}->${edge.to}:${wTone}:${pts.map((q) => q.join(",")).join("|")}`;
      const existing = wireBySignature.get(sig);
      if (existing) {
        if (!existing.steps.includes(stepIdx)) existing.steps.push(stepIdx);
      } else {
        wireBySignature.set(sig, {
          id: `sd-w-${stepIdx}-${edgeIdx}-${edge.from}-${edge.to}`,
          points: pts,
          steps: [stepIdx],
          tone: wTone,
        });
      }
    });

    /* Até 3 balões bem espaçados em projeção isométrica (x - y) */
    const ranked = [...placed].sort((a, b) => priorityOf(b) - priorityOf(a));
    const chosen: PlacedNode[] = [];
    for (const cand of ranked) {
      if (chosen.length >= 3) break;
      const isoX = cand.cx - cand.cy;
      const tooClose = chosen.some((other) => Math.abs(isoX - (other.cx - other.cy)) < 46);
      if (!tooClose) {
        chosen.push(cand);
      }
    }
    if (chosen.length === 0 && ranked[0]) {
      chosen.push(ranked[0]);
    }

    chosen.forEach((item, cIdx) => {
      callouts.push({
        id: `sd-c-${stepIdx}-${cIdx}-${item.node.id}`,
        part: item.partId,
        text: buildCalloutText(item.node),
        tone: calloutToneOf(item.tone),
        steps: [stepIdx],
        stem: cIdx === 1 ? 30 : 21,
      });
    });
  });

  return makeScene({
    parts: Array.from(partMap.values()),
    poses,
    wires: Array.from(wireBySignature.values()),
    callouts,
    fit: LIVE_FIT,
    headroom: 54,
  });
}
