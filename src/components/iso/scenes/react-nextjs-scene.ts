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

const REACT_NEXTJS_PARTS: PartDef[] = [
  /* ── Passo 0: UI = f(state) & reconciliação por key={id} ────────────── */
  { id: "rx-state", kind: "slab", tone: "brand", r: 4, bevel: 0.8, hatch: true, label: "STATE", labelSize: 8.5, ariaLabel: "Bloco de entrada state e props", enter: () => ({ h: 0 }) },
  { id: "rx-fn", kind: "slab", tone: "ink", r: 5, bevel: 1, label: "F(STATE)", labelSize: 8, dots: { cols: 2, rows: 2, gap: 14, glow: true }, ariaLabel: "Função componente pura", enter: () => ({ h: 0 }) },
  { id: "rx-k1", kind: "slab", tone: "ok", r: 3, bevel: 0.7, label: "KEY:A1", labelSize: 8, ariaLabel: "Card reconciliado key a1", enter: sinkTo(BZ) },
  { id: "rx-k2", kind: "slab", tone: "ok", r: 3, bevel: 0.7, label: "KEY:B2", labelSize: 8, ariaLabel: "Card reconciliado key b2", enter: sinkTo(BZ) },
  { id: "rx-k3", kind: "slab", tone: "ok", r: 3, bevel: 0.8, hatch: true, label: "KEY:C3", labelSize: 8, ariaLabel: "Card reconciliado key c3", enter: sinkTo(BZ) },

  /* ── Passo 1: Imutabilidade em useState (PREV → NEXT → Render) ──────── */
  { id: "us-prev", kind: "slab", tone: "mid", r: 4, bevel: 0.7, label: "PREV", labelSize: 8.5, ariaLabel: "Snapshot anterior preservado", enter: () => ({ h: 0 }) },
  { id: "us-next", kind: "slab", tone: "brand", r: 5, bevel: 0.9, hatch: true, glow: true, label: "NEXT REF", labelSize: 8, ariaLabel: "Novo snapshot imutável useState", spring: BOUNCY, enter: (p) => ({ z: p.z + 26 }) },
  { id: "us-view", kind: "slab", tone: "ok", r: 4, bevel: 0.8, label: "RENDER ✓", labelSize: 8, dots: { cols: 2, rows: 3, gap: 16, glow: true }, ariaLabel: " Árvore re-renderizada de forma limpa", enter: sinkTo(BZ) },

  /* ── Passo 2: useEffect sincronizando + válvula CLEANUP ─────────────── */
  { id: "ef-comp", kind: "slab", tone: "brand", r: 5, bevel: 0.9, label: "[DEPS]", labelSize: 8.5, dots: { cols: 2, rows: 2, gap: 16, glow: true }, ariaLabel: "Componente com array de dependências", enter: () => ({ h: 0 }) },
  { id: "ef-valve", kind: "cyl", tone: "warn", steps: 32, bevel: 0.7, knurl: 24, glow: true, label: "CLEANUP", labelSize: 7, ariaLabel: "Válvula AbortController e cleanup", spring: BOUNCY, enter: (p) => ({ z: p.z + 26 }) },
  { id: "ef-ext", kind: "slab", tone: "ink", r: 5, bevel: 1, hatch: true, label: "FETCH API", labelSize: 8, ariaLabel: "Sistema externo sincronizado", enter: () => ({ h: 0 }) },

  /* ── Passo 3: Fronteira física RSC Server (DB) → Client Island ──────── */
  { id: "rsc-db0", kind: "cyl", tone: "mid", steps: 34, bevel: 0.7, knurl: 20, ariaLabel: "Disco inferior do banco de dados", enter: (p) => ({ z: p.z + 28 }) },
  { id: "rsc-db1", kind: "cyl", tone: "brand", steps: 34, bevel: 0.8, knurl: 20, hatch: true, label: "DB", labelSize: 9, ariaLabel: "Banco de dados lido no servidor", bias: 1, enter: (p) => ({ z: p.z + 32 }) },
  { id: "rsc-server", kind: "slab", tone: "ink", r: 5, bevel: 1, label: "SERVER RSC", labelSize: 7.5, dots: { cols: 3, rows: 1, gap: 14, glow: true }, ariaLabel: "React Server Component", enter: () => ({ h: 0 }) },
  { id: "rsc-boundary", kind: "slab", tone: "warn", r: 2, bevel: 0.5, hatch: true, ariaLabel: "Fronteira de serialização Server/Client", enter: () => ({ h: 0 }) },
  { id: "rsc-client", kind: "slab", tone: "ok", r: 6, bevel: 0.9, label: "CLIENT", labelSize: 8.5, ariaLabel: "Ilha interativa 'use client'", enter: () => ({ h: 0 }) },
  { id: "rsc-btn", kind: "slab", tone: "brand", r: 3, bevel: 0.8, hatch: true, glow: true, label: "ONCLICK", labelSize: 7.5, ariaLabel: "Controle interativo hidratado no cliente", spring: BOUNCY, bias: 1, enter: (p) => ({ z: p.z + 22 }) },

  /* ── Passo 4: Dashboard completo (KPIs + Data Table + Kanban) ───────── */
  { id: "dash-base", kind: "slab", tone: "base", r: 6, bevel: 0.8, ariaLabel: "Base do dashboard administrativo", enter: () => ({ h: 0 }) },
  { id: "dash-kpi1", kind: "slab", tone: "brand", r: 2.5, bevel: 0.6, label: "KPI MRR", labelSize: 7.5, ariaLabel: "Card de indicador MRR", bias: 1, enter: sinkTo(BZ) },
  { id: "dash-kpi2", kind: "slab", tone: "ok", r: 2.5, bevel: 0.6, label: "KPI +18%", labelSize: 7.5, ariaLabel: "Card de crescimento", bias: 1, enter: sinkTo(BZ) },
  { id: "dash-kpi3", kind: "slab", tone: "mid", r: 2.5, bevel: 0.6, label: "USERS", labelSize: 7.5, ariaLabel: "Card de usuários ativos", bias: 1, enter: sinkTo(BZ) },
  { id: "dash-table", kind: "slab", tone: "ink", r: 4, bevel: 0.8, label: "DATA TABLE", labelSize: 7.5, dots: { cols: 3, rows: 3, gap: 16, glow: true }, ariaLabel: "Tabela paginada por searchParams", bias: 1, enter: sinkTo(BZ) },
  { id: "dash-kb1", kind: "slab", tone: "mid", r: 3, bevel: 0.7, hatch: true, label: "TODO", labelSize: 8, ariaLabel: "Coluna Kanban a fazer", bias: 1, enter: sinkTo(BZ) },
  { id: "dash-kb2", kind: "slab", tone: "ok", r: 3, bevel: 0.8, hatch: true, glow: true, label: "DONE", labelSize: 8, ariaLabel: "Coluna Kanban concluído", bias: 1, enter: sinkTo(BZ) },
];

const step0DeclarativeUi = (): Group => ({
  "rx-state": { x: 24, y: 66, w: 62, d: 74, z: BZ, h: 22, delay: 0 },
  "rx-fn": { x: 104, y: 54, w: 66, d: 98, z: BZ, h: 30, delay: 100 },
  "rx-k1": { x: 190, y: 32, w: 86, d: 42, z: BZ, h: 14, delay: 200 },
  "rx-k2": { x: 190, y: 84, w: 86, d: 42, z: BZ, h: 14, delay: 260 },
  "rx-k3": { x: 190, y: 136, w: 86, d: 42, z: BZ, h: 14, delay: 320 },
});

const step1Immutability = (): Group => ({
  "us-prev": { x: 26, y: 52, w: 72, d: 98, z: BZ, h: 14, delay: 0 },
  "us-next": { x: 114, y: 44, w: 78, d: 114, z: BZ, h: 24, g: 1, delay: 140 },
  "us-view": { x: 210, y: 48, w: 66, d: 106, z: BZ, h: 20, delay: 270 },
});

const step2EffectsCleanup = (): Group => ({
  "ef-comp": { x: 24, y: 44, w: 84, d: 116, z: BZ, h: 22, delay: 0 },
  "ef-valve": { x: 128, y: 78, w: 48, d: 48, z: BZ, h: 20, g: 1, delay: 150 },
  "ef-ext": { x: 196, y: 44, w: 80, d: 116, z: BZ, h: 38, delay: 240 },
});

const step3RscArchitecture = (): Group => ({
  "rsc-db0": { x: 28, y: 118, w: 52, d: 52, z: BZ, h: 12, delay: 0 },
  "rsc-db1": { x: 28, y: 118, w: 52, d: 52, z: BZ + 14, h: 12, delay: 80 },
  "rsc-server": { x: 28, y: 42, w: 102, d: 64, z: BZ, h: 30, delay: 140 },
  "rsc-boundary": { x: 144, y: 32, w: 12, d: 146, z: BZ, h: 10, delay: 200 },
  "rsc-client": { x: 168, y: 42, w: 108, d: 126, z: BZ, h: 14, delay: 260 },
  "rsc-btn": { x: 192, y: 86, w: 60, d: 52, z: BZ + 14, h: 14, g: 1, delay: 350 },
});

const step4Dashboard = (): Group => ({
  "dash-base": { x: 22, y: 24, w: 256, d: 162, z: BZ, h: 6, delay: 0 },
  "dash-kpi1": { x: 32, y: 34, w: 74, d: 32, z: BZ + 6, h: 12, delay: 80 },
  "dash-kpi2": { x: 113, y: 34, w: 74, d: 32, z: BZ + 6, h: 12, delay: 130 },
  "dash-kpi3": { x: 194, y: 34, w: 74, d: 32, z: BZ + 6, h: 12, delay: 180 },
  "dash-table": { x: 32, y: 76, w: 120, d: 98, z: BZ + 6, h: 14, delay: 240 },
  "dash-kb1": { x: 162, y: 76, w: 50, d: 98, z: BZ + 6, h: 16, delay: 300 },
  "dash-kb2": { x: 218, y: 76, w: 50, d: 98, z: BZ + 6, h: 20, g: 1, delay: 350 },
});

const REACT_NEXTJS_WIRES: WireDef[] = [
  {
    id: "w-rx-in",
    points: [
      [86, 103, BZ + 0.6],
      [104, 103, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "w-rx-o1",
    points: [
      [170, 84, BZ + 0.6],
      [180, 84, BZ + 0.6],
      [180, 53, BZ + 0.6],
      [190, 53, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-rx-o2",
    points: [
      [170, 105, BZ + 0.6],
      [190, 105, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-rx-o3",
    points: [
      [170, 126, BZ + 0.6],
      [180, 126, BZ + 0.6],
      [180, 157, BZ + 0.6],
      [190, 157, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-us-1",
    points: [
      [98, 101, BZ + 0.6],
      [114, 101, BZ + 0.6],
    ],
    steps: [1],
    tone: "brand",
  },
  {
    id: "w-us-2",
    points: [
      [192, 101, BZ + 0.6],
      [210, 101, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },
  {
    id: "w-ef-1",
    points: [
      [108, 102, BZ + 0.6],
      [128, 102, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-ef-2",
    points: [
      [176, 102, BZ + 0.6],
      [196, 102, BZ + 0.6],
    ],
    steps: [2],
    tone: "warn",
  },
  {
    id: "w-rsc-db",
    points: [
      [54, 118, BZ + 0.6],
      [54, 106, BZ + 0.6],
    ],
    steps: [3],
    tone: "brand",
  },
  {
    id: "w-rsc-stream",
    points: [
      [130, 74, BZ + 0.6],
      [168, 74, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },
];

const REACT_NEXTJS_CALLOUTS: CalloutDef[] = [
  /* Passo 0 */
  { id: "rn-0a", part: "rx-state", text: "props + dados de entrada", tone: "brand", steps: [0] },
  { id: "rn-0b", part: "rx-fn", text: "componente puro f(state)", tone: "ink", steps: [0], stem: 24 },
  { id: "rn-0c", part: "rx-k3", text: "key={item.id} estável", tone: "ok", steps: [0] },

  /* Passo 1 */
  { id: "rn-1a", part: "us-prev", text: "snapshot anterior intacto", tone: "ink", steps: [1] },
  { id: "rn-1b", part: "us-next", text: "setState cria nova ref", tone: "brand", steps: [1], stem: 24 },
  { id: "rn-1c", part: "us-view", text: "Object.is dispara render", tone: "ok", steps: [1] },

  /* Passo 2 */
  { id: "rn-2a", part: "ef-comp", text: "useEffect · sincronia", tone: "brand", steps: [2] },
  { id: "rn-2b", part: "ef-valve", text: "cleanup + AbortController", tone: "warn", steps: [2], stem: 24 },
  { id: "rn-2c", part: "ef-ext", text: "API externa sem race bug", tone: "ink", steps: [2] },

  /* Passo 3 */
  { id: "rn-3a", part: "rsc-server", text: "RSC no server · 0KB JS", tone: "ink", steps: [3], stem: 22 },
  { id: "rn-3b", part: "rsc-boundary", text: "fronteira HTML + props", tone: "warn", steps: [3] },
  { id: "rn-3c", part: "rsc-btn", text: "'use client' interativo", tone: "ok", steps: [3], stem: 22 },

  /* Passo 4 */
  { id: "rn-4a", part: "dash-kpi2", text: "KPIs em Suspense / cache", tone: "ok", steps: [4], stem: 22 },
  { id: "rn-4b", part: "dash-table", text: "Data Table + URL params", tone: "ink", steps: [4] },
  { id: "rn-4c", part: "dash-kb2", text: "Kanban · UI otimista", tone: "brand", steps: [4] },
];

export const REACT_NEXTJS_BENCH: TrackBenchSpec = {
  slug: "react-nextjs",
  benchTitle: "Bancada React & Next.js · Estado, Hooks & App Router",
  benchSubtitle: "Linha declarativa onde UI = f(state), snapshots imutáveis, ciclo de useEffect, fronteira RSC Server/Client e Dashboard ganham volume",
  scene: makeScene({
    parts: REACT_NEXTJS_PARTS,
    poses: [
      step0DeclarativeUi(),
      step1Immutability(),
      step2EffectsCleanup(),
      step3RscArchitecture(),
      step4Dashboard(),
    ],
    wires: REACT_NEXTJS_WIRES,
    callouts: REACT_NEXTJS_CALLOUTS,
    fit: LIVE_FIT,
    headroom: 52,
  }),
  steps: [
    {
      topicId: "ui-declarativa-componentes",
      tag: "UI = f(state)",
      title: "UI como projeção pura do estado e keys estáveis",
      text: "Em vez de caçar elementos manualmente no DOM, entregamos o bloco STATE à função componente e ela projeta a árvore de cards resultante. Cada item carrega sua key={item.id} estável para o React reconciliar sem perder foco ou estado.",
      note: "Evite usar o índice do array como key quando a lista pode filtrar, reordenar ou remover itens.",
      changes: [
        ["+", "Bloco STATE atravessando a função componente pura"],
        ["+", "Árvore de cards projetada com chaves key={id} estáveis"],
      ],
      code: `export function CourseList({ items }: Props) {\n  return items.map((c) => <CourseCard key={c.id} course={c} />);\n}`,
    },
    {
      topicId: "estado-imutabilidade-forms",
      tag: "useState",
      title: "Snapshots imutáveis: PREV preservado, NEXT dispara render",
      text: "Mutar o objeto atual com push() mantém o mesmo endereço de memória e o React ignora a mudança. Com useState, preservamos o snapshot PREV intacto e criamos uma nova referência NEXT que aciona um re-render previsível.",
      note: "Derive valores calculados (como total ou itens filtrados) durante o render em vez de criar estados duplicados.",
      changes: [
        ["+", "Snapshot PREV preservado ao lado da nova referência NEXT"],
        ["+", "Comparação Object.is disparando atualização limpa da UI"],
      ],
      code: `const [tasks, setTasks] = useState(initial);\nconst add = (t: Task) => setTasks((prev) => [...prev, t]);`,
    },
    {
      topicId: "efeitos-fetch-hooks",
      tag: "useEffect",
      title: "Sincronização com sistemas externos e válvula cleanup",
      text: "useEffect conecta o componente a recursos fora do React (APIs, timers, WebSockets) quando [deps] muda. No meio do cabo, a válvula CLEANUP com AbortController corta requisições antigas ao desmontar ou trocar de filtro.",
      note: "Eventos do usuário (cliques e envios de form) pertencem a event handlers, não a useEffect.",
      changes: [
        ["+", "Componente conectado à API externa guiado por [deps]"],
        ["+", "Válvula CLEANUP cancelando efeitos obsoletos sem race condition"],
      ],
      code: `useEffect(() => {\n  const ctrl = new AbortController();\n  fetch(url, { signal: ctrl.signal }).then(/* ... */);\n  return () => ctrl.abort();\n}, [url]);`,
    },
    {
      topicId: "context-nextjs-arquitetura",
      tag: "RSC & Router",
      title: "Fronteira Server / Client no Next.js App Router",
      text: "Uma divisória física corta a bancada: à esquerda, Server Components (RSC) consultam o banco direto no servidor sem adicionar 1 byte ao bundle JS. Pela fronteira seguem apenas HTML e props serializáveis até a ilha 'use client' interativa à direita.",
      note: "Mantenha 'use client' nas folhas interativas (botões, filtros, modais) para preservar o carregamento leve da página.",
      changes: [
        ["+", "Zona SERVER lendo direto do DB com zero JS no cliente"],
        ["+", "Fronteira de serialização alimentando a ilha 'use client'"],
      ],
      code: `// Server Component (padrão no App Router)\nexport default async function Page() {\n  const stats = await db.metrics.findMany();\n  return <InteractiveChart initialData={stats} />;\n}`,
    },
    {
      topicId: "projetos-frontend-moderno",
      tag: "Dashboard",
      title: "Dashboard em produção: KPIs, Data Table e Kanban",
      text: "Toda a arquitetura converge em um painel administrativo real: cartões de KPI carregados em paralelo no topo, Data Table sincronizada à URL para filtros compartilháveis e colunas Kanban com atualização otimista instantânea.",
      note: "Guardar página, busca e ordenação em searchParams da URL permite compartilhar links exatos e usar Voltar/Avançar.",
      changes: [
        ["+", "Linha de KPIs combinada com Data Table paginada via URL"],
        ["+", "Colunas Kanban TODO e DONE com feedback otimista"],
      ],
      code: `// URL como fonte da verdade: ?q=react&page=2\nconst page = Number(searchParams.page ?? 1);`,
    },
  ],
  partToStep: {
    "rx-state": 0,
    "rx-fn": 0,
    "rx-k1": 0,
    "rx-k2": 0,
    "rx-k3": 0,
    "us-prev": 1,
    "us-next": 1,
    "us-view": 1,
    "ef-comp": 2,
    "ef-valve": 2,
    "ef-ext": 2,
    "rsc-db0": 3,
    "rsc-db1": 3,
    "rsc-server": 3,
    "rsc-boundary": 3,
    "rsc-client": 3,
    "rsc-btn": 3,
    "dash-base": 4,
    "dash-kpi1": 4,
    "dash-kpi2": 4,
    "dash-kpi3": 4,
    "dash-table": 4,
    "dash-kb1": 4,
    "dash-kb2": 4,
  },
};
