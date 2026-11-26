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

const PARTS: PartDef[] = [
  // Passo 0 · Load Balancer & Escala Horizontal Stateless
  {
    id: "lb-node",
    kind: "slab",
    tone: "brand",
    r: 4.5,
    bevel: 1,
    label: "LB",
    labelSize: 8.5,
    dots: { cols: 3, rows: 1, gap: 10, glow: true },
    ariaLabel: "Load Balancer L7 distribuindo tráfego entre réplicas saudáveis",
    enter: () => ({ h: 0 }),
  },
  {
    id: "api-1",
    kind: "slab",
    tone: "ok",
    r: 3.5,
    bevel: 0.8,
    glow: true,
    label: "API 1",
    labelSize: 7.2,
    ariaLabel: "Réplica horizontal stateless API 1 saudável",
    enter: sinkTo(BZ),
  },
  {
    id: "api-2",
    kind: "slab",
    tone: "ok",
    r: 3.5,
    bevel: 0.8,
    glow: true,
    label: "API 2",
    labelSize: 7.2,
    ariaLabel: "Réplica horizontal stateless API 2 saudável",
    enter: sinkTo(BZ),
  },
  {
    id: "api-3",
    kind: "slab",
    tone: "danger",
    r: 3.5,
    bevel: 0.8,
    hatch: true,
    label: "503 OFF",
    labelSize: 6.8,
    ariaLabel: "Nó degradado isolado automaticamente pelo Health Check",
    enter: sinkTo(BZ),
  },

  // Passo 1 · Edge CDN & Redis Cache-Aside
  {
    id: "cdn-edge",
    kind: "slab",
    tone: "brand",
    r: 3.5,
    bevel: 0.8,
    label: "CDN",
    labelSize: 7.8,
    ariaLabel: "Nó de borda CDN servindo ativos perto do usuário",
    enter: sinkTo(BZ),
  },
  {
    id: "redis-cache",
    kind: "cyl",
    tone: "ok",
    steps: 34,
    bevel: 0.7,
    knurl: 24,
    glow: true,
    spring: BOUNCY,
    label: "REDIS",
    labelSize: 7.2,
    ariaLabel: "Cache em memória respondendo Cache Hit em 2ms",
    enter: (p) => ({ z: p.z + 36 }),
  },

  // Passo 2 · Primary, Read Replica & Shards por Hash
  {
    id: "db-primary",
    kind: "cyl",
    tone: "brand",
    steps: 34,
    bevel: 0.8,
    knurl: 24,
    label: "PRIMARY",
    labelSize: 6.6,
    ariaLabel: "Banco Primary recebendo escritas",
    enter: (p) => ({ z: p.z + 36 }),
  },
  {
    id: "db-replica",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    label: "REPLICA",
    labelSize: 6.6,
    ariaLabel: "Read Replica absorvendo consultas de leitura",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "shard-router",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "HASH % N",
    labelSize: 6.6,
    ariaLabel: "Roteador de particionamento horizontal por shard key",
    enter: () => ({ h: 0 }),
  },
  {
    id: "shard-a",
    kind: "cyl",
    tone: "brand",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    label: "SHARD 1",
    labelSize: 6.6,
    ariaLabel: "Partição horizontal Shard 1",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "shard-b",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    label: "SHARD 2",
    labelSize: 6.6,
    ariaLabel: "Partição horizontal Shard 2",
    enter: (p) => ({ z: p.z + 34 }),
  },

  // Passo 3 · Token Bucket, Fila Assíncrona + DLQ & Circuit Breaker
  {
    id: "token-bucket",
    kind: "cyl",
    tone: "brand",
    steps: 30,
    bevel: 0.7,
    knurl: 22,
    label: "BUCKET",
    labelSize: 6.8,
    ariaLabel: "Limitador Token Bucket suavizando rajadas de tráfego",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "msg-queue",
    kind: "slab",
    tone: "ok",
    r: 3.5,
    bevel: 0.8,
    label: "QUEUE",
    labelSize: 7.2,
    dots: { cols: 3, rows: 1, gap: 11, glow: true },
    ariaLabel: "Fila de mensagens assíncrona absorvendo picos",
    enter: sinkTo(BZ),
  },
  {
    id: "dlq-bin",
    kind: "slab",
    tone: "danger",
    r: 3,
    bevel: 0.7,
    hatch: true,
    label: "DLQ",
    labelSize: 7.2,
    ariaLabel: "Dead-Letter Queue isolando mensagens com falha",
    enter: sinkTo(BZ),
  },
  {
    id: "breaker-sw",
    kind: "slab",
    tone: "warn",
    r: 4,
    bevel: 0.9,
    label: "BREAKER",
    labelSize: 6.8,
    ariaLabel: "Circuit Breaker protegendo serviços externos lentos",
    enter: () => ({ h: 0 }),
  },

  // Passo 4 · Sinalizador Fim-a-Fim
  {
    id: "sla-beacon",
    kind: "cyl",
    tone: "ok",
    steps: 26,
    bevel: 0.5,
    knurl: 16,
    glow: true,
    spring: BOUNCY,
    label: "SLA",
    labelSize: 6.6,
    ariaLabel: "Arquitetura fim-a-fim operando dentro do SLA",
    enter: (p) => ({ z: p.z + 36 }),
  },
];

const POSES: Group[] = [
  // 0 · Fundamentos de Escala & Load Balancer
  {
    "lb-node": { x: 24, y: 76, w: 58, d: 58, z: BZ, h: 38, delay: 0 },
    "api-1": { x: 176, y: 28, w: 72, d: 44, z: BZ, h: 32, g: 1, delay: 90 },
    "api-2": { x: 176, y: 84, w: 72, d: 44, z: BZ, h: 32, g: 1, delay: 150 },
    "api-3": { x: 176, y: 140, w: 72, d: 42, z: BZ, h: 16, delay: 210 },
  },

  // 1 · Cache & Edge (CDN + Redis na frente do DB)
  {
    "cdn-edge": { x: 22, y: 78, w: 54, d: 52, z: BZ, h: 28, delay: 0 },
    "redis-cache": { x: 108, y: 72, w: 62, d: 62, z: BZ, h: 40, g: 1, delay: 90 },
    "db-primary": { x: 210, y: 76, w: 56, d: 56, z: BZ, h: 26, delay: 190 },
  },

  // 2 · Armazenamento em Escala: Primary + Read Replica + Shards
  {
    "db-primary": { x: 24, y: 38, w: 54, d: 54, z: BZ, h: 38, delay: 0 },
    "db-replica": { x: 24, y: 120, w: 54, d: 54, z: BZ, h: 28, delay: 90 },
    "shard-router": { x: 112, y: 80, w: 54, d: 50, z: BZ, h: 30, delay: 160 },
    "shard-a": { x: 206, y: 40, w: 56, d: 56, z: BZ, h: 34, delay: 230 },
    "shard-b": { x: 206, y: 118, w: 56, d: 56, z: BZ, h: 34, delay: 290 },
  },

  // 3 · Comunicação Assíncrona & Resiliência
  {
    "token-bucket": { x: 20, y: 78, w: 48, d: 48, z: BZ, h: 32, delay: 0 },
    "msg-queue": { x: 92, y: 74, w: 78, d: 52, z: BZ, h: 28, delay: 80 },
    "dlq-bin": { x: 106, y: 144, w: 50, d: 34, z: BZ, h: 18, delay: 180 },
    "breaker-sw": { x: 196, y: 74, w: 72, d: 56, z: BZ, h: 38, delay: 230 },
  },

  // 4 · Arquitetura Fim-a-Fim Integrada
  {
    "cdn-edge": { x: 18, y: 80, w: 40, d: 46, z: BZ, h: 24, delay: 0 },
    "lb-node": { x: 72, y: 76, w: 42, d: 54, z: BZ, h: 34, delay: 60 },
    "api-1": { x: 128, y: 76, w: 46, d: 54, z: BZ, h: 38, g: 1, delay: 120 },
    "sla-beacon": { x: 136, y: 146, w: 30, d: 30, z: BZ, h: 14, g: 1, delay: 280 },
    "redis-cache": { x: 188, y: 32, w: 44, d: 44, z: BZ, h: 28, g: 1, delay: 180 },
    "msg-queue": { x: 186, y: 128, w: 46, d: 38, z: BZ, h: 22, delay: 210 },
    "shard-a": { x: 240, y: 48, w: 44, d: 44, z: BZ, h: 32, delay: 250 },
    "shard-b": { x: 240, y: 108, w: 44, d: 44, z: BZ, h: 32, delay: 300 },
  },
];

const WIRES: WireDef[] = [
  // Passo 0
  {
    id: "w-sd0-a1",
    points: [
      [82, 92, BZ + 0.6],
      [128, 50, BZ + 0.6],
      [176, 50, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-sd0-a2",
    points: [
      [82, 106, BZ + 0.6],
      [176, 106, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },

  // Passo 1
  {
    id: "w-sd1-hit",
    points: [
      [76, 104, BZ + 0.6],
      [108, 104, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },
  {
    id: "w-sd1-miss",
    points: [
      [170, 104, BZ + 0.6],
      [210, 104, BZ + 0.6],
    ],
    steps: [1],
    tone: "ink",
  },

  // Passo 2
  {
    id: "w-sd2-rep",
    points: [
      [51, 92, BZ + 0.6],
      [51, 120, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-sd2-hash",
    points: [
      [78, 65, BZ + 0.6],
      [139, 65, BZ + 0.6],
      [139, 80, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-sd2-sa",
    points: [
      [166, 94, BZ + 0.6],
      [206, 68, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-sd2-sb",
    points: [
      [166, 116, BZ + 0.6],
      [206, 146, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },

  // Passo 3
  {
    id: "w-sd3-bkt",
    points: [
      [68, 102, BZ + 0.6],
      [92, 102, BZ + 0.6],
    ],
    steps: [3],
    tone: "brand",
  },
  {
    id: "w-sd3-dlq",
    points: [
      [131, 126, BZ + 0.6],
      [131, 144, BZ + 0.6],
    ],
    steps: [3],
    tone: "danger",
  },
  {
    id: "w-sd3-brk",
    points: [
      [170, 102, BZ + 0.6],
      [196, 102, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },

  // Passo 4
  {
    id: "w-sd4-cdn-lb",
    points: [
      [58, 103, BZ + 0.6],
      [72, 103, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "w-sd4-lb-api",
    points: [
      [114, 103, BZ + 0.6],
      [128, 103, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "w-sd4-api-sla",
    points: [
      [151, 130, BZ + 0.6],
      [151, 146, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
  {
    id: "w-sd4-api-cache",
    points: [
      [174, 88, BZ + 0.6],
      [188, 54, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
  {
    id: "w-sd4-api-queue",
    points: [
      [174, 118, BZ + 0.6],
      [186, 147, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
  {
    id: "w-sd4-sh1",
    points: [
      [232, 54, BZ + 0.6],
      [240, 70, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "w-sd4-sh2",
    points: [
      [232, 147, BZ + 0.6],
      [240, 130, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
];

const CALLOUTS: CalloutDef[] = [
  // Passo 0
  { id: "sd0-lb", part: "lb-node", text: "Load Balancer stateless", tone: "brand", steps: [0], stem: 24 },
  { id: "sd0-a1", part: "api-1", text: "escala horizontal 2/3", tone: "ok", steps: [0], stem: 20 },
  { id: "sd0-a3", part: "api-3", text: "nó degradado isolado", tone: "danger", steps: [0], stem: 18 },

  // Passo 1
  { id: "sd1-cdn", part: "cdn-edge", text: "Edge CDN estático", tone: "brand", steps: [1], stem: 22 },
  { id: "sd1-rds", part: "redis-cache", text: "Cache Hit 2ms · 90%", tone: "ok", steps: [1], stem: 26 },
  { id: "sd1-db", part: "db-primary", text: "DB absorve só 10% miss", tone: "ink", steps: [1], stem: 20 },

  // Passo 2
  { id: "sd2-rep", part: "db-replica", text: "Read Replica p/ leitura", tone: "ok", steps: [2], stem: 20 },
  { id: "sd2-hsh", part: "shard-router", text: "hash(userId) particiona", tone: "brand", steps: [2], stem: 26 },
  { id: "sd2-shd", part: "shard-a", text: "Shards escalam escrita", tone: "ink", steps: [2], stem: 22 },

  // Passo 3
  { id: "sd3-bkt", part: "token-bucket", text: "Token Bucket absorve", tone: "brand", steps: [3], stem: 22 },
  { id: "sd3-que", part: "msg-queue", text: "Fila assíncrona + DLQ", tone: "ok", steps: [3], stem: 26 },
  { id: "sd3-brk", part: "breaker-sw", text: "Circuit Breaker fail-fast", tone: "warn", steps: [3], stem: 22 },

  // Passo 4
  { id: "sd4-lb", part: "lb-node", text: "CDN → LB → API stateless", tone: "brand", steps: [4], stem: 24 },
  { id: "sd4-rds", part: "redis-cache", text: "Cache + Fila desacoplam", tone: "ok", steps: [4], stem: 22 },
  { id: "sd4-shd", part: "shard-a", text: "Shards absorvem escala", tone: "ink", steps: [4], stem: 22 },
];

export const SYSTEM_DESIGN_BENCH: TrackBenchSpec = {
  slug: "system-design",
  benchTitle: "Bancada System Design · Escala, Cache, Shards & Filas",
  benchSubtitle:
    "Balanceamento horizontal sem estado, cache Redis/CDN, replicação e sharding por hash, filas com DLQ e Circuit Breaker",
  scene: makeScene({
    parts: PARTS,
    poses: POSES,
    wires: WIRES,
    callouts: CALLOUTS,
    fit: LIVE_FIT,
    headroom: 52,
  }),
  steps: [
    {
      topicId: "fundamentos-escala",
      tag: "Load Balancer",
      title: "Escala Horizontal Stateless e Health Check no Load Balancer",
      text: "O Load Balancer L7 distribui requisições entre réplicas API sem sessão presa em memória local. Ao detectar que a réplica 3 degradou (503), drena o tráfego para API 1 e API 2 automaticamente.",
      note: "Guardar sessão em RAM de um servidor específico quebra a escala horizontal: qualquer queda derruba usuários logados ou exige sticky session frágil.",
      changes: [
        ["+", "Load Balancer reparte tráfego entre múltiplas réplicas stateless"],
        ["~", "Health Check remove automaticamente o nó 503 OFF da rotação"],
        ["+", "Capacidade cresce adicionando nós iguais em vez de trocar hardware"],
      ],
      code: `// API stateless: qualquer réplica atende qualquer requisição
const session = await redis.get(\`sess:\${tokenId}\`);`,
    },
    {
      topicId: "cache-edge",
      tag: "CDN & Cache",
      title: "CDN na Borda e Cache-Aside Redis Respondendo em 2ms",
      text: "Ativos estáticos param na CDN perto do cliente e leituras quentes batem no cilindro REDIS em memória (Cache Hit ~2ms), poupando o banco relacional de 90% da carga repetitiva.",
      note: "Cuidado com Cache Stampede: quando uma chave popular expira para 10 mil clientes ao mesmo tempo, adicione jitter no TTL ou trava singleflight antes de consultar o banco.",
      changes: [
        ["+", "CDN entrega conteúdo estático na borda geográfica"],
        ["+", "Redis responde 90% das leituras em sub-milissegundos"],
        ["~", "Primary DB recebe apenas os 10% de Cache Miss reais"],
      ],
      code: `const cached = await redis.get(key);
if (cached) return JSON.parse(cached); // HIT ~2ms
const fresh = await db.findProduct(id);
await redis.set(key, JSON.stringify(fresh), "EX", 300 + jitter());`,
    },
    {
      topicId: "armazenamento-escala",
      tag: "Replicas & Shard",
      title: "Read Replicas Assíncronas e Sharding Horizontal por Hash",
      text: "O nó PRIMARY concentra escritas e replica logs para READ REPLICAS escalarem leitura; quando o volume ultrapassa uma máquina só, o roteador HASH % N divide dados entre SHARD 1 e SHARD 2.",
      note: "Escolher mal a Shard Key cria Hot Partition: usar celebridadeId ou data do dia concentra 80% do tráfego em um único shard enquanto os outros ficam ociosos.",
      changes: [
        ["+", "Replicação Primary → Read Replica separa escrita de leitura"],
        ["+", "Roteador hash(tenantId) distribui linhas uniformemente"],
        ["+", "Shards independentes escalam capacidade de disco e IOPS de escrita"],
      ],
      code: `const shardIdx = murmurHash3(tenantId) % SHARD_URLS.length;
const shardDb = poolForShard(shardIdx);`,
    },
    {
      topicId: "comunicacao-resiliencia",
      tag: "Queue & Breaker",
      title: "Token Bucket, Fila + DLQ e Circuit Breaker Fail-Fast",
      text: "O Token Bucket absorve rajadas, a fila QUEUE amortiza picos para processamento assíncrono desviando falhas repetidas para a DLQ, e o Circuit Breaker abre rápido quando um parceiro trava.",
      note: "Sem Circuit Breaker e timeout curto, um gateway externo lento segura todas as suas threads abertas até derrubar o seu próprio sistema em cascata.",
      changes: [
        ["+", "Token Bucket controla taxa de entrada sem descartar rajadas curtas"],
        ["+", "Fila + Dead-Letter Queue (DLQ) garantem zero perda de mensagens"],
        ["+", "Circuit Breaker falha rápido em ms em vez de travar conexões por 30s"],
      ],
      code: `if (breaker.isOpen("gatewayPix")) {
  await queue.publish("pix.pendente", evento); // reprocessa com backoff
  return { status: "EM_PROCESSAMENTO" };
}`,
    },
    {
      topicId: "sistemas-completos",
      tag: "Arquitetura Fim-a-Fim",
      title: "Arquitetura Fim-a-Fim em Produção de Alta Escala",
      text: "Todas as peças operam integradas: CDN e LB na entrada, API stateless no centro consultando CACHE para leitura rápida, despachando tarefas pesadas na QUEUE e gravando em SHARDS.",
      note: "Clique em qualquer peça da bancada (LB, REDIS, QUEUE ou SHARD 1) para inspecionar isoladamente a decisão de engenharia por trás daquele componente!",
      changes: [
        ["+", "Fluxo de leitura crítica: CDN → LB → API → Redis Cache"],
        ["+", "Fluxo de escrita pesada: LB → API → Queue → Workers → Shards"],
        ["+", "SLA preservado sem ponto único de falha (SPOF)"],
      ],
      code: `// Leitura rápida pelo Cache · Escrita assíncrona resiliente na Fila
const perfil = await cacheAside(\`u:\${uid}\`, () => shardOf(uid).getUser(uid));
await orderQueue.publish("order.created", { orderId, uid });`,
    },
  ],
  partToStep: {
    "lb-node": 0,
    "api-1": 0,
    "api-2": 0,
    "api-3": 0,
    "cdn-edge": 1,
    "redis-cache": 1,
    "db-primary": 2,
    "db-replica": 2,
    "shard-router": 2,
    "shard-a": 2,
    "shard-b": 2,
    "token-bucket": 3,
    "msg-queue": 3,
    "dlq-bin": 3,
    "breaker-sw": 3,
    "sla-beacon": 4,
  },
};
