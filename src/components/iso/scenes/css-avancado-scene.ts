import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type CalloutDef,
  type Group,
  type PartDef,
  type TrackBenchSpec,
  type WireDef,
} from "./types";

const CSS_AVANCADO_PARTS: PartDef[] = [
  /* ── Passo 0: Revisão Base HTML Semântico + Motor CSS Lado a Lado ────── */
  { id: "html-root", kind: "slab", tone: "ink", r: 6, bevel: 0.8, ariaLabel: "Árvore DOM HTML semântica", enter: () => ({ h: 0 }) },
  { id: "html-hdr", kind: "slab", tone: "base", r: 3, bevel: 0.7, label: "<HEADER>", labelSize: 7.5, ariaLabel: "Elemento semântico header", bias: 1, enter: sinkTo(BZ) },
  { id: "html-art", kind: "slab", tone: "mid", r: 3, bevel: 0.7, hatch: true, label: "<ARTICLE>", labelSize: 7.5, ariaLabel: "Elemento semântico article", bias: 1, enter: sinkTo(BZ) },
  { id: "html-data", kind: "slab", tone: "brand", r: 3, bevel: 0.8, glow: true, label: "DATA-*", labelSize: 8, ariaLabel: "Atributo data-* para estado e seletores", spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 20 }) },
  { id: "css-eng", kind: "slab", tone: "ink", r: 6, bevel: 0.8, ariaLabel: "Motor de regras CSS", enter: () => ({ h: 0 }) },
  { id: "css-spec", kind: "slab", tone: "brand", r: 3, bevel: 0.8, hatch: true, label: "SPEC", labelSize: 8.5, ariaLabel: "Cálculo de especificidade e cascata", bias: 1, enter: sinkTo(BZ) },
  { id: "css-bbox", kind: "slab", tone: "ok", r: 3, bevel: 0.9, glow: true, label: "B-BOX", labelSize: 8.5, ariaLabel: "Box Model com border-box", spring: BOUNCY, bias: 2, enter: sinkTo(BZ) },
  { id: "css-pos", kind: "slab", tone: "screen", r: 3, steps: 4, label: "POS", labelSize: 8.5, ariaLabel: "Posicionamento e unidades fluidas", bias: 1, enter: sinkTo(BZ) },

  /* ── Passo 1: Box-shadow multi-camada & propriedades lógicas ────────── */
  { id: "sh-umbra", kind: "slab", tone: "ink", r: 8, bevel: 0.6, ariaLabel: "Sombra ambiente ampla", enter: () => ({ h: 0 }) },
  { id: "sh-penumbra", kind: "slab", tone: "mid", r: 6, bevel: 0.7, ariaLabel: "Sombra intermediária", bias: 1, enter: sinkTo(BZ) },
  { id: "sh-key", kind: "slab", tone: "brand", r: 5, bevel: 0.9, hatch: true, label: "SHADOW X3", labelSize: 8, ariaLabel: "Card elevado com box-shadow composto", spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 24 }) },
  { id: "log-base", kind: "slab", tone: "base", r: 5, bevel: 0.8, ariaLabel: "Bloco de propriedades lógicas", enter: () => ({ h: 0 }) },
  { id: "log-inl-l", kind: "slab", tone: "ok", r: 2, bevel: 0.5, ariaLabel: "padding-inline-start", bias: 1, enter: sinkTo(BZ) },
  { id: "log-core", kind: "slab", tone: "screen", r: 2.5, steps: 4, label: "INLINE", labelSize: 8, ariaLabel: "Eixo lógico inline", bias: 1, enter: sinkTo(BZ) },
  { id: "log-inl-r", kind: "slab", tone: "ok", r: 2, bevel: 0.5, ariaLabel: "padding-inline-end", bias: 1, enter: sinkTo(BZ) },

  /* ── Passo 1: Degraus de @layer + card reativo :has() ───────────────── */
  { id: "lay-reset", kind: "slab", tone: "base", r: 3, bevel: 0.7, label: "RESET", labelSize: 7.5, ariaLabel: "Camada @layer reset", enter: () => ({ h: 0 }) },
  { id: "lay-base", kind: "slab", tone: "mid", r: 3, bevel: 0.8, label: "BASE", labelSize: 7.5, ariaLabel: "Camada @layer base", enter: () => ({ h: 0 }) },
  { id: "lay-comp", kind: "slab", tone: "brand", r: 3, bevel: 0.9, hatch: true, label: "COMP", labelSize: 7.5, ariaLabel: "Camada @layer components", enter: () => ({ h: 0 }) },
  { id: "has-parent", kind: "slab", tone: "ok", r: 6, bevel: 0.9, glow: true, label: ":HAS()", labelSize: 8.5, ariaLabel: "Card pai reagindo com :has()", enter: () => ({ h: 0 }) },
  { id: "has-child", kind: "cyl", tone: "brand", steps: 28, bevel: 0.6, knurl: 18, glow: true, label: "ON", labelSize: 8, ariaLabel: "Filho ativo inspecionado por :has()", spring: BOUNCY, bias: 1, enter: (p) => ({ z: p.z + 24 }) },

  /* ── Passo 2: Palco 3D perspective + translateZ + clip-path ─────────── */
  { id: "st3d-stage", kind: "slab", tone: "ink", r: 6, bevel: 0.9, label: "PERSPECTIVE", labelSize: 7.5, ariaLabel: "Palco 3D com perspective", enter: () => ({ h: 0 }) },
  { id: "st3d-back", kind: "slab", tone: "base", r: 4, bevel: 0.6, ariaLabel: "Plano de fundo Z=0", bias: 1, enter: sinkTo(BZ) },
  { id: "st3d-mid", kind: "slab", tone: "mid", r: 4, bevel: 0.7, hatch: true, label: "Z +24PX", labelSize: 8, ariaLabel: "Plano intermediário translateZ", bias: 2, enter: (p) => ({ z: p.z - 14 }) },
  { id: "st3d-front", kind: "slab", tone: "brand", r: 3.5, bevel: 0.9, glow: true, label: "Z +52PX", labelSize: 8, ariaLabel: "Elemento frontal em translateZ", spring: BOUNCY, bias: 3, enter: (p) => ({ z: p.z - 28 }) },
  { id: "clip-prism", kind: "slab", tone: "ok", r: 14, steps: 1, bevel: 0.8, hatch: true, label: "CLIP-PATH", labelSize: 7.5, ariaLabel: "Bloco chanfrado com clip-path", enter: () => ({ h: 0 }) },

  /* ── Passo 3: Trilho GPU 60fps vs Reflow + acordeão 0fr → 1fr ───────── */
  { id: "gpu-rail", kind: "slab", tone: "ink", r: 4, bevel: 0.7, label: "COMPOSITOR", labelSize: 7.5, ariaLabel: "Trilho da compositor thread GPU", enter: () => ({ h: 0 }) },
  { id: "gpu-puck", kind: "slab", tone: "ok", r: 3, bevel: 0.7, hatch: true, glow: true, label: "60FPS", labelSize: 8, ariaLabel: "Bloco fluido em transform e opacity", bias: 1, enter: (p) => ({ x: p.x - 68 }) },
  { id: "cpu-rail", kind: "slab", tone: "base", r: 4, bevel: 0.7, ariaLabel: "Trilho com reflow de layout", enter: () => ({ h: 0 }) },
  { id: "cpu-block", kind: "slab", tone: "warn", r: 2.5, bevel: 0.6, label: "REFLOW", labelSize: 7.5, ariaLabel: "Animação custosa de layout", bias: 1, enter: sinkTo(BZ) },
  { id: "acc-head", kind: "slab", tone: "brand", r: 3, bevel: 0.8, label: "0FR→1FR", labelSize: 8, ariaLabel: "Gatilho de acordeão CSS Grid", enter: () => ({ h: 0 }) },
  { id: "acc-body", kind: "slab", tone: "screen", r: 3, steps: 4, label: "OPEN", labelSize: 8, dots: { cols: 2, rows: 3, gap: 16 }, ariaLabel: "Corpo do acordeão aberto em 1fr", enter: () => ({ d: 0, h: 0 }) },

  /* ── Passo 4: Scroll-driven timeline + blocos escalonados (--i) ─────── */
  { id: "scr-track", kind: "slab", tone: "ink", r: 4, bevel: 0.7, ariaLabel: "Barra de timeline de rolagem", enter: () => ({ h: 0 }) },
  { id: "scr-prog", kind: "slab", tone: "brand", r: 2, bevel: 0.5, glow: true, label: "SCROLL()", labelSize: 7.5, ariaLabel: "Progresso sincronizado ao scroll", bias: 1, enter: () => ({ w: 0 }) },
  { id: "stg-0", kind: "slab", tone: "mid", r: 3, bevel: 0.7, label: "--I:0", labelSize: 8, ariaLabel: "Bloco escalonado índice 0", enter: () => ({ h: 0 }) },
  { id: "stg-1", kind: "slab", tone: "brand", r: 3, bevel: 0.8, label: "--I:1", labelSize: 8, ariaLabel: "Bloco escalonado índice 1", enter: () => ({ h: 0 }) },
  { id: "stg-2", kind: "slab", tone: "brand", r: 3, bevel: 0.8, hatch: true, label: "--I:2", labelSize: 8, ariaLabel: "Bloco escalonado índice 2", enter: () => ({ h: 0 }) },
  { id: "stg-3", kind: "slab", tone: "ok", r: 3, bevel: 0.9, hatch: true, glow: true, label: "--I:3", labelSize: 8, ariaLabel: "Bloco escalonado índice 3", enter: () => ({ h: 0 }) },

  /* ── Passo 5: Dois @container de larguras distintas na mesma bancada ── */
  { id: "cq-narrow", kind: "slab", tone: "base", r: 5, bevel: 0.8, label: "< 320PX", labelSize: 7.5, ariaLabel: "Container estreito empilhado", enter: () => ({ h: 0 }) },
  { id: "cq-n-media", kind: "slab", tone: "brand", r: 2.5, bevel: 0.6, label: "IMG", labelSize: 8, ariaLabel: "Mídia empilhada no container estreito", bias: 1, enter: sinkTo(BZ) },
  { id: "cq-n-body", kind: "slab", tone: "screen", r: 2.5, steps: 4, label: "STACK", labelSize: 7.5, ariaLabel: "Texto empilhado em 1 coluna", bias: 1, enter: sinkTo(BZ) },
  { id: "cq-wide", kind: "slab", tone: "ink", r: 5, bevel: 0.9, label: "≥ 480PX", labelSize: 8, ariaLabel: "Container largo lado a lado", enter: () => ({ h: 0 }) },
  { id: "cq-w-media", kind: "slab", tone: "brand", r: 3, bevel: 0.7, hatch: true, label: "IMG", labelSize: 8.5, ariaLabel: "Mídia lateral no container largo", bias: 1, enter: sinkTo(BZ) },
  { id: "cq-w-body", kind: "slab", tone: "ok", r: 3, bevel: 0.7, label: "ROW 2COL", labelSize: 7.5, ariaLabel: "Conteúdo em 2 colunas via @container", bias: 1, enter: sinkTo(BZ) },
];

const step0HtmlCssBase = (): Group => ({
  "html-root": { x: 22, y: 32, w: 104, d: 144, z: BZ, h: 6, delay: 0 },
  "html-hdr": { x: 32, y: 42, w: 84, d: 34, z: BZ + 6, h: 12, delay: 80 },
  "html-art": { x: 32, y: 84, w: 84, d: 44, z: BZ + 6, h: 14, delay: 140 },
  "html-data": { x: 32, y: 136, w: 84, d: 30, z: BZ + 6, h: 12, g: 1, delay: 210 },
  "css-eng": { x: 168, y: 32, w: 110, d: 144, z: BZ, h: 6, delay: 40 },
  "css-spec": { x: 178, y: 42, w: 90, d: 34, z: BZ + 6, h: 14, delay: 120 },
  "css-bbox": { x: 178, y: 84, w: 90, d: 44, z: BZ + 6, h: 16, g: 1, delay: 180 },
  "css-pos": { x: 178, y: 136, w: 90, d: 30, z: BZ + 6, h: 12, delay: 250 },
});

const step0LayersLogical = (): Group => ({
  "sh-umbra": { x: 26, y: 36, w: 128, d: 136, z: BZ, h: 4, delay: 0 },
  "sh-penumbra": { x: 38, y: 48, w: 104, d: 112, z: BZ + 8, h: 5, delay: 90 },
  "sh-key": { x: 50, y: 60, w: 80, d: 88, z: BZ + 18, h: 14, delay: 200 },
  "log-base": { x: 170, y: 42, w: 106, d: 124, z: BZ, h: 8, delay: 60 },
  "log-inl-l": { x: 178, y: 54, w: 16, d: 100, z: BZ + 8, h: 10, delay: 160 },
  "log-core": { x: 200, y: 54, w: 46, d: 100, z: BZ + 8, h: 14, delay: 220 },
  "log-inl-r": { x: 252, y: 54, w: 16, d: 100, z: BZ + 8, h: 10, delay: 270 },
});

const step1CascadeHas = (): Group => ({
  "lay-reset": { x: 24, y: 40, w: 38, d: 126, z: BZ, h: 12, delay: 0 },
  "lay-base": { x: 68, y: 40, w: 38, d: 126, z: BZ, h: 24, delay: 90 },
  "lay-comp": { x: 112, y: 40, w: 38, d: 126, z: BZ, h: 38, delay: 180 },
  "has-parent": { x: 168, y: 42, w: 108, d: 122, z: BZ, h: 14, g: 1, delays: { g: 340 }, delay: 110 },
  "has-child": { x: 204, y: 86, w: 36, d: 36, z: BZ + 14, h: 12, g: 1, delay: 260 },
});

const step2PerspectiveClip = (): Group => ({
  "st3d-stage": { x: 28, y: 28, w: 166, d: 154, z: BZ, h: 6, delay: 0 },
  "st3d-back": { x: 46, y: 46, w: 130, d: 118, z: BZ + 8, h: 6, delay: 80 },
  "st3d-mid": { x: 62, y: 62, w: 98, d: 86, z: BZ + 26, h: 8, delay: 180 },
  "st3d-front": { x: 80, y: 80, w: 62, d: 50, z: BZ + 48, h: 12, g: 1, delay: 290 },
  "clip-prism": { x: 210, y: 62, w: 64, d: 86, z: BZ, h: 26, delay: 220 },
});

const step3GpuCurves = (): Group => ({
  "gpu-rail": { x: 24, y: 34, w: 152, d: 62, z: BZ, h: 7, delay: 0 },
  "gpu-puck": { x: 118, y: 45, w: 46, d: 40, z: BZ + 7, h: 14, g: 1, delay: 140 },
  "cpu-rail": { x: 24, y: 112, w: 152, d: 58, z: BZ, h: 7, delay: 60 },
  "cpu-block": { x: 36, y: 123, w: 54, d: 36, z: BZ + 7, h: 12, delay: 180 },
  "acc-head": { x: 192, y: 34, w: 84, d: 36, z: BZ, h: 16, delay: 100 },
  "acc-body": { x: 192, y: 76, w: 84, d: 94, z: BZ, h: 12, delay: 250 },
});

const step4ScrollMotion = (): Group => ({
  "scr-track": { x: 26, y: 28, w: 248, d: 26, z: BZ, h: 8, delay: 0 },
  "scr-prog": { x: 32, y: 32, w: 176, d: 18, z: BZ + 8, h: 6, g: 1, delay: 120 },
  "stg-0": { x: 28, y: 80, w: 54, d: 92, z: BZ, h: 16, delay: 140 },
  "stg-1": { x: 92, y: 80, w: 54, d: 92, z: BZ, h: 26, delay: 210 },
  "stg-2": { x: 156, y: 80, w: 54, d: 92, z: BZ, h: 38, delay: 280 },
  "stg-3": { x: 220, y: 80, w: 54, d: 92, z: BZ, h: 50, g: 1, delay: 350 },
});

const step5ContainerQueries = (): Group => ({
  "cq-narrow": { x: 24, y: 30, w: 86, d: 152, z: BZ, h: 7, delay: 0 },
  "cq-n-media": { x: 34, y: 44, w: 66, d: 52, z: BZ + 7, h: 12, delay: 110 },
  "cq-n-body": { x: 34, y: 104, w: 66, d: 64, z: BZ + 7, h: 10, delay: 180 },
  "cq-wide": { x: 126, y: 30, w: 152, d: 152, z: BZ, h: 7, delay: 60 },
  "cq-w-media": { x: 138, y: 48, w: 58, d: 116, z: BZ + 7, h: 14, delay: 210 },
  "cq-w-body": { x: 204, y: 48, w: 62, d: 116, z: BZ + 7, h: 14, delay: 280 },
});

const CSS_AVANCADO_WIRES: WireDef[] = [
  {
    id: "w-html-spec",
    points: [
      [126, 59, BZ + 0.6],
      [168, 59, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "w-html-bbox",
    points: [
      [126, 106, BZ + 0.6],
      [168, 106, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-html-pos",
    points: [
      [126, 151, BZ + 0.6],
      [168, 151, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "w-layer-has",
    points: [
      [150, 103, BZ + 0.6],
      [168, 103, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-scroll-stg",
    points: [
      [120, 54, BZ + 0.6],
      [120, 80, BZ + 0.6],
    ],
    steps: [5],
    tone: "brand",
  },
];

const CSS_AVANCADO_CALLOUTS: CalloutDef[] = [
  /* Passo 0 */
  { id: "ca-0a", part: "html-hdr", text: "HTML semântico + data-*", tone: "ink", steps: [0] },
  { id: "ca-0b", part: "css-spec", text: "especificidade (0,2,1)", tone: "brand", steps: [0], stem: 24 },
  { id: "ca-0c", part: "css-bbox", text: "box-sizing: border-box", tone: "ok", steps: [0] },

  /* Passo 1 */
  { id: "ca-1a", part: "sh-key", text: "box-shadow em 3 camadas", tone: "brand", steps: [1], stem: 24 },
  { id: "ca-1b", part: "log-inl-l", text: "padding-inline lógico", tone: "ok", steps: [1] },
  { id: "ca-1c", part: "sh-umbra", text: "sombra difusa + contato", tone: "ink", steps: [1] },

  /* Passo 2 */
  { id: "ca-2a", part: "lay-comp", text: "@layer · ordem explícita", tone: "brand", steps: [2], stem: 24 },
  { id: "ca-2b", part: "has-parent", text: ".card:has(:checked) reage", tone: "ok", steps: [2] },
  { id: "ca-2c", part: "lay-reset", text: "reset sem !important", tone: "ink", steps: [2] },

  /* Passo 3 */
  { id: "ca-3a", part: "st3d-stage", text: "perspective + preserve-3d", tone: "ink", steps: [3] },
  { id: "ca-3b", part: "st3d-front", text: "translateZ(52px) em 3D", tone: "brand", steps: [3], stem: 24 },
  { id: "ca-3c", part: "clip-prism", text: "clip-path geométrico", tone: "ok", steps: [3] },

  /* Passo 4 */
  { id: "ca-4a", part: "gpu-puck", text: "transform + opacity 60fps", tone: "ok", steps: [4], stem: 22 },
  { id: "ca-4b", part: "cpu-block", text: "top/width gera reflow", tone: "warn", steps: [4] },
  { id: "ca-4c", part: "acc-head", text: "grid-rows: 0fr → 1fr", tone: "brand", steps: [4] },

  /* Passo 5 */
  { id: "ca-5a", part: "scr-prog", text: "animation-timeline:scroll", tone: "brand", steps: [5] },
  { id: "ca-5b", part: "stg-3", text: "stagger com var(--i)", tone: "ok", steps: [5], stem: 24 },
  { id: "ca-5c", part: "stg-0", text: "prefers-reduced-motion", tone: "ink", steps: [5] },

  /* Passo 6 */
  { id: "ca-6a", part: "cq-narrow", text: "estreito · empilha 1 col", tone: "ink", steps: [6] },
  { id: "ca-6b", part: "cq-w-body", text: "@container largo · 2 cols", tone: "ok", steps: [6], stem: 24 },
  { id: "ca-6c", part: "cq-w-media", text: "mesmo card, 2 layouts", tone: "brand", steps: [6] },
];

export const CSS_AVANCADO_BENCH: TrackBenchSpec = {
  slug: "css-avancado",
  benchTitle: "Estúdio CSS Moderno · Cascata, 3D & GPU 60fps",
  benchSubtitle: "Bancada óptica para inspecionar camadas @layer, seletor :has(), perspectiva translateZ, compositor GPU e @container",
  scene: makeScene({
    parts: CSS_AVANCADO_PARTS,
    poses: [
      step0HtmlCssBase(),
      step0LayersLogical(),
      step1CascadeHas(),
      step2PerspectiveClip(),
      step3GpuCurves(),
      step4ScrollMotion(),
      step5ContainerQueries(),
    ],
    wires: CSS_AVANCADO_WIRES,
    callouts: CSS_AVANCADO_CALLOUTS,
    fit: LIVE_FIT,
    headroom: 52,
  }),
  steps: [
    {
      topicId: "revisao-fundamentos-html-css",
      tag: "HTML + CSS",
      title: "Árvore HTML semântica conectada ao motor CSS",
      text: "À esquerda, a estrutura HTML (<header>, <article>, atributos data-*) fornece os ganchos semânticos. Cabos animados ligam cada nó ao motor CSS à direita: cálculo de especificidade (SPEC), Box Model previsível com border-box (B-BOX) e posicionamento/unidades (POS).",
      note: "Sem HTML semântico e box-sizing: border-box na base, seletores e layouts avançados viram remendos frágeis.",
      changes: [
        ["+", "Árvore HTML semântica (<header>, <article>, data-*) à esquerda"],
        ["+", "Cabos ligando nós HTML aos módulos SPEC, B-BOX e POS do CSS"],
      ],
      code: `<article class="card" data-state="active">\n  <header class="card__hd">...</header>\n</article>\n/* .card[data-state="active"] -> (0,2,0) · box-sizing: border-box */`,
    },
    {
      topicId: "shorthands-compostas",
      tag: "Camadas",
      title: "Sombras multi-layer realistas e eixos lógicos",
      text: "À esquerda, três placas de sombra (contato nítido, penumbra média e difusão ampla) sustentam o card com profundidade natural. À direita, padding-inline adapta início e fim automaticamente ao idioma e direção do texto.",
      note: "Sombras únicas duras parecem artificiais; empilhar 2 a 3 camadas de baixa opacidade imita luz física real.",
      changes: [
        ["+", "Pilha de 3 camadas de box-shadow sob a superfície elevada"],
        ["+", "Guias laterais de padding-inline substituindo left/right fixos"],
      ],
      code: `.card {\n  padding-inline: 24px;\n  box-shadow: 0 1px 2px #0002, 0 8px 20px -4px #0003;\n}`,
    },
    {
      topicId: "nesting-seletores-cascata",
      tag: ":has & @layer",
      title: "Cascata domada com @layer e pai reativo com :has()",
      text: "Os degraus @layer ordenam reset, base e components por prioridade arquitetural — vencendo guerras de especificidade sem !important. Ao lado, o card pai acende sozinho ao detectar o estado do filho com :has(:checked).",
      note: "A ordem declarada em @layer reset, base, components define quem vence, mesmo que o reset tenha um seletor mais longo.",
      changes: [
        ["+", "Escada física @layer reset → base → components"],
        ["+", "Card pai iluminado ao inspecionar o filho ativo via :has()"],
      ],
      code: `@layer reset, base, components;\n.card:has(input:checked) {\n  border-color: var(--brand);\n}`,
    },
    {
      topicId: "transformacoes-3d-recortes",
      tag: "3D & Clip",
      title: "Palco com perspective real, translateZ e clip-path",
      text: "Com perspective ativa no palco pai e transform-style: preserve-3d, os planos descolam fisicamente no eixo Z (0px, +24px, +52px). Ao lado, clip-path esculpe chanfros geométricos direto na placa sem imagens auxiliares.",
      note: "Sem perspective no ancestral, translateZ não produz paralaxe nem escala aparente no navegador.",
      changes: [
        ["+", "Palco 3D separando fundo, card médio e destaque em translateZ"],
        ["+", "Prisma chanfrado recortado via clip-path"],
      ],
      code: `.stage { perspective: 900px; transform-style: preserve-3d; }\n.hero { transform: translateZ(52px); }`,
    },
    {
      topicId: "transicoes-microinteracoes",
      tag: "Curvas GPU",
      title: "Compositor GPU a 60fps e acordeão com 0fr → 1fr",
      text: "No trilho superior, animar transform e opacity desliza suave direto na compositor thread da GPU. Já animar width ou top trava no trilho de reflow. À direita, grid-template-rows: 0fr → 1fr abre gavetas de altura variável sem JS.",
      note: "Curvas cubic-bezier(.32, .72, 0, 1) desaceleram com precisão mecânica sem rebote exagerado.",
      changes: [
        ["+", "Comparativo entre trilho GPU (60fps) e bloqueio de reflow"],
        ["+", "Acordeão animando altura automática com 0fr → 1fr"],
      ],
      code: `.drawer { display: grid; grid-template-rows: 0fr; transition: .28s cubic-bezier(.32,.72,0,1); }\n.drawer[data-open] { grid-template-rows: 1fr; }`,
    },
    {
      topicId: "animacoes-keyframes-scroll",
      tag: "Scroll Motion",
      title: "Scroll-driven animations e coreografia escalonada",
      text: "A barra superior lê o progresso da rolagem nativa com animation-timeline: scroll() — zero listeners de scroll na thread principal. Abaixo, quatro blocos entram em onda calculando o atraso com var(--i).",
      note: "Sempre envolva animações amplas em @media (prefers-reduced-motion: no-preference) para respeitar o conforto vestibular.",
      changes: [
        ["+", "Barra de progresso dirigida por animation-timeline: scroll()"],
        ["+", "Onda escalonada de blocos com índice CSS var(--i)"],
      ],
      code: `.progress { animation: grow linear; animation-timeline: scroll(); }\n.item { animation-delay: calc(var(--i) * 80ms); }`,
    },
    {
      topicId: "responsividade-moderna-projetos",
      tag: "@container",
      title: "O mesmo componente em dois @container na mesma tela",
      text: "Media queries só enxergam a janela inteira; @container enxerga o espaço real onde o card mora. Na mesma bancada, o card empilha em 1 coluna dentro da barra estreita e abre em 2 colunas dentro da área principal.",
      note: "Com container-type: inline-size, componentes tornam-se verdadeiramente portáteis entre sidebar, modal e vitrine.",
      changes: [
        ["+", "Container estreito (< 320px) empilhando imagem e texto"],
        ["+", "Container largo (≥ 480px) dispondo o mesmo card lado a lado"],
      ],
      code: `.slot { container-type: inline-size; }\n@container (min-width: 480px) {\n  .card { grid-template-columns: 180px 1fr; }\n}`,
    },
  ],
  partToStep: {
    "html-root": 0,
    "html-hdr": 0,
    "html-art": 0,
    "html-data": 0,
    "css-eng": 0,
    "css-spec": 0,
    "css-bbox": 0,
    "css-pos": 0,
    "sh-umbra": 1,
    "sh-penumbra": 1,
    "sh-key": 1,
    "log-base": 1,
    "log-inl-l": 1,
    "log-core": 1,
    "log-inl-r": 1,
    "lay-reset": 2,
    "lay-base": 2,
    "lay-comp": 2,
    "has-parent": 2,
    "has-child": 2,
    "st3d-stage": 3,
    "st3d-back": 3,
    "st3d-mid": 3,
    "st3d-front": 3,
    "clip-prism": 3,
    "gpu-rail": 4,
    "gpu-puck": 4,
    "cpu-rail": 4,
    "cpu-block": 4,
    "acc-head": 4,
    "acc-body": 4,
    "scr-track": 5,
    "scr-prog": 5,
    "stg-0": 5,
    "stg-1": 5,
    "stg-2": 5,
    "stg-3": 5,
    "cq-narrow": 6,
    "cq-n-media": 6,
    "cq-n-body": 6,
    "cq-wide": 6,
    "cq-w-media": 6,
    "cq-w-body": 6,
  },
};
