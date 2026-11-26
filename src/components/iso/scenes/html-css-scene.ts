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

const HTML_CSS_PARTS: PartDef[] = [
  /* ── Passo 0 & 3: Folha base e blocos semânticos ────────────────────── */
  { id: "doc-sheet", kind: "slab", tone: "base", r: 5, bevel: 0.8, ariaLabel: "Documento HTML base", enter: () => ({ h: 0 }) },
  { id: "sem-header", kind: "slab", tone: "brand", r: 2.5, bevel: 0.6, label: "HEADER", labelSize: 8.5, ariaLabel: "Bloco header semântico", bias: 1, enter: sinkTo(BZ) },
  { id: "sem-nav", kind: "slab", tone: "mid", r: 2.5, bevel: 0.6, label: "NAV", labelSize: 8, dots: { cols: 1, rows: 3, gap: 14 }, ariaLabel: "Navegação principal nav", bias: 1, enter: sinkTo(BZ) },
  { id: "sem-main", kind: "slab", tone: "ok", r: 3, bevel: 0.8, hatch: true, label: "MAIN", labelSize: 9.5, ariaLabel: "Conteúdo principal main", bias: 1, enter: sinkTo(BZ) },
  { id: "sem-footer", kind: "slab", tone: "ink", r: 2.5, bevel: 0.6, label: "FOOTER", labelSize: 8, ariaLabel: "Rodapé semântico footer", bias: 1, enter: sinkTo(BZ) },

  /* ── Passo 1: Camadas concêntricas do Box Model ─────────────────────── */
  { id: "bm-margin", kind: "slab", tone: "warn", r: 5, bevel: 0.7, hatch: true, label: "MARGIN", labelSize: 8, ariaLabel: "Camada externa margin", enter: () => ({ h: 0 }) },
  { id: "bm-border", kind: "slab", tone: "ink", r: 4, bevel: 0.8, label: "BORDER", labelSize: 8, ariaLabel: "Camada border", bias: 1, enter: sinkTo(BZ) },
  { id: "bm-padding", kind: "slab", tone: "mid", r: 3, bevel: 0.6, label: "PADDING", labelSize: 7.5, ariaLabel: "Camada interna padding", bias: 2, enter: sinkTo(BZ) },
  { id: "bm-content", kind: "slab", tone: "brand", r: 2.5, bevel: 0.8, hatch: true, label: "CONTENT", labelSize: 8, ariaLabel: "Núcleo content", spring: BOUNCY, bias: 3, enter: (p) => ({ z: p.z + 24 }) },
  { id: "bm-gauge", kind: "slab", tone: "ok", r: 4, bevel: 0.9, label: "B-BOX", labelSize: 8.5, dots: { cols: 2, rows: 3, gap: 14, glow: true }, ariaLabel: "Calibrador border-box", enter: () => ({ h: 0 }) },

  /* ── Passo 2: Formulário + Tabela estruturada ───────────────────────── */
  { id: "form-panel", kind: "slab", tone: "base", r: 5, bevel: 0.8, ariaLabel: "Painel de formulário", enter: () => ({ h: 0 }) },
  { id: "form-in1", kind: "slab", tone: "screen", r: 2, steps: 3, label: "EMAIL", labelSize: 7.5, ariaLabel: "Campo de e-mail", bias: 1, enter: sinkTo(BZ) },
  { id: "form-in2", kind: "slab", tone: "screen", r: 2, steps: 3, label: "CARGO", labelSize: 7.5, ariaLabel: "Campo de cargo", bias: 1, enter: sinkTo(BZ) },
  { id: "form-submit", kind: "slab", tone: "ok", r: 2.5, bevel: 0.7, hatch: true, label: "SUBMIT", labelSize: 8, ariaLabel: "Botão submit", bias: 1, enter: (p) => ({ z: p.z + 18 }) },
  { id: "tbl-base", kind: "slab", tone: "ink", r: 5, bevel: 0.8, ariaLabel: "Grade de tabela semântica", enter: () => ({ h: 0 }) },
  { id: "tbl-head", kind: "slab", tone: "brand", r: 2, bevel: 0.6, label: "THEAD", labelSize: 8, ariaLabel: "Cabeçalho thead", bias: 1, enter: sinkTo(BZ) },
  { id: "tbl-r1c1", kind: "slab", tone: "mid", r: 1.5, steps: 3, bias: 1, enter: sinkTo(BZ) },
  { id: "tbl-r1c2", kind: "slab", tone: "mid", r: 1.5, steps: 3, bias: 1, enter: sinkTo(BZ) },
  { id: "tbl-r2c1", kind: "slab", tone: "mid", r: 1.5, steps: 3, bias: 1, enter: sinkTo(BZ) },
  { id: "tbl-r2c2", kind: "slab", tone: "mid", r: 1.5, steps: 3, bias: 1, enter: sinkTo(BZ) },
  { id: "tbl-r3", kind: "slab", tone: "base", r: 1.8, steps: 3, label: "TBODY", labelSize: 7.5, ariaLabel: "Corpo tbody", bias: 1, enter: sinkTo(BZ) },

  /* ── Passo 3: Mosaico Flexbox & CSS Grid 2D ─────────────────────────── */
  { id: "grid-side", kind: "slab", tone: "ink", r: 3, bevel: 0.7, label: "ASIDE", labelSize: 8, dots: { cols: 1, rows: 4, gap: 16, glow: true }, ariaLabel: "Coluna lateral CSS Grid", bias: 1, enter: sinkTo(BZ) },
  { id: "grid-top", kind: "slab", tone: "brand", r: 2.5, bevel: 0.6, label: "FLEX BAR", labelSize: 8, ariaLabel: "Barra alinhada com Flexbox", bias: 1, enter: sinkTo(BZ) },
  { id: "grid-c1", kind: "slab", tone: "mid", r: 2.5, bevel: 0.6, hatch: true, label: "1FR", labelSize: 8.5, ariaLabel: "Célula Grid 1fr esquerda", bias: 1, enter: sinkTo(BZ) },
  { id: "grid-c2", kind: "slab", tone: "mid", r: 2.5, bevel: 0.6, hatch: true, label: "1FR", labelSize: 8.5, ariaLabel: "Célula Grid 1fr direita", bias: 1, enter: sinkTo(BZ) },
  { id: "grid-c3", kind: "slab", tone: "ok", r: 2.5, bevel: 0.7, label: "SPAN 2", labelSize: 8.5, ariaLabel: "Card expandido em 2 colunas", bias: 1, enter: sinkTo(BZ) },

  /* ── Passo 4: Vitrine de componente completo ────────────────────────── */
  { id: "prod-card", kind: "slab", tone: "base", r: 7, bevel: 1, ariaLabel: "Chassi do card de produto", enter: () => ({ h: 0 }) },
  { id: "prod-media", kind: "slab", tone: "screen", r: 3, steps: 4, label: "IMG 16:9", labelSize: 8.5, ariaLabel: "Imagem do produto com aspect-ratio", bias: 1, enter: sinkTo(BZ) },
  { id: "prod-badge", kind: "slab", tone: "warn", r: 2, bevel: 0.5, label: "NOVO", labelSize: 7, ariaLabel: "Badge de destaque", spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 22 }) },
  { id: "prod-price", kind: "slab", tone: "ink", r: 2, bevel: 0.6, label: "R$ 199", labelSize: 8, ariaLabel: "Bloco de preço", bias: 1, enter: sinkTo(BZ) },
  { id: "prod-rating", kind: "cyl", tone: "ok", steps: 24, bevel: 0.5, glow: true, ariaLabel: "Selo de avaliação", bias: 1, enter: sinkTo(BZ) },
  { id: "prod-cta", kind: "slab", tone: "brand", r: 3, bevel: 0.8, hatch: true, label: "COMPRAR", labelSize: 8.5, ariaLabel: "Botão principal CTA", bias: 1, enter: (p) => ({ z: p.z + 18 }) },

  /* ── Passo 5: Custom Properties (:root) & Motion ────────────────────── */
  { id: "tok-root", kind: "slab", tone: "ink", r: 5, bevel: 1, label: ":ROOT", labelSize: 8.5, dots: { cols: 2, rows: 2, gap: 16, glow: true }, ariaLabel: "Central de tokens CSS :root", enter: () => ({ h: 0 }) },
  { id: "tok-swatch", kind: "cyl", tone: "brand", steps: 32, bevel: 0.7, knurl: 20, glow: true, label: "--BRAND", labelSize: 7, ariaLabel: "Variável CSS --brand", spring: BOUNCY, bias: 1, enter: (p) => ({ z: p.z + 26 }) },
  { id: "tok-btn", kind: "slab", tone: "brand", r: 3, bevel: 0.7, hatch: true, label: "BUTTON", labelSize: 8, ariaLabel: "Botão alimentado por token", enter: sinkTo(BZ) },
  { id: "tok-chip", kind: "slab", tone: "ok", r: 3, bevel: 0.6, label: "BADGE", labelSize: 8, ariaLabel: "Badge alimentado por token", enter: sinkTo(BZ) },
  { id: "tok-card", kind: "slab", tone: "mid", r: 3, bevel: 0.7, label: "CARD 60FPS", labelSize: 7.5, ariaLabel: "Card animado a 60fps", enter: sinkTo(BZ) },

  /* ── Passo 6: Acessibilidade (:focus-visible, AA/AAA & @container) ─── */
  { id: "a11y-container", kind: "slab", tone: "base", r: 6, bevel: 0.8, label: "CONTAINER", labelSize: 7.5, ariaLabel: "Container adaptativo", enter: () => ({ h: 0 }) },
  { id: "a11y-ring", kind: "slab", tone: "brand", r: 4, bevel: 0.6, glow: true, ariaLabel: "Anel de foco visível", bias: 1, enter: sinkTo(BZ) },
  { id: "a11y-ctrl", kind: "slab", tone: "screen", r: 3, steps: 4, label: "FOCUS TAB", labelSize: 8, ariaLabel: "Elemento focado via teclado", bias: 2, enter: sinkTo(BZ) },
  { id: "a11y-skip", kind: "slab", tone: "mid", r: 2, bevel: 0.5, label: "TAB ORDER", labelSize: 7.5, ariaLabel: "Trilho de navegação por Tab", bias: 1, enter: sinkTo(BZ) },
  { id: "a11y-meter", kind: "slab", tone: "ink", r: 5, bevel: 1, label: "WCAG", labelSize: 8.5, ariaLabel: "Validador de contraste WCAG", enter: () => ({ h: 0 }) },
  { id: "a11y-seal", kind: "cyl", tone: "ok", steps: 30, bevel: 0.6, knurl: 18, glow: true, label: "AAA", labelSize: 8.5, ariaLabel: "Selo de contraste aprovado AAA", spring: BOUNCY, bias: 1, enter: (p) => ({ z: p.z + 28 }) },
];

const step0Semantics = (): Group => ({
  "doc-sheet": { x: 34, y: 26, w: 232, d: 158, z: BZ, h: 5, delay: 0 },
  "sem-header": { x: 46, y: 36, w: 208, d: 28, z: BZ + 5, h: 14, delay: 80 },
  "sem-nav": { x: 46, y: 72, w: 56, d: 70, z: BZ + 5, h: 12, delay: 160 },
  "sem-main": { x: 110, y: 72, w: 144, d: 70, z: BZ + 5, h: 18, delay: 230 },
  "sem-footer": { x: 46, y: 150, w: 208, d: 24, z: BZ + 5, h: 10, delay: 310 },
});

const step1BoxModel = (): Group => ({
  "bm-margin": { x: 28, y: 30, w: 176, d: 148, z: BZ, h: 6, delay: 0 },
  "bm-border": { x: 48, y: 48, w: 136, d: 112, z: BZ + 6, h: 10, delay: 90 },
  "bm-padding": { x: 64, y: 62, w: 104, d: 84, z: BZ + 16, h: 10, delay: 180 },
  "bm-content": { x: 82, y: 78, w: 68, d: 52, z: BZ + 26, h: 18, delay: 280 },
  "bm-gauge": { x: 218, y: 64, w: 56, d: 80, z: BZ, h: 22, delay: 340 },
});

const step2FormsTable = (): Group => ({
  "form-panel": { x: 24, y: 34, w: 112, d: 142, z: BZ, h: 8, delay: 0 },
  "form-in1": { x: 34, y: 46, w: 92, d: 24, z: BZ + 8, h: 8, delay: 80 },
  "form-in2": { x: 34, y: 80, w: 92, d: 24, z: BZ + 8, h: 8, delay: 140 },
  "form-submit": { x: 34, y: 122, w: 92, d: 34, z: BZ + 8, h: 14, delay: 220 },
  "tbl-base": { x: 152, y: 34, w: 124, d: 142, z: BZ, h: 8, delay: 60 },
  "tbl-head": { x: 162, y: 44, w: 104, d: 24, z: BZ + 8, h: 10, delay: 150 },
  "tbl-r1c1": { x: 162, y: 76, w: 48, d: 22, z: BZ + 8, h: 6, delay: 210 },
  "tbl-r1c2": { x: 218, y: 76, w: 48, d: 22, z: BZ + 8, h: 6, delay: 240 },
  "tbl-r2c1": { x: 162, y: 106, w: 48, d: 22, z: BZ + 8, h: 6, delay: 270 },
  "tbl-r2c2": { x: 218, y: 106, w: 48, d: 22, z: BZ + 8, h: 6, delay: 300 },
  "tbl-r3": { x: 162, y: 138, w: 104, d: 24, z: BZ + 8, h: 7, delay: 340 },
});

const step3FlexGrid = (): Group => ({
  "doc-sheet": { x: 26, y: 24, w: 248, d: 162, z: BZ, h: 5, delay: 0 },
  "grid-side": { x: 36, y: 34, w: 54, d: 142, z: BZ + 5, h: 16, delay: 70 },
  "grid-top": { x: 98, y: 34, w: 166, d: 30, z: BZ + 5, h: 12, delay: 130 },
  "grid-c1": { x: 98, y: 72, w: 78, d: 48, z: BZ + 5, h: 14, delay: 190 },
  "grid-c2": { x: 186, y: 72, w: 78, d: 48, z: BZ + 5, h: 14, delay: 240 },
  "grid-c3": { x: 98, y: 128, w: 166, d: 48, z: BZ + 5, h: 16, delay: 300 },
});

const step4ComponentCard = (): Group => ({
  "prod-card": { x: 66, y: 28, w: 168, d: 154, z: BZ, h: 10, delay: 0 },
  "prod-media": { x: 80, y: 40, w: 140, d: 62, z: BZ + 10, h: 12, delay: 90 },
  "prod-badge": { x: 168, y: 46, w: 46, d: 18, z: BZ + 22, h: 8, delay: 280 },
  "prod-price": { x: 80, y: 112, w: 68, d: 26, z: BZ + 10, h: 10, delay: 160 },
  "prod-rating": { x: 196, y: 114, w: 22, d: 22, z: BZ + 10, h: 8, g: 1, delay: 220 },
  "prod-cta": { x: 80, y: 146, w: 140, d: 26, z: BZ + 10, h: 14, delay: 320 },
});

const step5TokensMotion = (): Group => ({
  "tok-root": { x: 26, y: 58, w: 82, d: 94, z: BZ, h: 24, delay: 0 },
  "tok-swatch": { x: 47, y: 85, w: 40, d: 40, z: BZ + 24, h: 10, g: 1, delay: 140 },
  "tok-btn": { x: 162, y: 32, w: 110, d: 40, z: BZ, h: 16, delay: 210 },
  "tok-chip": { x: 162, y: 86, w: 110, d: 38, z: BZ, h: 14, delay: 270 },
  "tok-card": { x: 162, y: 138, w: 110, d: 42, z: BZ, h: 18, delay: 330 },
});

const step6Accessibility = (): Group => ({
  "a11y-container": { x: 28, y: 34, w: 158, d: 142, z: BZ, h: 7, delay: 0 },
  "a11y-ring": { x: 44, y: 52, w: 126, d: 72, z: BZ + 7, h: 6, g: 1, delay: 110 },
  "a11y-ctrl": { x: 52, y: 60, w: 110, d: 56, z: BZ + 13, h: 14, delay: 180 },
  "a11y-skip": { x: 44, y: 136, w: 126, d: 26, z: BZ + 7, h: 9, delay: 240 },
  "a11y-meter": { x: 204, y: 46, w: 70, d: 118, z: BZ, h: 24, delay: 90 },
  "a11y-seal": { x: 221, y: 84, w: 36, d: 36, z: BZ + 24, h: 10, g: 1, delay: 320 },
});

const HTML_CSS_WIRES: WireDef[] = [
  {
    id: "w-form-table",
    points: [
      [136, 138, BZ + 0.6],
      [152, 138, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-tok-1",
    points: [
      [108, 82, BZ + 0.6],
      [136, 82, BZ + 0.6],
      [136, 52, BZ + 0.6],
      [162, 52, BZ + 0.6],
    ],
    steps: [5],
    tone: "brand",
  },
  {
    id: "w-tok-2",
    points: [
      [108, 105, BZ + 0.6],
      [162, 105, BZ + 0.6],
    ],
    steps: [5],
    tone: "ok",
  },
  {
    id: "w-tok-3",
    points: [
      [108, 128, BZ + 0.6],
      [136, 128, BZ + 0.6],
      [136, 158, BZ + 0.6],
      [162, 158, BZ + 0.6],
    ],
    steps: [5],
    tone: "brand",
  },
  {
    id: "w-a11y",
    points: [
      [186, 105, BZ + 0.6],
      [204, 105, BZ + 0.6],
    ],
    steps: [6],
    tone: "ok",
  },
];

const HTML_CSS_CALLOUTS: CalloutDef[] = [
  /* Passo 0 */
  { id: "hc-0a", part: "sem-header", text: "<header> · topo landmark", tone: "brand", steps: [0] },
  { id: "hc-0b", part: "sem-main", text: "<main> · foco principal", tone: "ok", steps: [0], stem: 24 },
  { id: "hc-0c", part: "sem-nav", text: "<nav> + <footer> claros", tone: "ink", steps: [0] },

  /* Passo 1 */
  { id: "hc-1a", part: "bm-margin", text: "margin · respiro externo", tone: "warn", steps: [1] },
  { id: "hc-1b", part: "bm-content", text: "padding + content central", tone: "brand", steps: [1], stem: 26 },
  { id: "hc-1c", part: "bm-gauge", text: "box-sizing: border-box", tone: "ok", steps: [1] },

  /* Passo 2 */
  { id: "hc-2a", part: "form-in1", text: "<label for> + <input>", tone: "brand", steps: [2] },
  { id: "hc-2b", part: "form-submit", text: "submit nativo · Enter ✓", tone: "ok", steps: [2] },
  { id: "hc-2c", part: "tbl-head", text: "<table> · thead / tbody", tone: "ink", steps: [2], stem: 24 },

  /* Passo 3 */
  { id: "hc-3a", part: "grid-top", text: "Flexbox · barra 1D", tone: "brand", steps: [3] },
  { id: "hc-3b", part: "grid-c1", text: "Grid 2D · repeat(2, 1fr)", tone: "ink", steps: [3], stem: 24 },
  { id: "hc-3c", part: "grid-c3", text: "grid-column: span 2", tone: "ok", steps: [3] },

  /* Passo 4 */
  { id: "hc-4a", part: "prod-badge", text: "aspect-ratio + badge", tone: "warn", steps: [4], stem: 22 },
  { id: "hc-4b", part: "prod-price", text: "hierarquia tipográfica", tone: "ink", steps: [4] },
  { id: "hc-4c", part: "prod-cta", text: "CTA com estados :hover", tone: "brand", steps: [4] },

  /* Passo 5 */
  { id: "hc-5a", part: "tok-swatch", text: ":root · --brand central", tone: "brand", steps: [5], stem: 24 },
  { id: "hc-5b", part: "tok-btn", text: "var(--brand) propagado", tone: "ok", steps: [5] },
  { id: "hc-5c", part: "tok-card", text: "transition em transform", tone: "ink", steps: [5] },

  /* Passo 6 */
  { id: "hc-6a", part: "a11y-ring", text: ":focus-visible nítido", tone: "brand", steps: [6], stem: 24 },
  { id: "hc-6b", part: "a11y-seal", text: "contraste AA/AAA ≥ 4.5:1", tone: "ok", steps: [6] },
  { id: "hc-6c", part: "a11y-container", text: "@container adaptativo", tone: "ink", steps: [6] },
];

export const HTML_CSS_BENCH: TrackBenchSpec = {
  slug: "html-css",
  benchTitle: "Bancada de Layout · Semântica, Box Model & Grid",
  benchSubtitle: "Folha estrutural onde tags semânticas, camadas do Box Model, CSS Grid, tokens e foco acessível ganham volume físico",
  scene: makeScene({
    parts: HTML_CSS_PARTS,
    poses: [
      step0Semantics(),
      step1BoxModel(),
      step2FormsTable(),
      step3FlexGrid(),
      step4ComponentCard(),
      step5TokensMotion(),
      step6Accessibility(),
    ],
    wires: HTML_CSS_WIRES,
    callouts: HTML_CSS_CALLOUTS,
    fit: LIVE_FIT,
    headroom: 52,
  }),
  steps: [
    {
      topicId: "primeiros-passos",
      tag: "Semântica",
      title: "Landmarks semânticos antes de qualquer cor",
      text: "Sobre a folha do documento encaixam-se blocos com significado próprio: <header>, <nav>, <main> e <footer>. Leitores de tela, buscadores e o próprio CSS ganham um mapa estrutural limpo sem depender de pilhas anônimas de <div>.",
      note: "Repare na bancada: <main> ocupa o destaque central como região única da página, enquanto <nav> e <footer> delimitam rotas e rodapé.",
      changes: [
        ["+", "Folha HTML base com regiões <header>, <nav>, <main> e <footer>"],
        ["+", "Hierarquia estrutural pronta antes da camada visual"],
      ],
      code: `<header>Marca</header>\n<nav aria-label="Principal">...</nav>\n<main><h1>Catálogo</h1></main>\n<footer>© Formação</footer>`,
    },
    {
      topicId: "fundamentos-css",
      tag: "Box Model",
      title: "Todo elemento é uma pilha física de 4 caixas",
      text: "O Box Model ganha relevo concêntrico: margin afasta vizinhos por fora, border desenha a moldura sólida, padding cria respiro interno e content guarda o texto ou mídia no topo. Ao lado, o calibrador border-box trava a largura total.",
      note: "Sem box-sizing: border-box, somar padding ou border estoura a largura planejada do card.",
      changes: [
        ["+", "Camadas concêntricas margin → border → padding → content"],
        ["+", "Calibrador border-box garantindo largura previsível"],
      ],
      code: `*, *::before, *::after {\n  box-sizing: border-box;\n}\n.card { padding: 16px; border: 1px solid; margin: 24px; }`,
    },
    {
      topicId: "estruturas-interface",
      tag: "Forms & Table",
      title: "Formulários rotulados e grades tabulares reais",
      text: "À esquerda, campos com <label> explícito alimentam um botão <button type=\"submit\"> nativo. À direita, <table> separa cabeçalho (<thead>) e linhas de dados (<tbody>), preservando navegação por teclado e leitura de colunas.",
      note: "Clicar no <label> foca o <input> automaticamente e apertar Enter dispara o submit sem improviso com JavaScript.",
      changes: [
        ["+", "Painel <form> com inputs associados e submit nativo"],
        ["+", "Grade <table> com <thead> e células alinhadas"],
      ],
      code: `<form>\n  <label for="email">E-mail</label>\n  <input id="email" name="email" type="email" required />\n  <button type="submit">Salvar</button>\n</form>`,
    },
    {
      topicId: "layouts-responsividade",
      tag: "Flex & Grid",
      title: "Flexbox para eixos 1D e CSS Grid para malhas 2D",
      text: "A folha vira um mosaico exato: a coluna lateral ocupa sua faixa vertical, a barra superior alinha itens em 1D com Flexbox e os cards preenchem frações elásticas (1fr) com gap uniforme e span de 2 colunas na base.",
      note: "Use Flexbox quando o fluxo é uma linha ou coluna; use CSS Grid quando linhas e colunas precisam conversar ao mesmo tempo.",
      changes: [
        ["~", "Folha base reorganizada em malha CSS Grid 2D com gap exato"],
        ["+", "Barra Flexbox 1D combinada com cards 1fr e span 2"],
      ],
      code: `.layout {\n  display: grid;\n  grid-template-columns: 220px repeat(2, 1fr);\n  gap: 16px;\n}`,
    },
    {
      topicId: "desafio-final",
      tag: "Componente",
      title: "Card de produto coeso: mídia, badge, preço e CTA",
      text: "Semântica, Box Model, tipografia e alinhamento se encontram em um componente real de vitrine: quadro de imagem com proporção travada, selo flutuante de destaque, preço legível e botão de compra com área de toque generosa.",
      note: "aspect-ratio reserva o espaço da imagem antes do carregamento, evitando saltos de layout (CLS).",
      changes: [
        ["+", "Chassi de componente com mídia 16:9 e badge posicionado"],
        ["+", "Bloco de preço, indicador e CTA com contraste claro"],
      ],
      code: `.card__media { aspect-ratio: 16 / 9; object-fit: cover; }\n.card__cta { min-height: 44px; font-weight: 600; }`,
    },
    {
      topicId: "css-moderno-variaveis-animacoes",
      tag: "Tokens & Motion",
      title: "Design tokens em :root alimentando toda a interface",
      text: "Da central :root parte o token --brand por cabos diretos até botões, badges e cards. Trocar o valor na fonte atualiza o tema inteiro em tempo real, enquanto microtransições suaves rodam em transform sem engasgar.",
      note: "Tokens semânticos (--surface, --brand) evitam caçar códigos hexadecimais espalhados em dezenas de seletores.",
      changes: [
        ["+", "Hub central :root com token --brand iluminado"],
        ["+", "Cabos distribuindo var(--brand) para múltiplos componentes"],
      ],
      code: `:root { --brand: oklch(0.62 0.19 255); }\n.btn { background: var(--brand); transition: transform .2s ease; }\n.btn:hover { transform: translateY(-2px); }`,
    },
    {
      topicId: "layouts-avancados-acessibilidade",
      tag: "A11y & Container",
      title: "Anel :focus-visible nítido e contraste validado",
      text: "Dentro de um container adaptativo, o controle interativo exibe um anel :focus-visible inconfundível para quem navega por Tab, conectado ao medidor WCAG com selo AAA de leitura confortável em qualquer tela.",
      note: "Nunca remova outline sem oferecer um :focus-visible ainda mais claro — foco visível é bússola de teclado.",
      changes: [
        ["+", "Wrapper @container com anel :focus-visible luminoso"],
        ["+", "Torre WCAG validando contraste AA/AAA ≥ 4.5:1"],
      ],
      code: `.ctrl:focus-visible {\n  outline: 3px solid var(--brand);\n  outline-offset: 3px;\n}`,
    },
  ],
  partToStep: {
    "doc-sheet": 0,
    "sem-header": 0,
    "sem-nav": 0,
    "sem-main": 0,
    "sem-footer": 0,
    "bm-margin": 1,
    "bm-border": 1,
    "bm-padding": 1,
    "bm-content": 1,
    "bm-gauge": 1,
    "form-panel": 2,
    "form-in1": 2,
    "form-in2": 2,
    "form-submit": 2,
    "tbl-base": 2,
    "tbl-head": 2,
    "grid-side": 3,
    "grid-top": 3,
    "grid-c1": 3,
    "grid-c2": 3,
    "grid-c3": 3,
    "prod-card": 4,
    "prod-media": 4,
    "prod-badge": 4,
    "prod-price": 4,
    "prod-rating": 4,
    "prod-cta": 4,
    "tok-root": 5,
    "tok-swatch": 5,
    "tok-btn": 5,
    "tok-chip": 5,
    "tok-card": 5,
    "a11y-container": 6,
    "a11y-ring": 6,
    "a11y-ctrl": 6,
    "a11y-skip": 6,
    "a11y-meter": 6,
    "a11y-seal": 6,
  },
};
