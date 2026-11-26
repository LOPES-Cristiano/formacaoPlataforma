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

const ORACLE_PARTS: PartDef[] = [
  // Bases e plataformas
  {
    id: "emp-tray",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    bias: -24,
    ariaLabel: "Tabela corporativa Oracle",
    enter: () => ({ h: 0 }),
  },
  {
    id: "tree-plinth",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    bias: -24,
    ariaLabel: "Plataforma da árvore hierárquica",
    enter: () => ({ h: 0 }),
  },
  {
    id: "part-ti",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    label: "PART: TI",
    labelSize: 6.8,
    bias: -24,
    ariaLabel: "Partição analítica Departamento TI",
    enter: () => ({ h: 0 }),
  },
  {
    id: "part-fin",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    label: "PART: FIN",
    labelSize: 6.5,
    bias: -24,
    ariaLabel: "Partição analítica Departamento Financeiro",
    enter: () => ({ h: 0 }),
  },
  {
    id: "cur-set",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    bias: -24,
    ariaLabel: "Conjunto ativo do CURSOR explícito",
    enter: () => ({ h: 0 }),
  },

  // Passo 0 · DUAL & WHERE Corporativo
  {
    id: "dual-block",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 1,
    hatch: true,
    glow: true,
    label: "DUAL 1X1",
    labelSize: 7.2,
    ariaLabel: "Tabela unitária nativa DUAL",
    enter: () => ({ h: 0 }),
  },
  {
    id: "sysdate-orb",
    kind: "cyl",
    tone: "ok",
    steps: 28,
    bevel: 0.6,
    knurl: 16,
    glow: true,
    spring: BOUNCY,
    bias: 20,
    ariaLabel: "Relógio de servidor SYSDATE",
    enter: (p) => ({ z: p.z + 28 }),
  },
  {
    id: "ora-where",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 1,
    label: "WHERE",
    labelSize: 8,
    dots: { cols: 3, rows: 1, gap: 11, glow: true },
    ariaLabel: "Seletor WHERE Oracle",
    enter: () => ({ h: 0 }),
  },
  ...[0, 1, 2].map(
    (k): PartDef => ({
      id: `emp-r${k}`,
      kind: "slab",
      tone: k === 0 ? "ok" : "brand",
      r: 2,
      steps: 3,
      bevel: 0.6,
      glow: true,
      bias: 12,
      ariaLabel: `Registro corporativo selecionado ${k + 1}`,
      enter: (p) => ({ x: p.x - 16 }),
    }),
  ),
  {
    id: "emp-dim",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    hatch: true,
    bias: 12,
    enter: sinkTo(BZ),
  },

  // Passo 1 · NVL, COALESCE & TO_CHAR
  {
    id: "null-gap0",
    kind: "slab",
    tone: "danger",
    r: 2.5,
    bevel: 0.5,
    hatch: true,
    label: "NULL",
    labelSize: 7,
    ariaLabel: "Lacuna NULL vinda da origem",
    enter: (p) => ({ x: p.x - 18 }),
  },
  {
    id: "null-gap1",
    kind: "slab",
    tone: "mid",
    r: 2.5,
    bevel: 0.5,
    label: "DATA",
    labelSize: 7,
    ariaLabel: "Coluna DATE/TIMESTAMP bruta",
    enter: (p) => ({ x: p.x - 18 }),
  },
  {
    id: "nvl-bridge",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 1,
    glow: true,
    label: "NVL()",
    labelSize: 8,
    ariaLabel: "Tratador de nulos NVL / COALESCE",
    enter: () => ({ h: 0 }),
  },
  {
    id: "zero-plug",
    kind: "cyl",
    tone: "ok",
    steps: 28,
    bevel: 0.6,
    knurl: 18,
    glow: true,
    spring: BOUNCY,
    label: "0",
    labelSize: 8,
    bias: 22,
    ariaLabel: "Valor padrão seguro inserido pelo NVL",
    enter: (p) => ({ z: p.z + 32 }),
  },
  {
    id: "tochar-unit",
    kind: "slab",
    tone: "warn",
    r: 4,
    bevel: 0.9,
    label: "TO_CHAR",
    labelSize: 7,
    ariaLabel: "Formatador de datas e moedas TO_CHAR",
    enter: () => ({ h: 0 }),
  },
  {
    id: "fmt-report",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 0.9,
    label: "SAIDA OK",
    labelSize: 7,
    ariaLabel: "Saída formatada livre de nulos",
    enter: () => ({ h: 0 }),
  },
  {
    id: "safe-r0",
    kind: "slab",
    tone: "ok",
    r: 2,
    bevel: 0.5,
    glow: true,
    bias: 20,
    enter: sinkTo(BZ),
  },
  {
    id: "safe-r1",
    kind: "slab",
    tone: "brand",
    r: 2,
    bevel: 0.5,
    glow: true,
    bias: 20,
    enter: sinkTo(BZ),
  },

  // Passo 2 · Hierarquia CONNECT BY + Ordenar antes de cortar (FETCH FIRST)
  {
    id: "ceo-node",
    kind: "slab",
    tone: "brand",
    r: 3,
    bevel: 0.8,
    glow: true,
    label: "CEO L1",
    labelSize: 7,
    bias: 18,
    ariaLabel: "Nó raiz START WITH da hierarquia",
    enter: (p) => ({ z: p.z + 26 }),
  },
  {
    id: "mgr-a",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    bevel: 0.6,
    label: "DIR L2",
    labelSize: 6.5,
    bias: 14,
    enter: sinkTo(BZ),
  },
  {
    id: "mgr-b",
    kind: "slab",
    tone: "ok",
    r: 2.5,
    bevel: 0.6,
    glow: true,
    label: "GER L2",
    labelSize: 6.5,
    bias: 14,
    enter: sinkTo(BZ),
  },
  {
    id: "dev-a",
    kind: "slab",
    tone: "mid",
    r: 2,
    bevel: 0.5,
    bias: 12,
    enter: sinkTo(BZ),
  },
  {
    id: "dev-b",
    kind: "slab",
    tone: "ok",
    r: 2,
    bevel: 0.5,
    glow: true,
    bias: 12,
    enter: sinkTo(BZ),
  },
  {
    id: "sort-stage",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 0.9,
    label: "ORDER BY",
    labelSize: 7,
    ariaLabel: "Etapa 1: ordenação completa antes da paginação",
    enter: () => ({ h: 0 }),
  },
  {
    id: "fetch-blade",
    kind: "slab",
    tone: "ok",
    r: 3,
    bevel: 0.9,
    glow: true,
    label: "FETCH 3",
    labelSize: 7,
    bias: 20,
    ariaLabel: "Etapa 2: corte preciso FETCH FIRST 3 ROWS ONLY",
    enter: (p) => ({ z: p.z + 28 }),
  },
  {
    id: "cut-row",
    kind: "slab",
    tone: "mid",
    r: 2,
    hatch: true,
    label: "CORTADA",
    labelSize: 6,
    ariaLabel: "Linha descartada após a ordenação",
    enter: sinkTo(BZ),
  },

  // Passo 3 · Funções Analíticas: PARTITION BY, DENSE_RANK, LAG/LEAD & LISTAGG
  {
    id: "part-wall",
    kind: "slab",
    tone: "warn",
    r: 2,
    bevel: 0.8,
    hatch: true,
    ariaLabel: "Fronteira PARTITION BY reiniciando o ranking",
    enter: () => ({ h: 0 }),
  },
  ...[0, 1, 2].map(
    (k): PartDef => ({
      id: `ti-r${k}`,
      kind: "slab",
      tone: k === 0 ? "ok" : "brand",
      r: 2,
      bevel: 0.6,
      glow: k === 0,
      label: k === 0 ? "RK #1" : undefined,
      labelSize: 6,
      bias: 14,
      ariaLabel: `Ranking TI posição ${k + 1}`,
      enter: sinkTo(BZ),
    }),
  ),
  ...[0, 1].map(
    (k): PartDef => ({
      id: `fin-r${k}`,
      kind: "slab",
      tone: k === 0 ? "ok" : "brand",
      r: 2,
      bevel: 0.6,
      glow: k === 0,
      label: k === 0 ? "RK #1" : undefined,
      labelSize: 6,
      bias: 14,
      ariaLabel: `Ranking Financeiro posição ${k + 1}`,
      enter: sinkTo(BZ),
    }),
  ),
  {
    id: "listagg-bar",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 1,
    glow: true,
    label: "LISTAGG",
    labelSize: 7,
    dots: { cols: 1, rows: 3, gap: 14, glow: true },
    ariaLabel: "Agregador textual LISTAGG WITHIN GROUP",
    enter: () => ({ h: 0 }),
  },

  // Passo 4 · SEQUENCE.NEXTVAL & MERGE INTO (Data Warehouse)
  {
    id: "seq-tower",
    kind: "cyl",
    tone: "brand",
    steps: 36,
    bevel: 0.8,
    knurl: 24,
    glow: true,
    spring: BOUNCY,
    label: "NEXTVAL",
    labelSize: 6.5,
    ariaLabel: "Gerador atômico SEQUENCE.NEXTVAL",
    enter: (p) => ({ z: p.z + 36 }),
  },
  {
    id: "stg-batch",
    kind: "slab",
    tone: "mid",
    r: 3,
    bevel: 0.7,
    hatch: true,
    label: "STAGING",
    labelSize: 6.8,
    ariaLabel: "Lote de carga incremental Staging",
    enter: (p) => ({ x: p.x - 18 }),
  },
  {
    id: "merge-gate",
    kind: "slab",
    tone: "ok",
    r: 5,
    bevel: 1.1,
    glow: true,
    label: "MERGE",
    labelSize: 8.5,
    ariaLabel: "Esteira sincronizadora MERGE INTO",
    enter: () => ({ h: 0 }),
  },
  ...[0, 1, 2].map(
    (k): PartDef => ({
      id: `dw-disk${k}`,
      kind: "cyl",
      tone: k === 2 ? "brand" : "mid",
      steps: 36,
      bevel: 0.8,
      knurl: 24,
      hatch: k === 1,
      label: k === 2 ? "DW" : undefined,
      labelSize: 9,
      ariaLabel: "Tabela alvo do Data Warehouse",
      enter: (p) => ({ z: p.z + 34 }),
    }),
  ),
  {
    id: "dw-led",
    kind: "cyl",
    tone: "ok",
    steps: 20,
    glow: true,
    bias: 22,
    enter: sinkTo(BZ),
  },

  // Passo 5 · Blocos PL/SQL & CURSOR Explícito
  ...[0, 1, 2, 3].map(
    (k): PartDef => ({
      id: `crow${k}`,
      kind: "slab",
      tone: k === 1 ? "ok" : "mid",
      r: 2,
      steps: 3,
      bevel: 0.5,
      glow: k === 1,
      bias: 12,
      ariaLabel: `Linha ${k + 1} do cursor explícito`,
      enter: sinkTo(BZ),
    }),
  ),
  {
    id: "cur-head",
    kind: "slab",
    tone: "warn",
    r: 2.5,
    bevel: 0.7,
    glow: true,
    label: "CURSOR",
    labelSize: 6.5,
    bias: 20,
    ariaLabel: "Ponteiro FETCH do CURSOR explícito",
    enter: (p) => ({ y: p.y - 20 }),
  },
  {
    id: "plsql-chassis",
    kind: "slab",
    tone: "ink",
    r: 5,
    bevel: 1.1,
    ariaLabel: "Bloco procedural PL/SQL DECLARE BEGIN END",
    enter: () => ({ h: 0 }),
  },
  {
    id: "decl-zone",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    bevel: 0.6,
    label: "%ROWTYPE",
    labelSize: 6.8,
    bias: 18,
    ariaLabel: "Área DECLARE com ancoragem %ROWTYPE",
    enter: sinkTo(BZ),
  },
  {
    id: "loop-core",
    kind: "cyl",
    tone: "ok",
    steps: 36,
    bevel: 0.8,
    knurl: 24,
    glow: true,
    label: "BEGIN",
    labelSize: 7.2,
    bias: 20,
    ariaLabel: "Motor procedural BEGIN ... LOOP ... END",
    enter: (p) => ({ z: p.z + 30 }),
  },

  // Passo 6 · PACKAGE (Spec + Body), TRIGGER & EXCEPTION WHEN
  {
    id: "pkg-spec",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    glow: true,
    label: "PKG SPEC",
    labelSize: 7,
    ariaLabel: "Interface pública PACKAGE SPECIFICATION",
    enter: () => ({ h: 0 }),
  },
  {
    id: "pkg-body",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 1,
    hatch: true,
    label: "PKG BODY",
    labelSize: 7,
    ariaLabel: "Implementação privada encapsulada PACKAGE BODY",
    enter: () => ({ h: 0 }),
  },
  {
    id: "ora-trig",
    kind: "cyl",
    tone: "warn",
    steps: 32,
    bevel: 0.7,
    knurl: 18,
    glow: true,
    blink: true,
    label: "AUDIT",
    labelSize: 6.8,
    ariaLabel: "Trigger corporativa de auditoria",
    enter: (p) => ({ z: p.z + 28 }),
  },
  {
    id: "exc-shield",
    kind: "slab",
    tone: "ok",
    r: 4,
    bevel: 1,
    glow: true,
    label: "EXCEPTION",
    labelSize: 6.8,
    ariaLabel: "Escudo de tratamento EXCEPTION WHEN",
    enter: () => ({ h: 0 }),
  },
  {
    id: "err-spark",
    kind: "cyl",
    tone: "danger",
    steps: 24,
    bevel: 0.5,
    knurl: 14,
    hatch: true,
    spring: BOUNCY,
    bias: 22,
    ariaLabel: "Exceção capturada com segurança pelo bloco EXCEPTION",
    enter: (p) => ({ z: p.z + 34 }),
  },
];

// Passo 0: Bloco DUAL 1x1 + Seleção corporativa WHERE
const oraStep0 = (): Group => ({
  "dual-block": { x: 22, y: 54, w: 68, d: 68, z: BZ, h: 24, g: 1, delay: 40 },
  "sysdate-orb": { x: 44, y: 76, w: 24, d: 24, z: BZ + 24, h: 8, g: 1, delay: 200 },
  "ora-where": { x: 110, y: 66, w: 58, d: 68, z: BZ, h: 26, delay: 140 },
  "emp-tray": { x: 188, y: 42, w: 92, d: 124, z: BZ, h: 6, delay: 180 },
  "emp-r0": { x: 196, y: 52, w: 76, d: 20, z: BZ + 6, h: 12, g: 1, delay: 320 },
  "emp-r1": { x: 196, y: 80, w: 68, d: 20, z: BZ + 6, h: 10, g: 1, delay: 400 },
  "emp-r2": { x: 196, y: 108, w: 60, d: 20, z: BZ + 6, h: 10, g: 1, delay: 480 },
  "emp-dim": { x: 196, y: 136, w: 46, d: 18, z: BZ + 6, h: 4, delay: 260 },
});

// Passo 1: NVL / COALESCE + TO_CHAR
const oraStep1 = (): Group => ({
  "null-gap0": { x: 20, y: 50, w: 68, d: 44, z: BZ, h: 14, delay: 60 },
  "null-gap1": { x: 20, y: 112, w: 68, d: 44, z: BZ, h: 14, delay: 120 },
  "nvl-bridge": { x: 108, y: 46, w: 72, d: 52, z: BZ, h: 24, g: 1, delay: 180 },
  "zero-plug": { x: 132, y: 60, w: 24, d: 24, z: BZ + 24, h: 10, g: 1, delay: 340 },
  "tochar-unit": { x: 108, y: 110, w: 72, d: 50, z: BZ, h: 22, delay: 240 },
  "fmt-report": { x: 200, y: 48, w: 80, d: 112, z: BZ, h: 18, delay: 280 },
  "safe-r0": { x: 208, y: 84, w: 64, d: 24, z: BZ + 18, h: 9, g: 1, delay: 440 },
  "safe-r1": { x: 208, y: 118, w: 64, d: 24, z: BZ + 18, h: 9, g: 1, delay: 520 },
});

// Passo 2: Árvore Hierárquica CONNECT BY + Ordenar antes do FETCH FIRST
const oraStep2 = (): Group => ({
  "tree-plinth": { x: 18, y: 44, w: 132, d: 138, z: BZ, h: 5 },
  "ceo-node": { x: 48, y: 52, w: 60, d: 30, z: BZ + 32, h: 14, g: 1, delay: 60 },
  "mgr-a": { x: 22, y: 96, w: 52, d: 28, z: BZ + 18, h: 12, delay: 140 },
  "mgr-b": { x: 88, y: 96, w: 52, d: 28, z: BZ + 18, h: 12, g: 1, delay: 180 },
  "dev-a": { x: 24, y: 142, w: 46, d: 28, z: BZ + 5, h: 9, delay: 250 },
  "dev-b": { x: 90, y: 142, w: 46, d: 28, z: BZ + 5, h: 10, g: 1, delay: 290 },
  "sort-stage": { x: 196, y: 34, w: 82, d: 52, z: BZ, h: 20, delay: 180 },
  "fetch-blade": { x: 168, y: 104, w: 96, d: 28, z: BZ, h: 20, g: 1, delay: 380 },
  "cut-row": { x: 168, y: 144, w: 96, d: 26, z: BZ, h: 6, delay: 460 },
});

// Passo 3: PARTITION BY (TI vs FIN), DENSE_RANK e LISTAGG
const oraStep3 = (): Group => ({
  "part-ti": { x: 20, y: 40, w: 92, d: 128, z: BZ, h: 6 },
  "ti-r0": { x: 28, y: 62, w: 76, d: 24, z: BZ + 6, h: 24, g: 1, delay: 100 },
  "ti-r1": { x: 28, y: 94, w: 62, d: 24, z: BZ + 6, h: 16, delay: 170 },
  "ti-r2": { x: 28, y: 126, w: 62, d: 24, z: BZ + 6, h: 16, delay: 240 },
  "part-wall": { x: 120, y: 38, w: 10, d: 132, z: BZ, h: 28, delay: 80 },
  "part-fin": { x: 138, y: 40, w: 80, d: 128, z: BZ, h: 6, delay: 120 },
  "fin-r0": { x: 146, y: 66, w: 64, d: 26, z: BZ + 6, h: 22, g: 1, delay: 280 },
  "fin-r1": { x: 146, y: 104, w: 50, d: 26, z: BZ + 6, h: 14, delay: 350 },
  "listagg-bar": { x: 228, y: 48, w: 52, d: 112, z: BZ, h: 26, g: 1, delay: 420 },
});

// Passo 4: SEQUENCE.NEXTVAL + MERGE INTO -> Data Warehouse
const oraStep4 = (): Group => ({
  "seq-tower": { x: 24, y: 44, w: 52, d: 52, z: BZ, h: 32, g: 1, delay: 60 },
  "stg-batch": { x: 20, y: 110, w: 68, d: 50, z: BZ, h: 16, delay: 160 },
  "merge-gate": { x: 108, y: 58, w: 74, d: 92, z: BZ, h: 28, g: 1, delay: 240 },
  "dw-disk0": { x: 206, y: 68, w: 64, d: 64, z: BZ, h: 14, delay: 280 },
  "dw-disk1": { x: 206, y: 68, w: 64, d: 64, z: BZ + 16, h: 14, delay: 360 },
  "dw-disk2": { x: 206, y: 68, w: 64, d: 64, z: BZ + 32, h: 14, delay: 440 },
  "dw-led": { x: 254, y: 116, w: 11, d: 11, z: BZ + 46, h: 4, g: 1, delay: 520 },
});

// Passo 5: Bloco PL/SQL (DECLARE / BEGIN / END) + CURSOR Explícito
const oraStep5 = (): Group => ({
  "cur-set": { x: 20, y: 40, w: 94, d: 132, z: BZ, h: 6 },
  crow0: { x: 28, y: 50, w: 78, d: 20, z: BZ + 6, h: 8, delay: 60 },
  crow1: { x: 28, y: 78, w: 78, d: 20, z: BZ + 6, h: 12, g: 1, delay: 140 },
  crow2: { x: 28, y: 106, w: 78, d: 20, z: BZ + 6, h: 8, delay: 200 },
  crow3: { x: 28, y: 134, w: 78, d: 20, z: BZ + 6, h: 8, delay: 260 },
  "cur-head": { x: 86, y: 74, w: 40, d: 28, z: BZ + 18, h: 10, g: 1, delay: 320 },
  "plsql-chassis": { x: 142, y: 40, w: 136, d: 132, z: BZ, h: 22, delay: 160 },
  "decl-zone": { x: 154, y: 50, w: 112, d: 34, z: BZ + 22, h: 8, delay: 280 },
  "loop-core": { x: 184, y: 98, w: 52, d: 52, z: BZ + 22, h: 20, g: 1, delay: 400 },
});

// Passo 6: Cápsula PACKAGE (Spec + Body), TRIGGER e Escudo EXCEPTION
const oraStep6 = (): Group => ({
  "pkg-spec": { x: 20, y: 96, w: 100, d: 68, z: BZ, h: 22, g: 1, delay: 80 },
  "pkg-body": { x: 20, y: 38, w: 100, d: 54, z: BZ, h: 34, delay: 160 },
  "ora-trig": { x: 142, y: 80, w: 48, d: 48, z: BZ, h: 26, g: 1, delay: 260 },
  "exc-shield": { x: 208, y: 48, w: 72, d: 112, z: BZ, h: 26, g: 1, delay: 200 },
  "err-spark": { x: 230, y: 96, w: 28, d: 28, z: BZ + 26, h: 12, delay: 420 },
});

const ORACLE_WIRES: WireDef[] = [
  // Passo 0
  {
    id: "ora-w0-a",
    points: [
      [90, 96, BZ + 0.6],
      [110, 96, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "ora-w0-b",
    points: [
      [168, 96, BZ + 0.6],
      [188, 96, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  // Passo 1
  {
    id: "ora-w1-nvl",
    points: [
      [88, 72, BZ + 0.6],
      [108, 72, BZ + 0.6],
    ],
    steps: [1],
    tone: "danger",
  },
  {
    id: "ora-w1-out",
    points: [
      [180, 102, BZ + 0.6],
      [200, 102, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },
  // Passo 2
  {
    id: "ora-w2-sort",
    points: [
      [150, 74, BZ + 0.6],
      [196, 74, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "ora-w2-cut",
    points: [
      [224, 86, BZ + 0.6],
      [224, 104, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  // Passo 3
  {
    id: "ora-w3-agg",
    points: [
      [218, 104, BZ + 0.6],
      [228, 104, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },
  // Passo 4
  {
    id: "ora-w4-seq",
    points: [
      [88, 128, BZ + 0.6],
      [108, 128, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "ora-w4-dw",
    points: [
      [182, 102, BZ + 0.6],
      [206, 102, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
  // Passo 5
  {
    id: "ora-w5-cur",
    points: [
      [114, 92, BZ + 0.6],
      [142, 92, BZ + 0.6],
    ],
    steps: [5],
    tone: "warn",
  },
  // Passo 6
  {
    id: "ora-w6-pkg",
    points: [
      [120, 104, BZ + 0.6],
      [142, 104, BZ + 0.6],
    ],
    steps: [6],
    tone: "brand",
  },
  {
    id: "ora-w6-exc",
    points: [
      [190, 104, BZ + 0.6],
      [208, 104, BZ + 0.6],
    ],
    steps: [6],
    tone: "ok",
  },
];

const ORACLE_CALLOUTS: CalloutDef[] = [
  // Passo 0
  { id: "ora-c0-a", part: "dual-block", text: "bloco unitário DUAL", tone: "brand", steps: [0], stem: 26 },
  { id: "ora-c0-b", part: "ora-where", text: "filtro WHERE ativo", tone: "ink", steps: [0], stem: 22 },
  { id: "ora-c0-c", part: "emp-r0", text: "SELECT + SYSDATE", tone: "ok", steps: [0], stem: 24 },

  // Passo 1
  { id: "ora-c1-a", part: "null-gap0", text: "lacuna NULL perigosa", tone: "danger", steps: [1], stem: 22 },
  { id: "ora-c1-b", part: "zero-plug", text: "NVL / COALESCE → 0", tone: "brand", steps: [1], stem: 28 },
  { id: "ora-c1-c", part: "safe-r0", text: "TO_CHAR formatado", tone: "ok", steps: [1], stem: 22 },

  // Passo 2
  { id: "ora-c2-a", part: "ceo-node", text: "árvore CONNECT BY", tone: "brand", steps: [2], stem: 26 },
  { id: "ora-c2-b", part: "sort-stage", text: "1º ordena (ORDER BY)", tone: "ink", steps: [2], stem: 22 },
  { id: "ora-c2-c", part: "fetch-blade", text: "2º corta FETCH FIRST", tone: "ok", steps: [2], stem: 28 },

  // Passo 3
  { id: "ora-c3-a", part: "part-wall", text: "PARTITION BY isola", tone: "warn", steps: [3], stem: 28 },
  { id: "ora-c3-b", part: "ti-r0", text: "DENSE_RANK + LAG", tone: "brand", steps: [3], stem: 24 },
  { id: "ora-c3-c", part: "listagg-bar", text: "LISTAGG concatena", tone: "ok", steps: [3], stem: 24 },

  // Passo 4
  { id: "ora-c4-a", part: "seq-tower", text: "SEQUENCE.NEXTVAL", tone: "brand", steps: [4], stem: 26 },
  { id: "ora-c4-b", part: "merge-gate", text: "MERGE: UPDATE+INSERT", tone: "ok", steps: [4], stem: 28 },
  { id: "ora-c4-c", part: "dw-disk2", text: "carga DW sincronizada", tone: "ink", steps: [4], stem: 22 },

  // Passo 5
  { id: "ora-c5-a", part: "cur-head", text: "CURSOR lê linha a linha", tone: "warn", steps: [5], stem: 26 },
  { id: "ora-c5-b", part: "decl-zone", text: "DECLARE · %ROWTYPE", tone: "brand", steps: [5], stem: 22 },
  { id: "ora-c5-c", part: "loop-core", text: "motor BEGIN ... END", tone: "ok", steps: [5], stem: 28 },

  // Passo 6
  { id: "ora-c6-a", part: "pkg-spec", text: "PACKAGE Spec + Body", tone: "brand", steps: [6], stem: 24 },
  { id: "ora-c6-b", part: "ora-trig", text: "TRIGGER de auditoria", tone: "warn", steps: [6], stem: 28 },
  { id: "ora-c6-c", part: "exc-shield", text: "escudo EXCEPTION WHEN", tone: "ok", steps: [6], stem: 24 },
];

export const ORACLE_BENCH: TrackBenchSpec = {
  slug: "oracle",
  benchTitle: "Bancada Enterprise Oracle · Analíticas, MERGE & PL/SQL",
  benchSubtitle:
    "Bloco unitário DUAL, hierarquia CONNECT BY, partições analíticas, esteira MERGE e cápsulas PL/SQL Package",
  scene: makeScene({
    parts: ORACLE_PARTS,
    poses: [
      oraStep0(),
      oraStep1(),
      oraStep2(),
      oraStep3(),
      oraStep4(),
      oraStep5(),
      oraStep6(),
    ],
    wires: ORACLE_WIRES,
    callouts: ORACLE_CALLOUTS,
    fit: LIVE_FIT,
    headroom: 52,
  }),
  steps: [
    {
      topicId: "primeiros-passos",
      tag: "DUAL & WHERE",
      title: "Fundação Oracle: Bloco Unitário DUAL e Filtros WHERE",
      text: "À esquerda, o monólito 1×1 DUAL sustenta o orbe SYSDATE para avaliar expressões sem tabela de negócio. À direita, a seleção corporativa atravessa o filtro WHERE e entrega apenas os funcionários elegíveis.",
      note: "No Oracle tradicional (até a 21c), toda consulta SELECT exige cláusula FROM — por isso SELECT SYSDATE FROM DUAL é um clássico absoluto em sistemas corporativos.",
      changes: [
        ["+", "Monólito 1×1 DUAL avalia SYSDATE e expressões escalares"],
        ["+", "Seletor WHERE filtra registros corporativos ativos"],
        ["~", "Linhas reprovadas permanecem rebaixadas fora do retorno"],
      ],
      code: `SELECT SYSDATE AS agora FROM DUAL;

SELECT id, nome, salario FROM funcionarios
WHERE ativo = 'S' AND salario >= 6500;`,
    },
    {
      topicId: "funcoes-nvl-decode",
      tag: "NVL & Datas",
      title: "Blindagem contra Nulos & Datas: NVL, COALESCE e TO_CHAR",
      text: "Lacunas vazias NULL entram pela esquerda ameaçando zerar ou anular cálculos de comissão. A ponte NVL carimba um plugue seguro 0 sobre a lacuna, enquanto o módulo TO_CHAR formata datas corporativas com precisão.",
      note: "Qualquer soma salario + comissao resulta em NULL se a comissão for nula! Sempre envolva colunas opcionais em NVL(comissao, 0) ou COALESCE antes de calcular.",
      changes: [
        ["+", "Lacuna vermelha NULL interceptada antes da aritmética"],
        ["+", "Ponte NVL encaixa valor padrão 0 sobre o campo vazio"],
        ["+", "Unidade TO_CHAR entrega datas e valores prontos para relatório"],
      ],
      code: `SELECT nome,
  salario + NVL(comissao, 0) AS remun_total,
  TO_CHAR(admissao, 'DD/MM/YYYY') AS dt_adm
FROM funcionarios;`,
    },
    {
      topicId: "joins-subqueries-rownum",
      tag: "Hierarchical",
      title: "Árvore Hierárquica & Corte Seguro: CONNECT BY e FETCH",
      text: "À esquerda, a árvore organizacional desce do CEO aos líderes via CONNECT BY PRIOR. À direita, a bancada prova a regra de ouro da paginação Oracle: primeiro ordenar tudo no ORDER BY, e só depois passar a lâmina FETCH FIRST 3 ROWS.",
      note: "Pegadinha clássica do ROWNUM: usar WHERE ROWNUM <= 3 junto com ORDER BY na mesma query corta 3 linhas aleatórias ANTES de ordenar! Use FETCH FIRST N ROWS ONLY.",
      changes: [
        ["+", "Pirâmide hierárquica liga CEO L1 → Diretoria L2 → Equipes"],
        ["+", "Estágio ORDER BY alinha toda a base antes do corte"],
        ["~", "Lâmina FETCH 3 descarta excedentes mantendo o verdadeiro Top 3"],
      ],
      code: `SELECT LEVEL, nome, cargo FROM funcionarios
START WITH gestor_id IS NULL
CONNECT BY PRIOR id = gestor_id;
-- Paginação segura: ORDER BY salario DESC FETCH FIRST 3 ROWS ONLY`,
    },
    {
      topicId: "funcoes-analiticas",
      tag: "PARTITION BY",
      title: "Partições Analíticas: DENSE_RANK, LAG/LEAD e LISTAGG",
      text: "A parede amarela PARTITION BY divide fisicamente os departamentos TI e FIN, reiniciando o ranking DENSE_RANK #1 em cada lado sem perder o detalhe das linhas. À direita, o LISTAGG concatena os nomes da equipe numa única string.",
      note: "Diferente de RANK(), que pula posições após empates (1, 1, 3), o DENSE_RANK() mantém a sequência contínua (1, 1, 2) dentro de cada partição.",
      changes: [
        ["+", "Divisória PARTITION BY isola os rankings de TI e Financeiro"],
        ["+", "Barras DENSE_RANK #1 brilham no topo de cada departamento"],
        ["+", "Coluna LISTAGG consolida a lista ordenada de integrantes"],
      ],
      code: `SELECT depto, nome, salario,
  DENSE_RANK() OVER (PARTITION BY depto ORDER BY salario DESC) AS rk,
  LAG(salario) OVER (PARTITION BY depto ORDER BY salario DESC) AS ant
FROM funcionarios;`,
    },
    {
      topicId: "ddl-sequences-merge",
      tag: "SEQ & MERGE",
      title: "Carga Enterprise: SEQUENCE.NEXTVAL e Esteira MERGE INTO",
      text: "A torre serrilhada SEQUENCE.NEXTVAL carimba IDs únicos sem bloqueio. Em seguida, o lote STAGING atravessa a esteira MERGE INTO, que sincroniza o Data Warehouse decidindo entre UPDATE (se já existe) e INSERT (se é novo) de uma só vez.",
      note: "Em rotinas de ETL e Data Warehouse, um único comando MERGE substitui dezenas de cursores lentos, atualizando milhares de linhas em lote com performance máxima.",
      changes: [
        ["+", "Torre SEQUENCE.NEXTVAL gera chaves sequenciais atômicas"],
        ["+", "Esteira MERGE avalia WHEN MATCHED e WHEN NOT MATCHED"],
        ["+", "Discos do Data Warehouse ficam sincronizados em passe único"],
      ],
      code: `MERGE INTO clientes_dw d
USING staging_clientes s ON (d.cpf = s.cpf)
WHEN MATCHED THEN UPDATE SET d.renda = s.renda
WHEN NOT MATCHED THEN
  INSERT (id, cpf, renda) VALUES (seq_cli.NEXTVAL, s.cpf, s.renda);`,
    },
    {
      topicId: "plsql-blocos-cursores",
      tag: "PL/SQL Cursor",
      title: "Motor Procedural no Banco: PL/SQL, %ROWTYPE e CURSOR",
      text: "À esquerda, o cabeçote CURSOR percorre o conjunto ativo linha por linha via FETCH. À direita, o chassi PL/SQL ancora os tipos da tabela com %ROWTYPE na zona DECLARE e executa regras complexas dentro do motor BEGIN ... END.",
      note: "Usar %TYPE e %ROWTYPE acopla automaticamente suas variáveis PL/SQL ao dicionário da tabela: se o tamanho de uma coluna mudar no DDL, seu código não quebra!",
      changes: [
        ["+", "Cabeçote CURSOR aponta e extrai a linha corrente do buffer"],
        ["+", "Zona DECLARE ancora estrutura segura via atributo %ROWTYPE"],
        ["+", "Núcleo BEGIN ... END processa o laço direto na memória do servidor"],
      ],
      code: `DECLARE
  CURSOR c_vip IS SELECT * FROM contas WHERE vip = 'S';
  v_reg contas%ROWTYPE;
BEGIN
  FOR v_reg IN c_vip LOOP
     creditar_bonus(v_reg.id, v_reg.saldo * 0.02);
  END LOOP;
END;`,
    },
    {
      topicId: "packages-triggers-excecoes",
      tag: "Package & Audit",
      title: "Arquitetura Corporativa: Packages, Triggers e EXCEPTION",
      text: "A cápsula PACKAGE separa a fachada pública (PKG SPEC) da implementação blindada ao fundo (PKG BODY). Ao centro, a TRIGGER registra auditoria, enquanto à direita o escudo EXCEPTION WHEN amortece erros inesperados com segurança.",
      note: "Alterar a lógica interna do PACKAGE BODY não invalida procedures dependentes desde que a assinatura pública na PACKAGE SPECIFICATION permaneça intacta!",
      changes: [
        ["+", "Cápsula dupla separa contrato PKG SPEC do código PKG BODY"],
        ["+", "Sentinela TRIGGER registra trilha de auditoria corporativa"],
        ["+", "Escudo EXCEPTION WHEN captura falha sem derrubar o lote"],
      ],
      code: `BEGIN
  pkg_tesouraria.liquidar_titulo(p_id => 1042);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    registrar_erro('Título inexistente: 1042');
  WHEN OTHERS THEN RAISE;
END;`,
    },
  ],
  partToStep: {
    "dual-block": 0,
    "ora-where": 0,
    "emp-tray": 0,
    "nvl-bridge": 1,
    "tochar-unit": 1,
    "fmt-report": 1,
    "ceo-node": 2,
    "sort-stage": 2,
    "fetch-blade": 2,
    "part-wall": 3,
    "ti-r0": 3,
    "listagg-bar": 3,
    "seq-tower": 4,
    "merge-gate": 4,
    "dw-disk2": 4,
    "cur-head": 5,
    "decl-zone": 5,
    "loop-core": 5,
    "pkg-spec": 6,
    "pkg-body": 6,
    "ora-trig": 6,
    "exc-shield": 6,
  },
};
