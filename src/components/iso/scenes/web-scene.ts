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

const WEB_PARTS: PartDef[] = [
  /* ── Passo 0: Árvore DOM & botão de evento CLICK ────────────────────── */
  { id: "dom-doc", kind: "slab", tone: "ink", r: 4, bevel: 0.9, label: "DOCUMENT", labelSize: 8, ariaLabel: "Raiz document do DOM", enter: () => ({ h: 0 }) },
  { id: "dom-node1", kind: "slab", tone: "mid", r: 3, bevel: 0.7, label: "H1 NODE", labelSize: 7.5, ariaLabel: "Nó elemento selecionado", enter: sinkTo(BZ) },
  { id: "dom-btn", kind: "cyl", tone: "brand", steps: 32, bevel: 0.8, knurl: 20, glow: true, label: "CLICK", labelSize: 8.5, ariaLabel: "Gatilho de evento click", spring: BOUNCY, enter: (p) => ({ z: p.z + 28 }) },
  { id: "dom-screen", kind: "slab", tone: "ok", r: 5, bevel: 0.9, hatch: true, glow: true, label: "VIEW ON", labelSize: 8.5, ariaLabel: "Tela atualizada pelo evento DOM", enter: () => ({ h: 0 }) },

  /* ── Passo 1: Formulário passando por validador front-end ───────────── */
  { id: "val-form", kind: "slab", tone: "base", r: 5, bevel: 0.8, label: "INPUT", labelSize: 8.5, ariaLabel: "Entrada de formulário", enter: () => ({ h: 0 }) },
  { id: "val-gate", kind: "slab", tone: "ink", r: 4, bevel: 0.9, label: "CHECK", labelSize: 8.5, dots: { cols: 2, rows: 2, gap: 14, glow: true }, ariaLabel: "Validador front-end", enter: () => ({ h: 0 }) },
  { id: "val-ok", kind: "slab", tone: "ok", r: 4, bevel: 0.8, hatch: true, glow: true, label: "VALID ✓", labelSize: 8, ariaLabel: "Saída validada com sucesso", enter: sinkTo(BZ) },
  { id: "val-err", kind: "slab", tone: "warn", r: 3, bevel: 0.7, label: "ALERT !", labelSize: 8, ariaLabel: "Alerta de erro inline", enter: sinkTo(BZ) },

  /* ── Passo 2: Fábrica createElement & listas dinâmicas ──────────────── */
  { id: "dyn-factory", kind: "slab", tone: "brand", r: 4, bevel: 0.9, hatch: true, label: "CREATE", labelSize: 8.5, ariaLabel: "Fábrica createElement", enter: () => ({ h: 0 }) },
  { id: "dyn-list", kind: "slab", tone: "base", r: 6, bevel: 0.8, ariaLabel: "Container de lista viva no DOM", enter: () => ({ h: 0 }) },
  { id: "dyn-search", kind: "slab", tone: "screen", r: 2, steps: 3, label: "FILTER", labelSize: 7.5, ariaLabel: "Filtro em tempo real", bias: 1, enter: sinkTo(BZ) },
  { id: "dyn-item1", kind: "slab", tone: "mid", r: 2, bevel: 0.5, label: "ITEM #1", labelSize: 7.5, ariaLabel: "Card dinâmico 1", bias: 1, enter: sinkTo(BZ) },
  { id: "dyn-item2", kind: "slab", tone: "mid", r: 2, bevel: 0.5, label: "ITEM #2", labelSize: 7.5, ariaLabel: "Card dinâmico 2", bias: 1, enter: sinkTo(BZ) },
  { id: "dyn-item3", kind: "slab", tone: "ok", r: 2.5, bevel: 0.7, hatch: true, label: "NEW #3", labelSize: 8, ariaLabel: "Novo card anexado na lista", spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 26 }) },

  /* ── Passo 3: Dialog elevado sobre backdrop + seletor Tabs ──────────── */
  { id: "ui-tab1", kind: "slab", tone: "brand", r: 2.5, bevel: 0.7, glow: true, label: "TAB 1", labelSize: 7.5, ariaLabel: "Aba ativa selecionada", enter: sinkTo(BZ) },
  { id: "ui-tab2", kind: "slab", tone: "mid", r: 2.5, bevel: 0.5, label: "TAB 2", labelSize: 7.5, ariaLabel: "Segunda aba", enter: sinkTo(BZ) },
  { id: "ui-panel", kind: "slab", tone: "screen", r: 4, steps: 4, label: "PANEL 1", labelSize: 8.5, dots: { cols: 3, rows: 2, gap: 18 }, ariaLabel: "Painel ativo das abas", enter: () => ({ h: 0 }) },
  { id: "ui-backdrop", kind: "slab", tone: "ink", r: 6, bevel: 0.7, ariaLabel: "Camada ::backdrop do modal", enter: () => ({ h: 0 }) },
  { id: "ui-dialog", kind: "slab", tone: "ok", r: 4, bevel: 0.9, hatch: true, label: "DIALOG", labelSize: 8.5, ariaLabel: "Janela modal nativa <dialog>", spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 28 }) },

  /* ── Passo 4: Estado em memória + cofre LocalStorage + Timer ────────── */
  { id: "st-memory", kind: "slab", tone: "brand", r: 4, bevel: 0.9, label: "STATE", labelSize: 8.5, ariaLabel: "Estado da aplicação em memória", enter: () => ({ h: 0 }) },
  { id: "st-timer", kind: "cyl", tone: "warn", steps: 28, bevel: 0.7, knurl: 24, glow: true, label: "TIMER", labelSize: 7.5, ariaLabel: "Relógio de debounce e timer", enter: sinkTo(BZ) },
  { id: "st-vault0", kind: "cyl", tone: "mid", steps: 36, bevel: 0.8, knurl: 24, ariaLabel: "Base do cofre LocalStorage", enter: (p) => ({ z: p.z + 32 }) },
  { id: "st-vault1", kind: "cyl", tone: "ok", steps: 36, bevel: 0.8, knurl: 24, hatch: true, label: "STORAGE", labelSize: 8, ariaLabel: "Cofre persistente LocalStorage", spring: BOUNCY, bias: 1, enter: (p) => ({ z: p.z + 36 }) },

  /* ── Passo 5: Fetch API assíncrono + Loading + JSON ─────────────────── */
  { id: "api-client", kind: "slab", tone: "base", r: 5, bevel: 0.8, ariaLabel: "Cliente navegador", enter: () => ({ h: 0 }) },
  { id: "api-json", kind: "slab", tone: "ok", r: 3, bevel: 0.7, hatch: true, label: "JSON 200", labelSize: 8, ariaLabel: "Card preenchido com payload JSON", bias: 1, enter: (p) => ({ z: p.z + 22 }) },
  { id: "api-spin", kind: "cyl", tone: "brand", steps: 28, bevel: 0.6, knurl: 18, glow: true, blink: true, label: "AWAIT", labelSize: 7.5, ariaLabel: "Indicador assíncrono de carregamento", enter: sinkTo(BZ) },
  { id: "api-srv", kind: "slab", tone: "ink", r: 5, bevel: 1, label: "REST API", labelSize: 8, dots: { cols: 3, rows: 2, gap: 14, glow: true }, ariaLabel: "Servidor de API externa", enter: () => ({ h: 0 }) },

  /* ── Passo 6: Console de Mini-App (Carrinho + Calc + Toast) ─────────── */
  { id: "app-cart", kind: "slab", tone: "base", r: 6, bevel: 0.8, label: "CART", labelSize: 8, ariaLabel: "Módulo de carrinho interativo", enter: () => ({ h: 0 }) },
  { id: "app-item1", kind: "slab", tone: "mid", r: 2, bevel: 0.5, label: "SKU 01", labelSize: 7.5, ariaLabel: "Primeiro item do carrinho", bias: 1, enter: sinkTo(BZ) },
  { id: "app-item2", kind: "slab", tone: "brand", r: 2, bevel: 0.6, hatch: true, label: "SKU 02", labelSize: 7.5, ariaLabel: "Segundo item do carrinho", bias: 1, enter: sinkTo(BZ) },
  { id: "app-calc", kind: "slab", tone: "ink", r: 5, bevel: 1, label: "CALC R$", labelSize: 8, dots: { cols: 3, rows: 3, gap: 14, glow: true }, ariaLabel: "Calculadora de subtotal", enter: () => ({ h: 0 }) },
  { id: "app-toast", kind: "slab", tone: "ok", r: 3, bevel: 0.7, glow: true, label: "SALVO ✓", labelSize: 8, ariaLabel: "Toast flutuante de confirmação", spring: BOUNCY, enter: (p) => ({ z: p.z + 24 }) },

  /* ── Passo 7: Pilha Undo/Redo + Roteador SPA sem reload ─────────────── */
  { id: "spa-h0", kind: "slab", tone: "base", r: 3, bevel: 0.6, ariaLabel: "Snapshot histórico t-2", enter: () => ({ h: 0 }) },
  { id: "spa-h1", kind: "slab", tone: "mid", r: 3, bevel: 0.7, ariaLabel: "Snapshot histórico t-1", bias: 1, enter: sinkTo(BZ) },
  { id: "spa-h2", kind: "slab", tone: "brand", r: 3, bevel: 0.8, hatch: true, label: "UNDO/REDO", labelSize: 7.5, ariaLabel: "Topo da pilha Undo/Redo", spring: BOUNCY, bias: 2, enter: (p) => ({ z: p.z + 26 }) },
  { id: "spa-router", kind: "slab", tone: "ink", r: 3.5, bevel: 0.8, label: "/APP/VIEW", labelSize: 8, ariaLabel: "Roteador SPA de cliente", enter: () => ({ h: 0 }) },
  { id: "spa-view", kind: "slab", tone: "ok", r: 5, bevel: 0.9, hatch: true, glow: true, label: "SPA VIEW", labelSize: 8.5, dots: { cols: 4, rows: 2, gap: 18, glow: true }, ariaLabel: "View renderizada sem reload", enter: sinkTo(BZ) },
];

const step0DomEvents = (): Group => ({
  "dom-doc": { x: 26, y: 34, w: 72, d: 52, z: BZ, h: 20, delay: 0 },
  "dom-node1": { x: 26, y: 102, w: 72, d: 34, z: BZ, h: 14, delay: 90 },
  "dom-btn": { x: 118, y: 74, w: 56, d: 56, z: BZ, h: 18, g: 1, delay: 180 },
  "dom-screen": { x: 192, y: 38, w: 84, d: 128, z: BZ, h: 24, g: 1, delays: { g: 340 }, delay: 250 },
});

const step1Validation = (): Group => ({
  "val-form": { x: 24, y: 48, w: 82, d: 112, z: BZ, h: 16, delay: 0 },
  "val-gate": { x: 122, y: 58, w: 62, d: 92, z: BZ, h: 26, delay: 110 },
  "val-ok": { x: 202, y: 38, w: 72, d: 56, z: BZ, h: 20, g: 1, delay: 230 },
  "val-err": { x: 202, y: 112, w: 72, d: 52, z: BZ, h: 14, delay: 290 },
});

const step2DynamicLists = (): Group => ({
  "dyn-factory": { x: 24, y: 48, w: 78, d: 110, z: BZ, h: 28, delay: 0 },
  "dyn-list": { x: 120, y: 30, w: 156, d: 150, z: BZ, h: 7, delay: 70 },
  "dyn-search": { x: 132, y: 40, w: 132, d: 24, z: BZ + 7, h: 9, delay: 140 },
  "dyn-item1": { x: 132, y: 74, w: 132, d: 26, z: BZ + 7, h: 11, delay: 200 },
  "dyn-item2": { x: 132, y: 108, w: 132, d: 26, z: BZ + 7, h: 11, delay: 250 },
  "dyn-item3": { x: 132, y: 142, w: 132, d: 28, z: BZ + 14, h: 13, delay: 330 },
});

const step3ModalTabs = (): Group => ({
  "ui-tab1": { x: 24, y: 38, w: 56, d: 28, z: BZ, h: 16, g: 1, delay: 0 },
  "ui-tab2": { x: 86, y: 38, w: 56, d: 28, z: BZ, h: 9, delay: 60 },
  "ui-panel": { x: 24, y: 74, w: 118, d: 98, z: BZ, h: 14, delay: 130 },
  "ui-backdrop": { x: 158, y: 34, w: 118, d: 140, z: BZ, h: 5, delay: 170 },
  "ui-dialog": { x: 174, y: 52, w: 86, d: 104, z: BZ + 18, h: 18, delay: 290 },
});

const step4LocalStorage = (): Group => ({
  "st-memory": { x: 26, y: 42, w: 88, d: 78, z: BZ, h: 20, delay: 0 },
  "st-timer": { x: 44, y: 132, w: 48, d: 48, z: BZ, h: 14, g: 1, delay: 140 },
  "st-vault0": { x: 186, y: 58, w: 72, d: 72, z: BZ, h: 14, delay: 180 },
  "st-vault1": { x: 186, y: 58, w: 72, d: 72, z: BZ + 16, h: 14, delay: 280 },
});

const step5FetchAsync = (): Group => ({
  "api-client": { x: 24, y: 40, w: 94, d: 126, z: BZ, h: 14, delay: 0 },
  "api-spin": { x: 136, y: 80, w: 42, d: 42, z: BZ, h: 16, g: 1, delay: 120 },
  "api-srv": { x: 198, y: 44, w: 76, d: 118, z: BZ, h: 42, delay: 180 },
  "api-json": { x: 34, y: 54, w: 74, d: 64, z: BZ + 14, h: 12, delay: 320 },
});

const step6MiniApps = (): Group => ({
  "app-cart": { x: 24, y: 36, w: 114, d: 136, z: BZ, h: 12, delay: 0 },
  "app-item1": { x: 34, y: 54, w: 94, d: 32, z: BZ + 12, h: 10, delay: 90 },
  "app-item2": { x: 34, y: 94, w: 94, d: 32, z: BZ + 12, h: 10, delay: 160 },
  "app-calc": { x: 156, y: 74, w: 118, d: 98, z: BZ, h: 18, delay: 210 },
  "app-toast": { x: 164, y: 28, w: 110, d: 34, z: BZ + 14, h: 12, g: 1, delay: 330 },
});

const step7SpaUndo = (): Group => ({
  "spa-h0": { x: 32, y: 58, w: 68, d: 88, z: BZ, h: 10, delay: 0 },
  "spa-h1": { x: 32, y: 58, w: 68, d: 88, z: BZ + 12, h: 10, delay: 90 },
  "spa-h2": { x: 32, y: 58, w: 68, d: 88, z: BZ + 24, h: 12, delay: 190 },
  "spa-router": { x: 128, y: 32, w: 148, d: 34, z: BZ, h: 16, delay: 140 },
  "spa-view": { x: 128, y: 76, w: 148, d: 102, z: BZ, h: 18, g: 1, delay: 260 },
});

const WEB_WIRES: WireDef[] = [
  {
    id: "w-dom-1",
    points: [
      [62, 86, BZ + 0.6],
      [62, 102, BZ + 0.6],
    ],
    steps: [0],
    tone: "ink",
  },
  {
    id: "w-dom-2",
    points: [
      [98, 119, BZ + 0.6],
      [118, 119, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "w-dom-3",
    points: [
      [174, 102, BZ + 0.6],
      [192, 102, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-val-in",
    points: [
      [106, 104, BZ + 0.6],
      [122, 104, BZ + 0.6],
    ],
    steps: [1],
    tone: "brand",
  },
  {
    id: "w-val-ok",
    points: [
      [184, 82, BZ + 0.6],
      [194, 82, BZ + 0.6],
      [194, 66, BZ + 0.6],
      [202, 66, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },
  {
    id: "w-val-err",
    points: [
      [184, 126, BZ + 0.6],
      [194, 126, BZ + 0.6],
      [194, 138, BZ + 0.6],
      [202, 138, BZ + 0.6],
    ],
    steps: [1],
    tone: "warn",
  },
  {
    id: "w-dyn",
    points: [
      [102, 104, BZ + 0.6],
      [120, 104, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-storage",
    points: [
      [114, 82, BZ + 0.6],
      [150, 82, BZ + 0.6],
      [150, 94, BZ + 0.6],
      [186, 94, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
  {
    id: "w-timer",
    points: [
      [68, 120, BZ + 0.6],
      [68, 132, BZ + 0.6],
    ],
    steps: [4],
    tone: "warn",
  },
  {
    id: "w-fetch-req",
    points: [
      [118, 86, BZ + 0.6],
      [198, 86, BZ + 0.6],
    ],
    steps: [5],
    tone: "brand",
  },
  {
    id: "w-fetch-res",
    points: [
      [198, 120, BZ + 0.6],
      [118, 120, BZ + 0.6],
    ],
    steps: [5],
    tone: "ok",
  },
  {
    id: "w-app",
    points: [
      [138, 120, BZ + 0.6],
      [156, 120, BZ + 0.6],
    ],
    steps: [6],
    tone: "brand",
  },
  {
    id: "w-spa",
    points: [
      [100, 102, BZ + 0.6],
      [128, 102, BZ + 0.6],
    ],
    steps: [7],
    tone: "brand",
  },
];

const WEB_CALLOUTS: CalloutDef[] = [
  /* Passo 0 */
  { id: "wb-0a", part: "dom-doc", text: "querySelector na árvore", tone: "ink", steps: [0] },
  { id: "wb-0b", part: "dom-btn", text: "addEventListener('click')", tone: "brand", steps: [0], stem: 24 },
  { id: "wb-0c", part: "dom-screen", text: "classList + textContent", tone: "ok", steps: [0] },

  /* Passo 1 */
  { id: "wb-1a", part: "val-form", text: "submit + preventDefault", tone: "ink", steps: [1] },
  { id: "wb-1b", part: "val-ok", text: "dados limpos · envio OK", tone: "ok", steps: [1], stem: 22 },
  { id: "wb-1c", part: "val-err", text: "erro inline no campo", tone: "warn", steps: [1] },

  /* Passo 2 */
  { id: "wb-2a", part: "dyn-factory", text: "createElement + append", tone: "brand", steps: [2] },
  { id: "wb-2b", part: "dyn-search", text: "filtro vivo em memória", tone: "ink", steps: [2], stem: 22 },
  { id: "wb-2c", part: "dyn-item3", text: "delegação via data-id", tone: "ok", steps: [2] },

  /* Passo 3 */
  { id: "wb-3a", part: "ui-tab1", text: "aria-selected nas abas", tone: "brand", steps: [3] },
  { id: "wb-3b", part: "ui-dialog", text: "<dialog> nativo + Esc", tone: "ok", steps: [3], stem: 24 },
  { id: "wb-3c", part: "ui-backdrop", text: "::backdrop + foco preso", tone: "ink", steps: [3] },

  /* Passo 4 */
  { id: "wb-4a", part: "st-memory", text: "estado único em memória", tone: "brand", steps: [4] },
  { id: "wb-4b", part: "st-vault1", text: "localStorage + JSON", tone: "ok", steps: [4], stem: 24 },
  { id: "wb-4c", part: "st-timer", text: "debounce / clearInterval", tone: "warn", steps: [4] },

  /* Passo 5 */
  { id: "wb-5a", part: "api-spin", text: "async/await + loading", tone: "brand", steps: [5], stem: 22 },
  { id: "wb-5b", part: "api-srv", text: "fetch() + res.ok check", tone: "ink", steps: [5] },
  { id: "wb-5c", part: "api-json", text: "res.json() renderizado", tone: "ok", steps: [5] },

  /* Passo 6 */
  { id: "wb-6a", part: "app-cart", text: "itens + qtd no estado", tone: "brand", steps: [6] },
  { id: "wb-6b", part: "app-calc", text: "reduce() calcula subtotal", tone: "ink", steps: [6] },
  { id: "wb-6c", part: "app-toast", text: "toast aria-live de ação", tone: "ok", steps: [6], stem: 24 },

  /* Passo 7 */
  { id: "wb-7a", part: "spa-h2", text: "pilha imutável Undo/Redo", tone: "brand", steps: [7], stem: 24 },
  { id: "wb-7b", part: "spa-router", text: "pushState sem reload", tone: "ink", steps: [7] },
  { id: "wb-7c", part: "spa-view", text: "troca instantânea de view", tone: "ok", steps: [7] },
];

export const WEB_BENCH: TrackBenchSpec = {
  slug: "web",
  benchTitle: "Bancada DOM & Browser · Eventos, Fetch & Estado",
  benchSubtitle: "Console do navegador onde árvore DOM, eventos, validação, Dialog, LocalStorage, Fetch API e histórico SPA ganham forma física",
  scene: makeScene({
    parts: WEB_PARTS,
    poses: [
      step0DomEvents(),
      step1Validation(),
      step2DynamicLists(),
      step3ModalTabs(),
      step4LocalStorage(),
      step5FetchAsync(),
      step6MiniApps(),
      step7SpaUndo(),
    ],
    wires: WEB_WIRES,
    callouts: WEB_CALLOUTS,
    fit: LIVE_FIT,
    headroom: 52,
  }),
  steps: [
    {
      topicId: "primeiros-passos-dom",
      tag: "DOM & Click",
      title: "Da árvore document ao clique que acende a interface",
      text: "O HTML carregado vira uma árvore viva de objetos a partir de document. Selecionamos nós reais, conectamos um ouvinte addEventListener('click') ao botão e mudamos classes e texto da tela em resposta imediata.",
      note: "Prefira textContent no lugar de innerHTML ao exibir texto puro: é mais rápido e blindado contra injeção de scripts.",
      changes: [
        ["+", "Raiz document conectada aos nós elementos do DOM"],
        ["+", "Botão de evento CLICK acionando o estado visual da tela"],
      ],
      code: `const btn = document.querySelector("[data-action]");\nbtn?.addEventListener("click", () => {\n  view.classList.toggle("is-lit");\n});`,
    },
    {
      topicId: "formularios-entradas",
      tag: "Validação",
      title: "Inspeção e validação front-end antes do envio",
      text: "Ao interceptar o submit com event.preventDefault(), os dados passam pelo portão de validação: entradas íntegras seguem pelo trilho verde VALID, enquanto campos incompletos recebem feedback claro ao lado do input.",
      note: "FormData lê todos os campos nomeados de uma só vez sem precisar buscar input por input manualmente.",
      changes: [
        ["+", "Portão validador inspecionando FormData no submit"],
        ["+", "Bifurcação física entre aprovação verde e alerta inline"],
      ],
      code: `form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const email = new FormData(form).get("email");\n});`,
    },
    {
      topicId: "dom-dinamico-listas",
      tag: "Listas DOM",
      title: "Fábrica createElement, filtro vivo e delegação",
      text: "A fábrica constrói nós seguros com createElement e injeta novos cards na lista viva enquanto a barra de filtro refina os itens visíveis. Um único listener no container pai captura cliques de qualquer card via data-id.",
      note: "Delegação de eventos com event.target.closest('[data-id]') funciona até para itens criados depois do carregamento.",
      changes: [
        ["+", "Fábrica createElement anexando cards novos na lista"],
        ["+", "Barra de busca filtrando itens + delegação no container"],
      ],
      code: `list.addEventListener("click", (e) => {\n  const item = e.target.closest("[data-id]");\n  if (item) removeById(item.dataset.id);\n});`,
    },
    {
      topicId: "componentes-ui",
      tag: "Modal & Tabs",
      title: "Abas acessíveis e janela <dialog> sobre backdrop",
      text: "À esquerda, o seletor de abas alterna aria-selected e ilumina apenas o painel ativo. À direita, o elemento nativo <dialog> flutua elevado sobre o ::backdrop escuro, prendendo o foco e fechando limpo com a tecla Esc.",
      note: "dialog.showModal() entrega foco preso, tecla Esc e camada top-layer nativos sem bibliotecas pesadas.",
      changes: [
        ["+", "Conjunto de Tabs sincronizado ao painel ativo"],
        ["+", "Janela <dialog> elevada sobre ::backdrop com suporte a Esc"],
      ],
      code: `openBtn.onclick = () => modal.showModal();\ncloseBtn.onclick = () => modal.close();`,
    },
    {
      topicId: "estado-persistencia",
      tag: "LocalStorage",
      title: "Estado sincronizado ao cofre LocalStorage e timers",
      text: "O estado em memória é a fonte única da verdade e espelha cada mudança serializada em JSON no cofre persistente do navegador. Ao lado, o relógio controla debounce e intervalos sem deixar timers órfãos.",
      note: "Sempre proteja JSON.parse(localStorage.getItem(k)) com try/catch para lidar com dados antigos ou corrompidos.",
      changes: [
        ["+", "Cabo sincronizando o objeto state ao disco LocalStorage"],
        ["+", "Módulo Timer cadenciando gravações com debounce"],
      ],
      code: `function saveState(state) {\n  localStorage.setItem("app:v1", JSON.stringify(state));\n}`,
    },
    {
      topicId: "apis-assincrono",
      tag: "Fetch API",
      title: "Ciclo completo do fetch(): requisição, loading e JSON",
      text: "O navegador dispara fetch() pelo cabo até a API externa, acende o cilindro AWAIT durante a espera de rede e, ao receber HTTP 200, converte o JSON em um card hidratado na interface.",
      note: "fetch() só rejeita em falha de rede — valide sempre if (!res.ok) throw new Error(res.status) antes de ler o JSON.",
      changes: [
        ["+", "Cabos de ida e volta conectando browser à REST API"],
        ["+", "Indicador AWAIT pulsante + card preenchido com JSON"],
      ],
      code: `const res = await fetch("/api/cursos");\nif (!res.ok) throw new Error("Falha HTTP");\nconst data = await res.json();`,
    },
    {
      topicId: "mini-apps-projeto",
      tag: "Mini-Apps",
      title: "Aplicação completa: carrinho, cálculo e toast",
      text: "Componentes reais cooperam sobre o mesmo estado: adicionar ou alterar itens no carrinho recalcula instantaneamente o subtotal na calculadora ao lado e dispara um toast flutuante confirmando a operação.",
      note: "Derive totais e contadores a partir da lista de itens com reduce() em vez de duplicar variáveis que podem dessincronizar.",
      changes: [
        ["+", "Carrinho de itens ligado à calculadora de subtotal"],
        ["+", "Toast flutuante de confirmação com feedback imediato"],
      ],
      code: `const total = cart.reduce(\n  (acc, item) => acc + item.price * item.qty,\n  0,\n);`,
    },
    {
      topicId: "mini-apps-avancados-estado",
      tag: "SPA & Undo",
      title: "Pilha imutável Undo/Redo e roteamento SPA",
      text: "Empilhar snapshots imutáveis permite voltar e avançar no tempo (Undo/Redo) trocando apenas o ponteiro do estado atual. À direita, o roteador lê a URL via History API e alterna views sem recarregar a página.",
      note: "Quando cada ação gera um novo objeto de estado sem mutar o anterior, implementar Ctrl+Z leva poucas linhas.",
      changes: [
        ["+", "Pilha vertical de snapshots para Undo e Redo instantâneos"],
        ["+", "Barra de rota SPA trocando a view ativa sem reload"],
      ],
      code: `history.pushState({}, "", "/dashboard");\nconst prev = undoStack.pop();\nif (prev) render(prev);`,
    },
  ],
  partToStep: {
    "dom-doc": 0,
    "dom-node1": 0,
    "dom-btn": 0,
    "dom-screen": 0,
    "val-form": 1,
    "val-gate": 1,
    "val-ok": 1,
    "val-err": 1,
    "dyn-factory": 2,
    "dyn-list": 2,
    "dyn-search": 2,
    "dyn-item1": 2,
    "dyn-item2": 2,
    "dyn-item3": 2,
    "ui-tab1": 3,
    "ui-tab2": 3,
    "ui-panel": 3,
    "ui-backdrop": 3,
    "ui-dialog": 3,
    "st-memory": 4,
    "st-timer": 4,
    "st-vault0": 4,
    "st-vault1": 4,
    "api-client": 5,
    "api-json": 5,
    "api-spin": 5,
    "api-srv": 5,
    "app-cart": 6,
    "app-item1": 6,
    "app-item2": 6,
    "app-calc": 6,
    "app-toast": 6,
    "spa-h0": 7,
    "spa-h1": 7,
    "spa-h2": 7,
    "spa-router": 7,
    "spa-view": 7,
  },
};
