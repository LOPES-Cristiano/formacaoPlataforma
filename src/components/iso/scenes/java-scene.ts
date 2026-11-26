/**
 * Bancada Isométrica Didática — Java 25 (`java`).
 * Mapeia os 8 módulos de `TRACK_TOPICS.java` em mecanismos físicos 3D na bancada JVM:
 * Stack de primitivos, referências Wrapper + IntegerCache na Heap, desviador `if/switch`,
 * molde `class` + 4 pilares POO, esteira cíclica `for/while`, coleções (`Array/List/Set/Map`),
 * disjuntor `try/catch/finally` e pipeline `Stream` desembocando em `record` imutável.
 */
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
  type TrackBenchSpec,
  type TrackBenchStep,
  type WireDef,
} from "./types";

/* ── Especificação das 8 gavetas primitivas (passo 0) ──────────────────────── */

const PRIMITIVE_SLOTS: ReadonlyArray<{
  id: string;
  label: string;
  aria: string;
  col: number;
  row: number;
  h: number;
  tone: PartTone;
  hatch?: boolean;
}> = [
  { id: "prim-byte", label: "BYTE", aria: "byte (8 bits na Stack)", col: 0, row: 0, h: 10, tone: "mid" },
  { id: "prim-short", label: "SHRT", aria: "short (16 bits na Stack)", col: 1, row: 0, h: 15, tone: "mid" },
  { id: "prim-int", label: "INT", aria: "int idade = 25 (32 bits na Stack)", col: 2, row: 0, h: 24, tone: "brand", hatch: true },
  { id: "prim-long", label: "LONG", aria: "long (64 bits na Stack)", col: 3, row: 0, h: 36, tone: "ink" },
  { id: "prim-float", label: "FLT", aria: "float (32 bits IEEE 754)", col: 0, row: 1, h: 20, tone: "mid" },
  { id: "prim-double", label: "DBL", aria: "double taxa = 0.15 (64 bits na Stack)", col: 1, row: 1, h: 34, tone: "brand", hatch: true },
  { id: "prim-char", label: "CHAR", aria: "char UTF-16 (16 bits)", col: 2, row: 1, h: 15, tone: "mid" },
  { id: "prim-bool", label: "BOOL", aria: "boolean true/false", col: 3, row: 1, h: 10, tone: "ok" },
];

/* ── Catálogo de peças 3D da Bancada JVM ───────────────────────────────────── */

const JAVA_PARTS: PartDef[] = [
  /* Bases compartilhadas Stack & Heap */
  { id: "stack-tray", kind: "slab", tone: "base", r: 5, bevel: 0.9, ariaLabel: "Bandeja da Stack", enter: () => ({ h: 0 }) },
  { id: "stack-hdr", kind: "slab", tone: "ink", r: 2, steps: 3, bevel: 0.5, label: "STACK", labelSize: 8, enter: sinkTo(BZ) },
  { id: "heap-tray", kind: "slab", tone: "base", r: 5, bevel: 0.9, ariaLabel: "Bandeja da Heap", enter: () => ({ h: 0 }) },
  { id: "heap-hdr", kind: "slab", tone: "ink", r: 2, steps: 3, bevel: 0.5, label: "HEAP", labelSize: 8, enter: sinkTo(BZ) },

  /* Passo 0 — 8 Primitivos na Stack + Medidor de Overflow */
  ...PRIMITIVE_SLOTS.map(
    (s): PartDef => ({
      id: s.id,
      kind: "slab",
      tone: s.tone,
      r: 2,
      steps: 3,
      bevel: 0.6,
      hatch: s.hatch,
      label: s.label,
      labelSize: 7.5,
      ariaLabel: s.aria,
      enter: (p) => ({ z: p.z + 28, h: 0 }),
    }),
  ),
  {
    id: "prim-heap-idle",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.6,
    label: "HEAP",
    labelSize: 8.5,
    ariaLabel: "Heap inativa para tipos primitivos",
    enter: () => ({ h: 0 }),
  },
  { id: "prim-ovf-pad", kind: "slab", tone: "base", r: 4, bevel: 0.6, enter: () => ({ h: 0 }) },
  {
    id: "prim-ovf",
    kind: "slab",
    tone: "warn",
    r: 2.5,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "MAX+1",
    labelSize: 7.5,
    ariaLabel: "Alerta de overflow em 32 bits (Integer.MAX_VALUE + 1)",
    enter: sinkTo(BZ),
  },

  /* Passo 1 — Wrappers, Referências na Stack & IntegerCache na Heap */
  {
    id: "wrap-ref-a",
    kind: "slab",
    tone: "ok",
    r: 2,
    steps: 3,
    bevel: 0.5,
    label: "REF 100",
    labelSize: 7,
    ariaLabel: "Referência Integer 100 apontando para o IntegerCache",
    enter: sinkTo(BZ),
  },
  {
    id: "wrap-ref-b",
    kind: "slab",
    tone: "warn",
    r: 2,
    steps: 3,
    bevel: 0.5,
    label: "REF 200",
    labelSize: 7,
    ariaLabel: "Referência Integer 200 fora do cache",
    enter: sinkTo(BZ),
  },
  {
    id: "wrap-ref-null",
    kind: "slab",
    tone: "danger",
    r: 2,
    steps: 3,
    bevel: 0.5,
    hatch: true,
    label: "NULL",
    labelSize: 7.5,
    ariaLabel: "Referência Wrapper nula (risco de NullPointerException no unboxing)",
    enter: sinkTo(BZ),
  },
  {
    id: "heap-cache",
    kind: "slab",
    tone: "ok",
    r: 3,
    steps: 4,
    bevel: 0.8,
    hatch: true,
    label: "CACHE",
    labelSize: 8.5,
    dots: { cols: 4, rows: 1, gap: 11, glow: true },
    ariaLabel: "IntegerCache compartilhado (-128 a 127)",
    enter: (p) => ({ z: p.z + 30 }),
  },
  {
    id: "heap-new-a",
    kind: "slab",
    tone: "warn",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    label: "INT 200",
    labelSize: 7,
    ariaLabel: "Objeto Integer(200) distinto na Heap",
    enter: (p) => ({ z: p.z + 32 }),
  },
  {
    id: "heap-new-b",
    kind: "slab",
    tone: "warn",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "INT 200",
    labelSize: 7,
    ariaLabel: "Segundo objeto Integer(200) em outro endereço da Heap",
    enter: (p) => ({ z: p.z + 32 }),
  },

  /* Passo 2 — Desviador Lógico (if / && / switch ->) */
  { id: "cond-in-pad", kind: "slab", tone: "base", r: 4, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "cond-token",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "INPUT",
    labelSize: 7.5,
    ariaLabel: "Bloco de entrada avaliado pela condição",
    enter: (p) => ({ x: p.x - 16, o: 0 }),
  },
  {
    id: "cond-gate-body",
    kind: "slab",
    tone: "ink",
    r: 5,
    bevel: 1,
    dots: { cols: 2, rows: 2, gap: 12, glow: true },
    ariaLabel: "Portão seletor condicional if / switch",
    enter: () => ({ h: 0 }),
  },
  {
    id: "cond-rotor",
    kind: "cyl",
    tone: "brand",
    steps: 32,
    bevel: 0.7,
    knurl: 20,
    label: "IF / ->",
    labelSize: 7.5,
    ariaLabel: "Chave seletora lógica com curto-circuito && e switch ->",
    enter: (p) => ({ z: p.z + 26 }),
  },
  { id: "cond-rail-ok", kind: "slab", tone: "base", r: 4, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "cond-box-ok",
    kind: "slab",
    tone: "ok",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "TRUE",
    labelSize: 7.5,
    ariaLabel: "Trilho aprovado (condição verdadeira)",
    enter: sinkTo(BZ),
  },
  {
    id: "cond-lamp-ok",
    kind: "cyl",
    tone: "ok",
    steps: 24,
    bevel: 0.5,
    knurl: 14,
    glow: true,
    ariaLabel: "Lâmpada acesa do ramo aprovado",
    enter: sinkTo(BZ),
  },
  { id: "cond-rail-else", kind: "slab", tone: "base", r: 4, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "cond-box-else",
    kind: "slab",
    tone: "mid",
    r: 2.5,
    steps: 3,
    bevel: 0.6,
    label: "ELSE",
    labelSize: 7.5,
    ariaLabel: "Trilho alternativo (else / default)",
    enter: sinkTo(BZ),
  },
  {
    id: "cond-lamp-else",
    kind: "cyl",
    tone: "base",
    steps: 24,
    bevel: 0.5,
    knurl: 14,
    ariaLabel: "Lâmpada inativa do ramo alternativo",
    enter: sinkTo(BZ),
  },

  /* Passo 3 — Molde class & Os 4 Pilares da POO na Heap */
  { id: "poo-mold-base", kind: "slab", tone: "ink", r: 5, bevel: 0.9, enter: () => ({ h: 0 }) },
  {
    id: "poo-mold-stamp",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 3,
    bevel: 0.6,
    label: "NEW",
    labelSize: 8,
    ariaLabel: "Operador new instanciando objetos a partir da classe",
    enter: (p) => ({ z: p.z + 24 }),
  },
  {
    id: "poo-mold-plate",
    kind: "slab",
    tone: "screen",
    r: 3,
    steps: 4,
    bevel: 0.6,
    hatch: true,
    label: "CLASS",
    labelSize: 9,
    ariaLabel: "Planta / molde class (Abstração)",
    enter: sinkTo(BZ),
  },
  {
    id: "poo-super-base",
    kind: "slab",
    tone: "mid",
    r: 4,
    bevel: 0.8,
    ariaLabel: "Base compartilhada de superclasse (Herança)",
    enter: () => ({ h: 0 }),
  },
  {
    id: "poo-super-tag",
    kind: "slab",
    tone: "ink",
    r: 2,
    steps: 3,
    bevel: 0.4,
    label: "SUPER",
    labelSize: 7.5,
    ariaLabel: "Herança (extends superclasse)",
    enter: sinkTo(BZ),
  },
  { id: "poo-obj1-shell", kind: "slab", tone: "base", r: 3, bevel: 0.7, enter: sinkTo(BZ) },
  {
    id: "poo-private-core",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 24,
    hatch: true,
    label: "PRIV",
    labelSize: 7.5,
    ariaLabel: "Núcleo protegido private (Encapsulamento)",
    enter: (p) => ({ z: p.z + 28 }),
  },
  {
    id: "poo-iface-port",
    kind: "slab",
    tone: "brand",
    r: 3,
    steps: 4,
    bevel: 0.8,
    hatch: true,
    label: "IFACE",
    labelSize: 8,
    dots: { cols: 1, rows: 3, gap: 14, glow: true },
    ariaLabel: "Conector padronizado interface (Polimorfismo)",
    enter: (p) => ({ z: p.z + 26 }),
  },
  {
    id: "poo-obj2-body",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 3,
    bevel: 0.6,
    label: "OBJ 2",
    labelSize: 7.5,
    ariaLabel: "Segunda instância concreta compatível com a interface",
    enter: sinkTo(BZ),
  },

  /* Passo 4 — Esteira Cíclica (for / while) + Acumulador */
  { id: "loop-belt", kind: "slab", tone: "mid", r: 4, bevel: 0.8, ariaLabel: "Esteira cíclica do laço", enter: () => ({ h: 0 }) },
  { id: "loop-item0", kind: "slab", tone: "base", r: 2, steps: 3, bevel: 0.5, label: "[0]", labelSize: 7.5, enter: sinkTo(BZ) },
  { id: "loop-item1", kind: "slab", tone: "brand", r: 2, steps: 3, bevel: 0.5, label: "[1]", labelSize: 7.5, enter: sinkTo(BZ) },
  {
    id: "loop-item2",
    kind: "slab",
    tone: "brand",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "[2]",
    labelSize: 7.5,
    ariaLabel: "Item atual na iteração do laço",
    enter: sinkTo(BZ),
  },
  { id: "loop-dial-base", kind: "slab", tone: "ink", r: 4, bevel: 0.8, enter: () => ({ h: 0 }) },
  {
    id: "loop-counter",
    kind: "cyl",
    tone: "brand",
    steps: 36,
    bevel: 0.8,
    knurl: 24,
    hatch: true,
    label: "i++",
    labelSize: 9.5,
    ariaLabel: "Tambor contador de índice i++",
    enter: (p) => ({ z: p.z + 28 }),
  },
  {
    id: "loop-guard",
    kind: "slab",
    tone: "ink",
    r: 3,
    steps: 4,
    bevel: 0.7,
    label: "i < n",
    labelSize: 8.5,
    ariaLabel: "Sensor de condição de parada i < n",
    enter: () => ({ h: 0 }),
  },
  { id: "loop-lamp-ped", kind: "slab", tone: "base", r: 2.5, bevel: 0.5, enter: () => ({ h: 0 }) },
  {
    id: "loop-lamp",
    kind: "cyl",
    tone: "ok",
    steps: 24,
    bevel: 0.5,
    knurl: 14,
    glow: true,
    ariaLabel: "Lâmpada de condição ativa do laço",
    enter: sinkTo(BZ),
  },
  { id: "loop-acc-base", kind: "slab", tone: "base", r: 4, bevel: 0.7, enter: () => ({ h: 0 }) },
  { id: "loop-acc0", kind: "slab", tone: "mid", r: 2, steps: 3, bevel: 0.5, enter: (p) => ({ z: p.z + 34 }) },
  { id: "loop-acc1", kind: "slab", tone: "brand", r: 2, steps: 3, bevel: 0.5, enter: (p) => ({ z: p.z + 38 }) },
  {
    id: "loop-acc2",
    kind: "slab",
    tone: "ok",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "ACCUM",
    labelSize: 8,
    spring: BOUNCY,
    ariaLabel: "Acumulador StringBuilder / soma total",
    enter: (p) => ({ z: p.z + 44 }),
  },

  /* Passo 5 — Estruturas de Dados: Array, ArrayList, HashSet & HashMap */
  { id: "col-arr-base", kind: "slab", tone: "ink", r: 3.5, bevel: 0.7, enter: () => ({ h: 0 }) },
  { id: "col-arr0", kind: "slab", tone: "mid", r: 1.5, steps: 3, bevel: 0.5, label: "0", labelSize: 7.5, enter: sinkTo(BZ) },
  { id: "col-arr1", kind: "slab", tone: "mid", r: 1.5, steps: 3, bevel: 0.5, label: "1", labelSize: 7.5, enter: sinkTo(BZ) },
  { id: "col-arr2", kind: "slab", tone: "mid", r: 1.5, steps: 3, bevel: 0.5, label: "2", labelSize: 7.5, enter: sinkTo(BZ) },
  {
    id: "col-arr-lock",
    kind: "slab",
    tone: "ink",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "ARRAY",
    labelSize: 7,
    ariaLabel: "Array contíguo de tamanho fixo",
    enter: sinkTo(BZ),
  },
  { id: "col-list-base", kind: "slab", tone: "base", r: 3.5, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "col-list-hdr",
    kind: "slab",
    tone: "brand",
    r: 2,
    steps: 3,
    bevel: 0.6,
    label: "LIST",
    labelSize: 7.5,
    ariaLabel: "ArrayList dinâmico expansível",
    enter: sinkTo(BZ),
  },
  { id: "col-list0", kind: "slab", tone: "mid", r: 1.5, steps: 3, bevel: 0.5, enter: sinkTo(BZ) },
  { id: "col-list1", kind: "slab", tone: "brand", r: 1.5, steps: 3, bevel: 0.5, enter: sinkTo(BZ) },
  {
    id: "col-list-add",
    kind: "slab",
    tone: "ok",
    r: 1.8,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "+ADD",
    labelSize: 6.5,
    spring: BOUNCY,
    ariaLabel: "Novo elemento inserido no fim do ArrayList",
    enter: (p) => ({ z: p.z + 32 }),
  },
  { id: "col-set-base", kind: "slab", tone: "base", r: 3.5, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "col-set-drum",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    hatch: true,
    label: "SET",
    labelSize: 8.5,
    ariaLabel: "Filtro HashSet de elementos únicos",
    enter: (p) => ({ z: p.z + 28 }),
  },
  {
    id: "col-set-uniq",
    kind: "slab",
    tone: "ok",
    r: 2,
    steps: 3,
    bevel: 0.5,
    label: "UNIQ",
    labelSize: 6.8,
    ariaLabel: "Elemento único aceito no HashSet",
    enter: sinkTo(BZ),
  },
  {
    id: "col-set-dup",
    kind: "slab",
    tone: "warn",
    r: 2,
    steps: 3,
    bevel: 0.4,
    label: "DUP",
    labelSize: 6.8,
    ariaLabel: "Duplicata barrada pelo HashSet",
    enter: sinkTo(BZ),
  },
  { id: "col-map-base", kind: "slab", tone: "base", r: 3.5, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "col-map-key",
    kind: "slab",
    tone: "brand",
    r: 2.2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "KEY",
    labelSize: 8,
    ariaLabel: "Chave de busca O(1) no HashMap",
    enter: sinkTo(BZ),
  },
  {
    id: "col-map-val",
    kind: "slab",
    tone: "ok",
    r: 2.2,
    steps: 3,
    bevel: 0.7,
    label: "MAP",
    labelSize: 8.5,
    ariaLabel: "Valor associado à chave no HashMap",
    enter: (p) => ({ z: p.z + 24 }),
  },

  /* Passo 6 — Disjuntor try / catch / finally + Enum */
  { id: "exc-try-base", kind: "slab", tone: "base", r: 4, bevel: 0.8, enter: () => ({ h: 0 }) },
  {
    id: "exc-try-zone",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 3,
    bevel: 0.6,
    label: "TRY",
    labelSize: 8.5,
    ariaLabel: "Bloco protegido try",
    enter: sinkTo(BZ),
  },
  {
    id: "exc-valve",
    kind: "cyl",
    tone: "warn",
    steps: 30,
    bevel: 0.7,
    knurl: 20,
    label: "TRIP",
    labelSize: 7.5,
    ariaLabel: "Válvula disjuntora de exceção",
    enter: (p) => ({ z: p.z + 26 }),
  },
  {
    id: "exc-err-block",
    kind: "slab",
    tone: "danger",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "ERROR",
    labelSize: 8,
    ariaLabel: "Bloco de falha interceptado (Exception)",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "exc-enum-chip",
    kind: "slab",
    tone: "ink",
    r: 3,
    steps: 3,
    bevel: 0.6,
    label: "ENUM",
    labelSize: 8,
    dots: { cols: 3, rows: 1, gap: 11, glow: true },
    ariaLabel: "Estados tipados com enum e java.time",
    enter: () => ({ h: 0 }),
  },
  { id: "exc-catch-pad", kind: "slab", tone: "base", r: 4, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "exc-catch-box",
    kind: "slab",
    tone: "warn",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "CATCH",
    labelSize: 8,
    ariaLabel: "Módulo catch de tratamento seguro",
    enter: sinkTo(BZ),
  },
  { id: "exc-finally-pad", kind: "slab", tone: "base", r: 4, bevel: 0.7, enter: () => ({ h: 0 }) },
  {
    id: "exc-finally-box",
    kind: "slab",
    tone: "ok",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "FINAL",
    labelSize: 8,
    ariaLabel: "Bloco finally / try-with-resources liberando recursos",
    enter: sinkTo(BZ),
  },
  {
    id: "exc-finally-lamp",
    kind: "cyl",
    tone: "ok",
    steps: 24,
    bevel: 0.5,
    knurl: 14,
    glow: true,
    ariaLabel: "Indicador de recurso fechado com segurança",
    enter: sinkTo(BZ),
  },

  /* Passo 7 — Java 25: Pipeline Stream (filter -> map -> collect) & Record Selado */
  { id: "stm-src-pad", kind: "slab", tone: "base", r: 3.5, bevel: 0.6, enter: () => ({ h: 0 }) },
  {
    id: "stm-src-box",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.6,
    label: "STREAM",
    labelSize: 7.5,
    ariaLabel: "Fonte imutável abrindo pipeline stream()",
    enter: sinkTo(BZ),
  },
  { id: "stm-pad1", kind: "slab", tone: "base", r: 3.5, bevel: 0.6, enter: () => ({ h: 0 }) },
  {
    id: "stm-filter",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    label: "FILTER",
    labelSize: 7.2,
    dots: { cols: 2, rows: 2, gap: 11, glow: true },
    ariaLabel: "Estágio intermediário filter(predicado)",
    enter: sinkTo(BZ),
  },
  { id: "stm-pad2", kind: "slab", tone: "base", r: 3.5, bevel: 0.6, enter: () => ({ h: 0 }) },
  {
    id: "stm-map",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "MAP",
    labelSize: 8,
    ariaLabel: "Estágio intermediário map(transformação)",
    enter: sinkTo(BZ),
  },
  { id: "stm-pad3", kind: "slab", tone: "base", r: 3.5, bevel: 0.6, enter: () => ({ h: 0 }) },
  {
    id: "stm-collect",
    kind: "slab",
    tone: "ok",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    label: "COLLECT",
    labelSize: 6.8,
    ariaLabel: "Operação terminal collect / toList()",
    enter: sinkTo(BZ),
  },
  { id: "rec-stand", kind: "slab", tone: "ink", r: 4.5, bevel: 0.9, enter: () => ({ h: 0 }) },
  {
    id: "rec-body",
    kind: "slab",
    tone: "brand",
    r: 3,
    steps: 4,
    bevel: 0.8,
    hatch: true,
    label: "RECORD",
    labelSize: 8.5,
    ariaLabel: "Record Java 25 imutável gerado pelo pipeline",
    enter: (p) => ({ z: p.z + 28 }),
  },
  {
    id: "rec-seal",
    kind: "cyl",
    tone: "ok",
    steps: 28,
    bevel: 0.6,
    knurl: 18,
    glow: true,
    label: "25",
    labelSize: 7.5,
    spring: BOUNCY,
    ariaLabel: "Selo de imutabilidade Java 25",
    enter: (p) => ({ z: p.z + 42 }),
  },
];

/* ── Construtores das 8 Poses (1 por módulo de TRACK_TOPICS.java) ──────────── */

function posePrimitivos(): Group {
  const g: Group = {
    "stack-tray": { x: 20, y: 26, w: 176, d: 152, z: BZ, h: 7 },
    "stack-hdr": { x: 26, y: 32, w: 164, d: 18, z: BZ + 7, h: 4, delay: 40 },
    "prim-heap-idle": { x: 210, y: 38, w: 68, d: 62, z: BZ, h: 5, delay: 120 },
    "prim-ovf-pad": { x: 210, y: 114, w: 68, d: 58, z: BZ, h: 6, delay: 160 },
    "prim-ovf": { x: 218, y: 122, w: 52, d: 42, z: BZ + 6, h: 18, delay: 260 },
  };
  for (const s of PRIMITIVE_SLOTS) {
    g[s.id] = {
      x: 28 + s.col * 41,
      y: 58 + s.row * 60,
      w: 35,
      d: 48,
      z: BZ + 7,
      h: s.h,
      delay: 70 + (s.col + s.row * 2) * 45,
    };
  }
  return g;
}

function poseWrappers(): Group {
  return {
    "stack-tray": { x: 20, y: 30, w: 88, d: 146, z: BZ, h: 7 },
    "stack-hdr": { x: 26, y: 36, w: 76, d: 16, z: BZ + 7, h: 4, delay: 30 },
    "wrap-ref-a": { x: 30, y: 60, w: 68, d: 28, z: BZ + 7, h: 14, delay: 90 },
    "wrap-ref-b": { x: 30, y: 98, w: 68, d: 28, z: BZ + 7, h: 14, delay: 150 },
    "wrap-ref-null": { x: 30, y: 136, w: 68, d: 28, z: BZ + 7, h: 10, delay: 210 },
    "heap-tray": { x: 144, y: 28, w: 136, d: 150, z: BZ, h: 7, delay: 50 },
    "heap-hdr": { x: 152, y: 34, w: 120, d: 16, z: BZ + 7, h: 4, delay: 90 },
    "heap-cache": { x: 156, y: 58, w: 112, d: 44, z: BZ + 7, h: 24, delay: 190 },
    "heap-new-a": { x: 156, y: 116, w: 52, d: 48, z: BZ + 7, h: 26, delay: 280 },
    "heap-new-b": { x: 216, y: 116, w: 52, d: 48, z: BZ + 7, h: 26, delay: 350 },
  };
}

function poseDecisoes(): Group {
  return {
    "cond-in-pad": { x: 22, y: 80, w: 62, d: 52, z: BZ, h: 7 },
    "cond-token": { x: 30, y: 88, w: 46, d: 36, z: BZ + 7, h: 18, delay: 80 },
    "cond-gate-body": { x: 108, y: 66, w: 70, d: 80, z: BZ, h: 24, delay: 130 },
    "cond-rotor": { x: 123, y: 86, w: 40, d: 40, z: BZ + 24, h: 12, delay: 220 },
    "cond-rail-ok": { x: 204, y: 34, w: 74, d: 62, z: BZ, h: 10, delay: 180 },
    "cond-box-ok": { x: 210, y: 42, w: 42, d: 46, z: BZ + 10, h: 22, delay: 310 },
    "cond-lamp-ok": { x: 256, y: 57, w: 16, d: 16, z: BZ + 10, h: 8, g: 1, delays: { g: 460 }, delay: 340 },
    "cond-rail-else": { x: 204, y: 118, w: 74, d: 62, z: BZ, h: 10, delay: 200 },
    "cond-box-else": { x: 210, y: 126, w: 42, d: 46, z: BZ + 10, h: 14, delay: 330 },
    "cond-lamp-else": { x: 256, y: 141, w: 16, d: 16, z: BZ + 10, h: 6, g: 0, delay: 350 },
  };
}

function posePoo(): Group {
  return {
    "poo-mold-base": { x: 20, y: 40, w: 78, d: 128, z: BZ, h: 8 },
    "poo-mold-stamp": { x: 34, y: 48, w: 50, d: 26, z: BZ + 8, h: 18, delay: 90 },
    "poo-mold-plate": { x: 28, y: 82, w: 62, d: 78, z: BZ + 8, h: 12, delay: 130 },
    "heap-tray": { x: 126, y: 26, w: 156, d: 156, z: BZ, h: 7, delay: 40 },
    "poo-super-base": { x: 136, y: 36, w: 136, d: 136, z: BZ + 7, h: 8, delay: 110 },
    "poo-super-tag": { x: 142, y: 42, w: 66, d: 22, z: BZ + 15, h: 6, delay: 180 },
    "poo-obj1-shell": { x: 142, y: 74, w: 66, d: 86, z: BZ + 15, h: 12, delay: 220 },
    "poo-private-core": { x: 155, y: 97, w: 40, d: 40, z: BZ + 27, h: 18, delay: 340 },
    "poo-iface-port": { x: 220, y: 42, w: 46, d: 76, z: BZ + 15, h: 24, delay: 290 },
    "poo-obj2-body": { x: 220, y: 126, w: 46, d: 36, z: BZ + 15, h: 16, delay: 320 },
  };
}

function poseLacos(): Group {
  return {
    "loop-belt": { x: 24, y: 36, w: 168, d: 44, z: BZ, h: 9 },
    "loop-item0": { x: 34, y: 44, w: 32, d: 28, z: BZ + 9, h: 14, delay: 90 },
    "loop-item1": { x: 82, y: 44, w: 32, d: 28, z: BZ + 9, h: 16, delay: 170 },
    "loop-item2": { x: 130, y: 44, w: 32, d: 28, z: BZ + 9, h: 18, delay: 250 },
    "loop-dial-base": { x: 24, y: 98, w: 64, d: 64, z: BZ, h: 10, delay: 70 },
    "loop-counter": { x: 34, y: 108, w: 44, d: 44, z: BZ + 10, h: 20, delay: 160 },
    "loop-guard": { x: 108, y: 106, w: 56, d: 48, z: BZ, h: 16, delay: 190 },
    "loop-lamp-ped": { x: 168, y: 116, w: 24, d: 28, z: BZ, h: 16, delay: 220 },
    "loop-lamp": { x: 172, y: 122, w: 16, d: 16, z: BZ + 16, h: 8, g: 1, delays: { g: 420 }, delay: 280 },
    "loop-acc-base": { x: 212, y: 44, w: 68, d: 96, z: BZ, h: 8, delay: 120 },
    "loop-acc0": { x: 222, y: 56, w: 48, d: 72, z: BZ + 8, h: 11, delay: 220 },
    "loop-acc1": { x: 222, y: 56, w: 48, d: 72, z: BZ + 20, h: 11, delay: 320 },
    "loop-acc2": { x: 222, y: 56, w: 48, d: 72, z: BZ + 32, h: 12, delay: 430 },
  };
}

function poseColecoes(): Group {
  return {
    /* Q1: Array fixo */
    "col-arr-base": { x: 20, y: 28, w: 116, d: 58, z: BZ, h: 7 },
    "col-arr0": { x: 26, y: 36, w: 22, d: 42, z: BZ + 7, h: 14, delay: 60 },
    "col-arr1": { x: 50, y: 36, w: 22, d: 42, z: BZ + 7, h: 14, delay: 100 },
    "col-arr2": { x: 74, y: 36, w: 22, d: 42, z: BZ + 7, h: 14, delay: 140 },
    "col-arr-lock": { x: 98, y: 36, w: 32, d: 42, z: BZ + 7, h: 18, delay: 180 },

    /* Q2: ArrayList expansível */
    "col-list-base": { x: 20, y: 114, w: 116, d: 62, z: BZ, h: 6, delay: 80 },
    "col-list-hdr": { x: 26, y: 122, w: 34, d: 46, z: BZ + 6, h: 16, delay: 140 },
    "col-list0": { x: 64, y: 124, w: 18, d: 42, z: BZ + 6, h: 14, delay: 190 },
    "col-list1": { x: 85, y: 124, w: 18, d: 42, z: BZ + 6, h: 16, delay: 240 },
    "col-list-add": { x: 106, y: 124, w: 24, d: 42, z: BZ + 6, h: 20, delay: 340 },

    /* Q3: HashSet de únicos */
    "col-set-base": { x: 158, y: 28, w: 120, d: 58, z: BZ, h: 7, delay: 100 },
    "col-set-drum": { x: 166, y: 35, w: 44, d: 44, z: BZ + 7, h: 22, delay: 200 },
    "col-set-uniq": { x: 216, y: 36, w: 28, d: 42, z: BZ + 7, h: 16, delay: 280 },
    "col-set-dup": { x: 248, y: 40, w: 24, d: 34, z: BZ + 7, h: 9, delay: 330 },

    /* Q4: HashMap chave -> valor */
    "col-map-base": { x: 158, y: 114, w: 120, d: 62, z: BZ, h: 7, delay: 120 },
    "col-map-key": { x: 166, y: 124, w: 42, d: 42, z: BZ + 7, h: 18, delay: 230 },
    "col-map-val": { x: 226, y: 124, w: 44, d: 42, z: BZ + 7, h: 24, delay: 320 },
  };
}

function poseExcecoes(): Group {
  return {
    "exc-try-base": { x: 24, y: 34, w: 192, d: 58, z: BZ, h: 8 },
    "exc-try-zone": { x: 32, y: 42, w: 60, d: 42, z: BZ + 8, h: 18, delay: 70 },
    "exc-valve": { x: 104, y: 43, w: 40, d: 40, z: BZ + 8, h: 20, delay: 160 },
    "exc-err-block": { x: 156, y: 42, w: 52, d: 42, z: BZ + 8, h: 26, delay: 240 },
    "exc-enum-chip": { x: 228, y: 42, w: 50, d: 42, z: BZ, h: 14, delay: 140 },
    "exc-catch-pad": { x: 26, y: 118, w: 84, d: 60, z: BZ, h: 8, delay: 180 },
    "exc-catch-box": { x: 34, y: 126, w: 68, d: 44, z: BZ + 8, h: 22, delay: 300 },
    "exc-finally-pad": { x: 140, y: 118, w: 96, d: 60, z: BZ, h: 8, delay: 220 },
    "exc-finally-box": { x: 148, y: 126, w: 56, d: 44, z: BZ + 8, h: 24, delay: 360 },
    "exc-finally-lamp": { x: 212, y: 140, w: 16, d: 16, z: BZ + 8, h: 8, g: 1, delays: { g: 480 }, delay: 400 },
  };
}

function poseJavaModerno(): Group {
  return {
    "stm-src-pad": { x: 20, y: 122, w: 80, d: 52, z: BZ, h: 6 },
    "stm-src-box": { x: 28, y: 130, w: 64, d: 36, z: BZ + 6, h: 14, delay: 60 },
    "stm-pad1": { x: 20, y: 38, w: 58, d: 60, z: BZ, h: 7, delay: 90 },
    "stm-filter": { x: 26, y: 46, w: 46, d: 44, z: BZ + 7, h: 20, delay: 150 },
    "stm-pad2": { x: 96, y: 38, w: 58, d: 60, z: BZ, h: 7, delay: 140 },
    "stm-map": { x: 102, y: 46, w: 46, d: 44, z: BZ + 7, h: 24, delay: 230 },
    "stm-pad3": { x: 172, y: 38, w: 58, d: 60, z: BZ, h: 7, delay: 190 },
    "stm-collect": { x: 178, y: 46, w: 46, d: 44, z: BZ + 7, h: 28, delay: 310 },
    "rec-stand": { x: 148, y: 116, w: 130, d: 64, z: BZ, h: 8, delay: 260 },
    "rec-body": { x: 156, y: 124, w: 84, d: 48, z: BZ + 8, h: 26, delay: 380 },
    "rec-seal": { x: 246, y: 136, w: 24, d: 24, z: BZ + 8, h: 12, g: 1, delays: { g: 560 }, delay: 490 },
  };
}

/* ── Cabos animados por passo (`WireDef[]`) ────────────────────────────────── */

const JAVA_WIRES: WireDef[] = [
  /* Passo 1: Stack refs -> Heap IntegerCache & novos objetos */
  {
    id: "w-wrap-cache",
    points: [
      [108, 74, BZ + 0.8],
      [126, 74, BZ + 0.8],
      [126, 80, BZ + 0.8],
      [144, 80, BZ + 0.8],
    ],
    steps: [1],
    tone: "ok",
  },
  {
    id: "w-wrap-new",
    points: [
      [108, 112, BZ + 0.8],
      [124, 112, BZ + 0.8],
      [124, 140, BZ + 0.8],
      [144, 140, BZ + 0.8],
    ],
    steps: [1],
    tone: "warn",
  },

  /* Passo 2: Desviador condicional bifurcando entre TRUE e ELSE */
  {
    id: "w-cond-in",
    points: [
      [84, 106, BZ + 0.8],
      [108, 106, BZ + 0.8],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-cond-ok",
    points: [
      [178, 92, BZ + 0.8],
      [191, 92, BZ + 0.8],
      [191, 65, BZ + 0.8],
      [204, 65, BZ + 0.8],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-cond-else",
    points: [
      [178, 120, BZ + 0.8],
      [191, 120, BZ + 0.8],
      [191, 149, BZ + 0.8],
      [204, 149, BZ + 0.8],
    ],
    steps: [2],
    tone: "ink",
  },

  /* Passo 3: Molde class instanciando na Heap */
  {
    id: "w-poo-new",
    points: [
      [98, 104, BZ + 0.8],
      [126, 104, BZ + 0.8],
    ],
    steps: [3],
    tone: "brand",
  },

  /* Passo 4: Ciclo do laço + saída para o acumulador */
  {
    id: "w-loop-feed",
    points: [
      [192, 58, BZ + 0.8],
      [212, 58, BZ + 0.8],
    ],
    steps: [4],
    tone: "ok",
  },
  {
    id: "w-loop-cycle",
    points: [
      [136, 106, BZ + 0.8],
      [136, 90, BZ + 0.8],
      [56, 90, BZ + 0.8],
      [56, 80, BZ + 0.8],
    ],
    steps: [4],
    tone: "brand",
  },

  /* Passo 5: HashMap conectando KEY -> VALUE */
  {
    id: "w-col-map",
    points: [
      [208, 145, BZ + 7.8],
      [226, 145, BZ + 7.8],
    ],
    steps: [5],
    tone: "brand",
  },

  /* Passo 6: Disjuntor desviando falha para CATCH -> FINALLY */
  {
    id: "w-exc-divert",
    points: [
      [124, 92, BZ + 0.8],
      [124, 105, BZ + 0.8],
      [68, 105, BZ + 0.8],
      [68, 118, BZ + 0.8],
    ],
    steps: [6],
    tone: "warn",
  },
  {
    id: "w-exc-finally",
    points: [
      [110, 148, BZ + 0.8],
      [140, 148, BZ + 0.8],
    ],
    steps: [6],
    tone: "ok",
  },

  /* Passo 7: Pipeline Stream (STREAM -> FILTER -> MAP -> COLLECT -> RECORD) */
  {
    id: "w-stm-src",
    points: [
      [50, 122, BZ + 0.8],
      [50, 98, BZ + 0.8],
    ],
    steps: [7],
    tone: "ink",
  },
  {
    id: "w-stm-f2m",
    points: [
      [78, 68, BZ + 0.8],
      [96, 68, BZ + 0.8],
    ],
    steps: [7],
    tone: "brand",
  },
  {
    id: "w-stm-m2c",
    points: [
      [154, 68, BZ + 0.8],
      [172, 68, BZ + 0.8],
    ],
    steps: [7],
    tone: "brand",
  },
  {
    id: "w-stm-c2r",
    points: [
      [201, 98, BZ + 0.8],
      [201, 116, BZ + 0.8],
    ],
    steps: [7],
    tone: "ok",
  },
];

/* ── Balões técnicos (`CalloutDef[]`) — máx 3 por passo, textos <= 25 chars ── */

const JAVA_CALLOUTS: CalloutDef[] = [
  /* Passo 0: Primitivos */
  { id: "c0-dbl", part: "prim-double", text: "double = 0.15 (64 bits)", tone: "brand", steps: [0], stem: 20 },
  { id: "c0-int", part: "prim-int", text: "int = 25 direto na Stack", tone: "ok", steps: [0], stem: 30 },
  { id: "c0-ovf", part: "prim-ovf", text: "estouro em MAX_VALUE + 1", tone: "warn", steps: [0], stem: 22 },

  /* Passo 1: Wrappers */
  { id: "c1-null", part: "wrap-ref-null", text: "null -> NPE no unboxing", tone: "danger", steps: [1], stem: 20 },
  { id: "c1-new", part: "heap-new-a", text: "200 cria novo: use equals", tone: "warn", steps: [1], stem: 22 },
  { id: "c1-cache", part: "heap-cache", text: "cache -128..127 (== ok)", tone: "ok", steps: [1], stem: 30 },

  /* Passo 2: Decisões */
  { id: "c2-in", part: "cond-token", text: "entrada: nota & freq", tone: "brand", steps: [2], stem: 20 },
  { id: "c2-gate", part: "cond-rotor", text: "curto-circuito && / ->", tone: "ink", steps: [2], stem: 28 },
  { id: "c2-ok", part: "cond-box-ok", text: "ramo ativo (sem break!)", tone: "ok", steps: [2], stem: 24 },

  /* Passo 3: POO */
  { id: "c3-mold", part: "poo-mold-plate", text: "molde class -> new", tone: "brand", steps: [3], stem: 20 },
  { id: "c3-priv", part: "poo-private-core", text: "private: estado blindado", tone: "ok", steps: [3], stem: 28 },
  { id: "c3-iface", part: "poo-iface-port", text: "interface: polimorfismo", tone: "brand", steps: [3], stem: 22 },

  /* Passo 4: Laços */
  { id: "c4-cnt", part: "loop-counter", text: "contador i++ no trilho", tone: "brand", steps: [4], stem: 20 },
  { id: "c4-grd", part: "loop-guard", text: "parada i < n evita loop", tone: "ink", steps: [4], stem: 28 },
  { id: "c4-acc", part: "loop-acc2", text: "StringBuilder acumula", tone: "ok", steps: [4], stem: 24 },

  /* Passo 5: Coleções */
  { id: "c5-lst", part: "col-list-hdr", text: "ArrayList cresce dinâmico", tone: "brand", steps: [5], stem: 20 },
  { id: "c5-map", part: "col-map-key", text: "HashMap: chave -> valor", tone: "ok", steps: [5], stem: 28 },
  { id: "c5-set", part: "col-set-uniq", text: "HashSet barra duplicatas", tone: "ok", steps: [5], stem: 22 },

  /* Passo 6: Exceções */
  { id: "c6-cat", part: "exc-catch-box", text: "catch captura e trata", tone: "warn", steps: [6], stem: 20 },
  { id: "c6-fin", part: "exc-finally-box", text: "finally fecha recursos", tone: "ok", steps: [6], stem: 28 },
  { id: "c6-err", part: "exc-err-block", text: "disjuntor isola falha", tone: "danger", steps: [6], stem: 22 },

  /* Passo 7: Java 25 */
  { id: "c7-src", part: "stm-src-box", text: "stream() sem mutar lista", tone: "ink", steps: [7], stem: 20 },
  { id: "c7-rec", part: "rec-body", text: "record final e imutável", tone: "ok", steps: [7], stem: 26 },
  { id: "c7-col", part: "stm-collect", text: "filter -> map -> collect", tone: "brand", steps: [7], stem: 22 },
];

/* ── Cena Isométrica Estável (8 passos) ────────────────────────────────────── */

const JAVA_SCENE = makeScene({
  parts: JAVA_PARTS,
  poses: [
    posePrimitivos(),
    poseWrappers(),
    poseDecisoes(),
    posePoo(),
    poseLacos(),
    poseColecoes(),
    poseExcecoes(),
    poseJavaModerno(),
  ],
  wires: JAVA_WIRES,
  callouts: JAVA_CALLOUTS,
  fit: LIVE_FIT,
  headroom: 52,
});

/* ── Passos Didáticos sincronizados com `TRACK_TOPICS.java` ────────────────── */

const JAVA_STEPS: TrackBenchStep[] = [
  {
    topicId: "primitivos-fundamentos",
    tag: "Primitivos",
    title: "8 Gavetas de Tamanho Fixo na Stack",
    text: "Os 8 tipos primitivos (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) guardam o valor binário bruto direto na gaveta da Stack — sem ponteiro para a Heap e sem custo de cabeçalho de objeto.",
    note: "Cada gaveta tem largura fixa em bits: somar `Integer.MAX_VALUE + 1` estoura os 32 bits silenciosamente para `-2147483648` (overflow em complemento de dois).",
    changes: [
      ["+", "8 gavetas medidas na Stack (8 a 64 bits) com valor imediato"],
      ["+", "Heap livre de alocações e sem cabos de referência"],
      ["~", "Alerta de teto fixo em 32 bits (overflow silencioso)"],
    ],
    code: `int idade = 25;        // 32 bits direto na Stack
double taxa = 0.15;    // 64 bits IEEE 754
boolean ativo = true;  // sem referência na Heap`,
  },
  {
    topicId: "wrappers-pegadinhas",
    tag: "Wrappers",
    title: "Stack vs Heap, IntegerCache & Unboxing Null",
    text: "Um Wrapper (`Integer`, `Double`, `Boolean`) deixa apenas uma referência na Stack conectada por cabo a um objeto na Heap. Valores entre `-128` e `127` reaproveitam o `IntegerCache`, mas `200` aloca instâncias separadas.",
    note: "Com objetos, `==` compara endereços dos cabos (verdadeiro em `100`, falso em `200`!) enquanto `.equals()` compara o conteúdo. E fazer unboxing de `Integer nulo` dispara `NullPointerException` na hora.",
    changes: [
      ["+", "Cabos de referência ligando slots da Stack a objetos na Heap"],
      ["+", "Módulo IntegerCache (-128..127) vs duas caixas Integer(200)"],
      ["~", "Slot NULL isolado alertando para NPE em autounboxing"],
    ],
    code: `Integer a = 100, b = 100; // mesmo objeto no CACHE
Integer x = 200, y = 200; // objetos distintos na Heap!
boolean ok = x.equals(y); // true (nunca use == aqui)`,
  },
  {
    topicId: "decisoes-condicionais",
    tag: "Decisões",
    title: "Desviador Lógico: Curto-Circuito && e switch ->",
    text: "O bloco de entrada atravessa o seletor central que avalia expressões booleanas ou padrões e energiza apenas o trilho correspondente (`TRUE` aceso em verde), mantendo o ramo alternativo desativado.",
    note: "No curto-circuito `obj != null && obj.ativo()`, se o primeiro teste falhar o segundo nem roda — evitando NPE. Já o `switch ->` moderno retorna valor direto e elimina quedas acidentais por falta de `break`.",
    changes: [
      ["+", "Portão seletor central avaliando a entrada em tempo real"],
      ["+", "Bifurcação por cabos entre trilho aprovado (aceso) e alternativo"],
    ],
    code: `String nivel = switch (nota) {
  case 9, 10 -> "Excelente";
  case 7, 8  -> "Aprovado";
  default    -> "Revisar";
};`,
  },
  {
    topicId: "classes-pilares-poo",
    tag: "POO",
    title: "Molde class & Os 4 Pilares na Heap",
    text: "À esquerda, a planta `class` define o contrato abstrato; a cada `new`, surgem instâncias sólidas na Heap apoiadas numa base compartilhada (`extends`), com núcleo `private` blindado e conector padronizado `interface`.",
    note: "Encapsular campos como `private` impede mutações inválidas de fora; programar voltado à `interface` permite trocar implementações inteiras mantendo o mesmo encaixe polimórfico.",
    changes: [
      ["+", "Molde CLASS + prensa NEW instanciando objetos na Heap"],
      ["+", "Núcleo cilíndrico PRIVATE blindado sobre base SUPER"],
      ["+", "Barramento INTERFACE unificando objetos polimórficos"],
    ],
    code: `public interface Pagavel { BigDecimal valor(); }
public class Boleto extends Titulo implements Pagavel {
  private final BigDecimal total;
  public BigDecimal valor() { return total; }
}`,
  },
  {
    topicId: "lacos-repeticao",
    tag: "Laços",
    title: "Esteira Cíclica for / while & Acumulador",
    text: "O tambor contador `i++` avança item a item sobre a esteira enquanto o sensor `i < n` permanece verde, empilhando o resultado processado num único acumulador na saída.",
    note: "Concatenar `texto += item` dentro de um laço recria milhares de Strings descartáveis na Heap; empilhar num `StringBuilder` (ou somador primitivo) mantém memória limpa e tempo linear.",
    changes: [
      ["+", "Esteira com blocos indexados [0]..[2] + tambor contador i++"],
      ["+", "Sensor de parada i < n realimentando o ciclo com segurança"],
      ["+", "Torre acumuladora empilhando resultados sem lixo na Heap"],
    ],
    code: `var sb = new StringBuilder();
for (int i = 0; i < itens.size(); i++) {
  sb.append(itens.get(i)).append(';');
}`,
  },
  {
    topicId: "estruturas-dados",
    tag: "Coleções",
    title: "Array Fixo, ArrayList, HashSet & HashMap",
    text: "Compare na mesma bancada as 4 estruturas essenciais: a régua rígida de `Array`, a fila expansível do `ArrayList`, o tambor filtrante de únicos do `HashSet` e os pares `KEY -> MAP` ligados em `O(1)`.",
    note: "Para funcionar bem em `HashSet` e como chave de `HashMap`, a classe precisa respeitar o contrato `equals()` + `hashCode()`: objetos iguais devem cair sempre no mesmo balde de hash.",
    changes: [
      ["+", "Régua ARRAY trava tamanho vs LIST expandindo com +ADD"],
      ["+", "Tambor SET aceitando UNIQ e barrando duplicata DUP"],
      ["+", "Ponte direta KEY -> MAP para busca instantânea por chave"],
    ],
    code: `List<String> fila = new ArrayList<>();
Set<String> unicos = new HashSet<>(fila);
Map<String, Integer> estoque = Map.of("SKU-1", 42);`,
  },
  {
    topicId: "excecoes-enums-datas",
    tag: "Exceções",
    title: "Disjuntor try / catch / finally & Tipos Seguros",
    text: "Quando um bloco `ERROR` surge na linha `TRY`, a válvula disjuntora intercepta o curto, desvia o fluxo por cabo para tratamento estruturado em `CATCH` e garante a passagem final por `FINALLY`.",
    note: "Nunca engula exceções com `catch` vazio! Prefira `try-with-resources` (`AutoCloseable`) para fechar conexões e arquivos automaticamente mesmo se uma falha estourar no meio.",
    changes: [
      ["+", "Válvula TRIP bloqueando o bloco vermelho ERROR na linha TRY"],
      ["+", "Desvio controlado para CATCH seguido de fechamento em FINAL"],
      ["+", "Módulo ENUM representando estados e datas imutáveis"],
    ],
    code: `try (var arq = Files.newBufferedReader(path)) {
  return arq.readLine();
} catch (IOException e) {
  log.warn("Falha ao ler {}", path, e);
  return "";
}`,
  },
  {
    topicId: "java-moderno-projetos",
    tag: "Java 25",
    title: "Pipeline de Streams & Records Imutáveis",
    text: "A coleção de origem permanece intacta enquanto os dados fluem pela linha declarativa `FILTER -> MAP -> COLLECT`, consolidando o resultado num `record` imutável timbrado com o selo Java 25.",
    note: "`record` gera construtor canônico, acessores, `equals()`, `hashCode()` e `toString()` sem código repetitivo — par perfeito para DTOs limpos e pipelines funcionais sem efeito colateral.",
    changes: [
      ["+", "Três estágios encadeados FILTER -> MAP -> COLLECT sem mutar a fonte"],
      ["+", "Bloco RECORD imutável cravado com selo luminoso Java 25"],
    ],
    code: `public record PedidoAtivo(String cliente, BigDecimal total) {}
var ativos = pedidos.stream()
  .filter(Pedido::pago)
  .map(p -> new PedidoAtivo(p.cliente(), p.total()))
  .toList();`,
  },
];

/* ── Mapa de clique nas peças 3D -> índice do passo (0..7) ─────────────────── */

const JAVA_PART_TO_STEP: Record<string, number> = {
  /* Passo 0: Primitivos */
  "stack-tray": 0,
  "stack-hdr": 0,
  "prim-byte": 0,
  "prim-short": 0,
  "prim-int": 0,
  "prim-long": 0,
  "prim-float": 0,
  "prim-double": 0,
  "prim-char": 0,
  "prim-bool": 0,
  "prim-heap-idle": 0,
  "prim-ovf": 0,

  /* Passo 1: Wrappers */
  "wrap-ref-a": 1,
  "wrap-ref-b": 1,
  "wrap-ref-null": 1,
  "heap-tray": 1,
  "heap-hdr": 1,
  "heap-cache": 1,
  "heap-new-a": 1,
  "heap-new-b": 1,

  /* Passo 2: Decisões */
  "cond-token": 2,
  "cond-gate-body": 2,
  "cond-rotor": 2,
  "cond-box-ok": 2,
  "cond-lamp-ok": 2,
  "cond-box-else": 2,

  /* Passo 3: POO */
  "poo-mold-stamp": 3,
  "poo-mold-plate": 3,
  "poo-super-base": 3,
  "poo-super-tag": 3,
  "poo-private-core": 3,
  "poo-iface-port": 3,
  "poo-obj2-body": 3,

  /* Passo 4: Laços */
  "loop-belt": 4,
  "loop-item0": 4,
  "loop-item1": 4,
  "loop-item2": 4,
  "loop-counter": 4,
  "loop-guard": 4,
  "loop-lamp": 4,
  "loop-acc2": 4,

  /* Passo 5: Coleções */
  "col-arr0": 5,
  "col-arr1": 5,
  "col-arr2": 5,
  "col-arr-lock": 5,
  "col-list-hdr": 5,
  "col-list-add": 5,
  "col-set-drum": 5,
  "col-set-uniq": 5,
  "col-set-dup": 5,
  "col-map-key": 5,
  "col-map-val": 5,

  /* Passo 6: Exceções */
  "exc-try-zone": 6,
  "exc-valve": 6,
  "exc-err-block": 6,
  "exc-enum-chip": 6,
  "exc-catch-box": 6,
  "exc-finally-box": 6,
  "exc-finally-lamp": 6,

  /* Passo 7: Java 25 */
  "stm-src-box": 7,
  "stm-filter": 7,
  "stm-map": 7,
  "stm-collect": 7,
  "rec-body": 7,
  "rec-seal": 7,
};

export const JAVA_BENCH: TrackBenchSpec = {
  slug: "java",
  benchTitle: "Bancada JVM · Stack, Heap & Objetos",
  benchSubtitle: "Veja onde cada tipo primitivo, referência Wrapper, objeto POO e Stream vive na memória",
  scene: JAVA_SCENE,
  steps: JAVA_STEPS,
  partToStep: JAVA_PART_TO_STEP,
};
