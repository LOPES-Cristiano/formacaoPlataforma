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
  // Passo 0 · IoC & DI
  {
    id: "ioc-hub",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 20,
    glow: true,
    label: "IoC",
    labelSize: 8.5,
    ariaLabel: "Spring ApplicationContext IoC Container",
    enter: (p) => ({ z: p.z + 36 }),
  },
  {
    id: "repo-bean",
    kind: "slab",
    tone: "mid",
    r: 4,
    bevel: 0.9,
    label: "REPO",
    labelSize: 7.5,
    ariaLabel: "Bean Repository desacoplado",
    enter: sinkTo(BZ),
  },
  {
    id: "iface-slot",
    kind: "slab",
    tone: "ok",
    r: 2,
    steps: 4,
    bevel: 0.6,
    hatch: true,
    label: "IF",
    labelSize: 7,
    ariaLabel: "Interface de contrato injetada no construtor",
    enter: sinkTo(BZ),
  },
  {
    id: "svc-bean",
    kind: "slab",
    tone: "ink",
    r: 5,
    bevel: 1,
    label: "SERVICE",
    labelSize: 7.2,
    dots: { cols: 3, rows: 1, gap: 11, glow: true },
    ariaLabel: "Bean @Service de regras de negócio",
    enter: () => ({ h: 0 }),
  },
  {
    id: "ctrl-bean",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    label: "CTRL",
    labelSize: 7.5,
    ariaLabel: "Bean @RestController de entrada HTTP",
    enter: sinkTo(BZ),
  },

  // Passo 1 · DTO & @Valid
  {
    id: "req-raw",
    kind: "slab",
    tone: "warn",
    r: 3,
    bevel: 0.7,
    label: "JSON",
    labelSize: 7,
    ariaLabel: "Payload JSON externo não confiável",
    enter: (p) => ({ x: p.x - 16 }),
  },
  {
    id: "dto-gate",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "@VALID",
    labelSize: 7,
    ariaLabel: "Portão @Valid Record DTO",
    enter: () => ({ h: 0 }),
  },
  {
    id: "advice-bin",
    kind: "slab",
    tone: "danger",
    r: 3,
    bevel: 0.7,
    label: "400 ERR",
    labelSize: 6.8,
    ariaLabel: "Tratador global @ControllerAdvice HTTP 400",
    enter: sinkTo(BZ),
  },
  {
    id: "entity-vault",
    kind: "slab",
    tone: "ink",
    r: 5,
    bevel: 1.1,
    hatch: true,
    label: "ENTITY",
    labelSize: 7.4,
    ariaLabel: "Entidade de domínio JPA protegida",
    enter: () => ({ h: 0 }),
  },

  // Passo 2 · BigDecimal & @Transactional
  {
    id: "debit-ledger",
    kind: "cyl",
    tone: "warn",
    steps: 34,
    bevel: 0.8,
    knurl: 24,
    label: "DEBIT",
    labelSize: 7.4,
    ariaLabel: "Saldo de origem em BigDecimal",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "tx-bridge",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "ACID TX",
    labelSize: 7.2,
    ariaLabel: "Escopo atômico @Transactional",
    enter: sinkTo(BZ),
  },
  {
    id: "credit-ledger",
    kind: "cyl",
    tone: "ok",
    steps: 34,
    bevel: 0.8,
    knurl: 24,
    label: "CREDIT",
    labelSize: 7.2,
    ariaLabel: "Saldo de destino em BigDecimal",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "version-lock",
    kind: "cyl",
    tone: "ok",
    steps: 28,
    bevel: 0.6,
    knurl: 18,
    glow: true,
    spring: BOUNCY,
    label: "@VER",
    labelSize: 6.8,
    ariaLabel: "Trava otimista @Version contra concorrência",
    enter: (p) => ({ z: p.z + 38 }),
  },

  // Passo 3 · SecurityFilterChain, JWT & Page<T>
  {
    id: "jwt-token",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 4,
    bevel: 0.6,
    hatch: true,
    label: "JWT",
    labelSize: 7.2,
    ariaLabel: "Token Bearer JWT assinado",
    enter: (p) => ({ z: p.z + 30 }),
  },
  {
    id: "sec-chain",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 1,
    label: "FILTER",
    labelSize: 7.2,
    dots: { cols: 2, rows: 2, gap: 12, glow: true },
    ariaLabel: "SecurityFilterChain com verificação anti-IDOR",
    enter: () => ({ h: 0 }),
  },
  {
    id: "page-slice0",
    kind: "slab",
    tone: "ok",
    r: 2.5,
    bevel: 0.6,
    label: "PAGE 0",
    labelSize: 6.8,
    ariaLabel: "Primeira fatia paginada Page<DTO>",
    enter: sinkTo(BZ),
  },
  {
    id: "page-slice1",
    kind: "slab",
    tone: "mid",
    r: 2.5,
    bevel: 0.6,
    ariaLabel: "Segunda fatia paginada sob demanda",
    enter: sinkTo(BZ),
  },
  {
    id: "page-slice2",
    kind: "slab",
    tone: "mid",
    r: 2.5,
    bevel: 0.6,
    hatch: true,
    ariaLabel: "Terceira fatia paginada sob demanda",
    enter: sinkTo(BZ),
  },

  // Passo 4 · Idempotência, Fake Repo & Actuator
  {
    id: "idem-gate",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "IDEMP",
    labelSize: 7.2,
    ariaLabel: "Filtro de chave Idempotency-Key contra cobrança dupla",
    enter: sinkTo(BZ),
  },
  {
    id: "fake-repo",
    kind: "slab",
    tone: "mid",
    r: 3.5,
    bevel: 0.8,
    hatch: true,
    label: "FAKE DB",
    labelSize: 6.8,
    ariaLabel: "Fake Repository em memória para testes rápidos",
    enter: sinkTo(BZ),
  },
  {
    id: "actuator-beacon",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    glow: true,
    spring: BOUNCY,
    label: "UP",
    labelSize: 8.5,
    ariaLabel: "Sinalizador /actuator/health UP",
    enter: (p) => ({ z: p.z + 40 }),
  },
];

const POSES: Group[] = [
  // 0 · IoC & DI
  {
    "ioc-hub": { x: 122, y: 26, w: 46, d: 46, z: BZ, h: 26, g: 1, delay: 0 },
    "repo-bean": { x: 24, y: 96, w: 62, d: 52, z: BZ, h: 28, delay: 90 },
    "iface-slot": { x: 94, y: 104, w: 22, d: 36, z: BZ, h: 20, delay: 160 },
    "svc-bean": { x: 124, y: 92, w: 68, d: 58, z: BZ, h: 36, delay: 220 },
    "ctrl-bean": { x: 210, y: 96, w: 62, d: 52, z: BZ, h: 30, delay: 290 },
  },

  // 1 · REST, DTOs & Validação
  {
    "req-raw": { x: 20, y: 82, w: 40, d: 38, z: BZ, h: 20, delay: 0 },
    "dto-gate": { x: 74, y: 74, w: 50, d: 54, z: BZ, h: 38, delay: 80 },
    "advice-bin": { x: 70, y: 144, w: 58, d: 36, z: BZ, h: 18, delay: 200 },
    "ctrl-bean": { x: 142, y: 78, w: 56, d: 48, z: BZ, h: 30, delay: 140 },
    "entity-vault": { x: 216, y: 72, w: 62, d: 58, z: BZ, h: 44, delay: 220 },
  },

  // 2 · Negócio, BigDecimal & Transações
  {
    "svc-bean": { x: 116, y: 26, w: 68, d: 44, z: BZ, h: 32, delay: 0 },
    "debit-ledger": { x: 38, y: 90, w: 56, d: 56, z: BZ, h: 28, delay: 80 },
    "tx-bridge": { x: 112, y: 100, w: 76, d: 36, z: BZ, h: 22, delay: 140 },
    "credit-ledger": { x: 206, y: 90, w: 56, d: 56, z: BZ, h: 38, delay: 200 },
    "version-lock": { x: 133, y: 148, w: 34, d: 34, z: BZ, h: 18, g: 1, delay: 300 },
  },

  // 3 · Segurança JWT & Paginação
  {
    "jwt-token": { x: 20, y: 88, w: 42, d: 34, z: BZ, h: 16, delay: 0 },
    "sec-chain": { x: 76, y: 74, w: 54, d: 62, z: BZ, h: 44, delay: 80 },
    "ctrl-bean": { x: 148, y: 82, w: 54, d: 46, z: BZ, h: 30, delay: 150 },
    "page-slice0": { x: 220, y: 56, w: 56, d: 28, z: BZ, h: 24, delay: 210 },
    "page-slice1": { x: 220, y: 92, w: 56, d: 28, z: BZ, h: 18, delay: 270 },
    "page-slice2": { x: 220, y: 128, w: 56, d: 28, z: BZ, h: 14, delay: 330 },
  },

  // 4 · Testes, Resiliência & Idempotência
  {
    "idem-gate": { x: 22, y: 84, w: 56, d: 50, z: BZ, h: 32, delay: 0 },
    "svc-bean": { x: 98, y: 78, w: 68, d: 60, z: BZ, h: 40, delay: 80 },
    "fake-repo": { x: 192, y: 34, w: 68, d: 46, z: BZ, h: 24, delay: 160 },
    "actuator-beacon": { x: 198, y: 104, w: 56, d: 56, z: BZ, h: 34, g: 1, delay: 250 },
  },
];

const WIRES: WireDef[] = [
  // Passo 0
  {
    id: "w-ioc-repo",
    points: [
      [122, 49, BZ + 0.6],
      [55, 49, BZ + 0.6],
      [55, 96, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-ioc-ctrl",
    points: [
      [168, 49, BZ + 0.6],
      [241, 49, BZ + 0.6],
      [241, 96, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-repo-svc",
    points: [
      [86, 122, BZ + 0.6],
      [94, 122, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "w-if-svc",
    points: [
      [116, 122, BZ + 0.6],
      [124, 122, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-svc-ctrl",
    points: [
      [192, 122, BZ + 0.6],
      [210, 122, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },

  // Passo 1
  {
    id: "w-req-dto",
    points: [
      [60, 101, BZ + 0.6],
      [74, 101, BZ + 0.6],
    ],
    steps: [1],
    tone: "warn",
  },
  {
    id: "w-dto-advice",
    points: [
      [99, 128, BZ + 0.6],
      [99, 144, BZ + 0.6],
    ],
    steps: [1],
    tone: "danger",
  },
  {
    id: "w-dto-ctrl",
    points: [
      [124, 101, BZ + 0.6],
      [142, 101, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },
  {
    id: "w-ctrl-entity",
    points: [
      [198, 101, BZ + 0.6],
      [216, 101, BZ + 0.6],
    ],
    steps: [1],
    tone: "brand",
  },

  // Passo 2
  {
    id: "w-svc-tx",
    points: [
      [150, 70, BZ + 0.6],
      [150, 100, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-tx-debit",
    points: [
      [94, 118, BZ + 0.6],
      [112, 118, BZ + 0.6],
    ],
    steps: [2],
    tone: "warn",
  },
  {
    id: "w-tx-credit",
    points: [
      [188, 118, BZ + 0.6],
      [206, 118, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-tx-ver",
    points: [
      [150, 136, BZ + 0.6],
      [150, 148, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },

  // Passo 3
  {
    id: "w-jwt-sec",
    points: [
      [62, 105, BZ + 0.6],
      [76, 105, BZ + 0.6],
    ],
    steps: [3],
    tone: "brand",
  },
  {
    id: "w-sec-ctrl",
    points: [
      [130, 105, BZ + 0.6],
      [148, 105, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },
  {
    id: "w-ctrl-page",
    points: [
      [202, 105, BZ + 0.6],
      [212, 105, BZ + 0.6],
      [212, 70, BZ + 0.6],
      [220, 70, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },

  // Passo 4
  {
    id: "w-idem-svc",
    points: [
      [78, 109, BZ + 0.6],
      [98, 109, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "w-svc-fake",
    points: [
      [166, 94, BZ + 0.6],
      [226, 94, BZ + 0.6],
      [226, 80, BZ + 0.6],
    ],
    steps: [4],
    tone: "ink",
  },
  {
    id: "w-svc-actuator",
    points: [
      [166, 128, BZ + 0.6],
      [198, 128, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
];

const CALLOUTS: CalloutDef[] = [
  // Passo 0
  { id: "sb0-ioc", part: "ioc-hub", text: "ApplicationContext IoC", tone: "ok", steps: [0], stem: 22 },
  { id: "sb0-if", part: "iface-slot", text: "injeta via interface", tone: "brand", steps: [0], stem: 28 },
  { id: "sb0-ctrl", part: "ctrl-bean", text: "construtor sem new", tone: "ink", steps: [0], stem: 20 },

  // Passo 1
  { id: "sb1-dto", part: "dto-gate", text: "@Valid Record DTO", tone: "brand", steps: [1], stem: 26 },
  { id: "sb1-adv", part: "advice-bin", text: "@ControllerAdvice 400", tone: "danger", steps: [1], stem: 18 },
  { id: "sb1-ent", part: "entity-vault", text: "Entidade JPA blindada", tone: "ok", steps: [1], stem: 22 },

  // Passo 2
  { id: "sb2-deb", part: "debit-ledger", text: "BigDecimal exato", tone: "warn", steps: [2], stem: 22 },
  { id: "sb2-tx", part: "tx-bridge", text: "@Transactional atômico", tone: "brand", steps: [2], stem: 28 },
  { id: "sb2-ver", part: "version-lock", text: "@Version anti-colisão", tone: "ok", steps: [2], stem: 18 },

  // Passo 3
  { id: "sb3-jwt", part: "jwt-token", text: "Bearer JWT stateless", tone: "ink", steps: [3], stem: 20 },
  { id: "sb3-sec", part: "sec-chain", text: "FilterChain + anti-IDOR", tone: "brand", steps: [3], stem: 26 },
  { id: "sb3-pg", part: "page-slice0", text: "Page<DTO> · size=20", tone: "ok", steps: [3], stem: 22 },

  // Passo 4
  { id: "sb4-idem", part: "idem-gate", text: "Idempotency-Key única", tone: "brand", steps: [4], stem: 24 },
  { id: "sb4-fake", part: "fake-repo", text: "Fake Repo em testes", tone: "ink", steps: [4], stem: 20 },
  { id: "sb4-up", part: "actuator-beacon", text: "/actuator/health UP ✓", tone: "ok", steps: [4], stem: 24 },
];

export const SPRING_BOOT_BENCH: TrackBenchSpec = {
  slug: "spring-boot",
  benchTitle: "Bancada Spring Boot · IoC Container, DTOs & Transações",
  benchSubtitle:
    "Injeção por construtor, validação de borda com Record DTO, escopo @Transactional, filtro JWT e idempotência",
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
      topicId: "fundamentos-ioc-di",
      tag: "IoC & DI",
      title: "Inversão de Controle e Injeção por Construtor",
      text: "O ApplicationContext central instancia e conecta Repository, Service e Controller automaticamente. O Service depende apenas de uma interface de contrato, nunca de new Concreto().",
      note: "Repare no conector hachurado IF entre REPO e SERVICE: trocar Postgres por um Fake em memória nos testes não exige mudar uma linha da regra de negócio.",
      changes: [
        ["+", "Container IoC gerencia o ciclo de vida dos beans singleton"],
        ["+", "Injeção por construtor torna dependências obrigatórias e imutáveis"],
        ["~", "Acoplamento direto substituído por contrato de interface"],
      ],
      code: `@Service
public class PedidoService {
  private final PedidoRepository repo;
  public PedidoService(PedidoRepository repo) { this.repo = repo; }
}`,
    },
    {
      topicId: "rest-dtos-validacao",
      tag: "DTO & Valid",
      title: "Barreira @Valid Record DTO e @ControllerAdvice",
      text: "Requisições JSON externas passam pelo portão @Valid Record DTO antes de encostar no domínio. Payloads inválidos desviam para o @ControllerAdvice com ProblemDetail 400 padronizado.",
      note: "Expor a Entidade JPA direto no @RequestBody abre brecha de Mass Assignment; o Record DTO funciona como uma alfândega imutável na borda da API.",
      changes: [
        ["+", "Portão @Valid valida @NotBlank, @Positive e formato na entrada"],
        ["+", "Coletor @ControllerAdvice devolve erro HTTP 400 limpo sem stacktrace"],
        ["~", "Entidade JPA permanece blindada no núcleo do domínio"],
      ],
      code: `public record CriarPixDto(@NotBlank String chave, @Positive BigDecimal valor) {}

@PostMapping("/pix")
public ResponseEntity<ReciboDto> pagar(@Valid @RequestBody CriarPixDto dto) { ... }`,
    },
    {
      topicId: "negocio-bigdecimal-transacoes",
      tag: "@Transactional",
      title: "Precisão BigDecimal, Rollback Atômico e @Version",
      text: "Débito e crédito monetários rodam em BigDecimal dentro de uma ponte @Transactional única: ou ambos gravam juntos, ou qualquer exceção desfaz tudo em rollback atômico.",
      note: "O cilindro @VER aplica Optimistic Locking (@Version): se duas threads tentam debitar o mesmo saldo juntas, a segunda recebe conflito em vez de sobrescrever dinheiro.",
      changes: [
        ["+", "Cálculo financeiro exato em BigDecimal com RoundingMode explícito"],
        ["+", "Ponte ACID @Transactional garante atomicidade entre débito e crédito"],
        ["+", "Selo @Version bloqueia condição de corrida de saldo duplicado"],
      ],
      code: `@Transactional
public void transferir(UUID de, UUID para, BigDecimal valor) {
  contaRepo.buscar(de).debitar(valor);   // @Version checado no commit
  contaRepo.buscar(para).creditar(valor);
}`,
    },
    {
      topicId: "seguranca-jwt-paginacao",
      tag: "JWT & Page<T>",
      title: "SecurityFilterChain Stateless, Anti-IDOR e Page<T>",
      text: "O SecurityFilterChain valida a assinatura do token Bearer JWT e confere se o recurso pertence ao usuário autenticado antes de devolver fatias leves em Page<DTO>.",
      note: "Autenticar o JWT não basta: sem checar ownerId == token.sub (anti-IDOR) e limitar size na paginação, um cliente autenticado lê dados alheios ou derruba a memória.",
      changes: [
        ["+", "Filtro stateless extrai identidade e roles do Bearer JWT"],
        ["+", "Regra RBAC + anti-IDOR impede leitura de pedidos de outro titular"],
        ["~", "Listagem bruta trocada por fatias paginadas Page<DTO> (size=20)"],
      ],
      code: `@GetMapping("/pedidos")
public Page<PedidoResumoDto> meusPedidos(
    @AuthenticationPrincipal Jwt jwt,
    @PageableDefault(size = 20) Pageable pageable) { ... }`,
    },
    {
      topicId: "testes-resiliencia-projeto",
      tag: "Idempotência",
      title: "Idempotency-Key, Fake Repository e Produção Saudável",
      text: "Na API comercial pronta para produção, a chave Idempotency-Key impede cobrança duplicada em retentativas de rede, o Fake Repo acelera a suíte de testes e o /actuator/health sinaliza UP.",
      note: "Em redes móveis o cliente reenvia POST quando o 200 OK atrasa: gravar a Idempotency-Key garante que 3 cliques no botão Pagar gerem apenas 1 débito real.",
      changes: [
        ["+", "Portão Idempotency-Key devolve o mesmo recibo em retries de rede"],
        ["+", "Fake Repository valida regras de negócio em milissegundos"],
        ["+", "Sinalizador /actuator/health expõe prontidão real da aplicação"],
      ],
      code: `@PostMapping("/cobrar")
public ReciboDto cobrar(@RequestHeader("Idempotency-Key") String idemKey,
                        @Valid @RequestBody CobrancaDto dto) {
  return idempotencia.executarUmaVez(idemKey, () -> service.cobrar(dto));
}`,
    },
  ],
  partToStep: {
    "ioc-hub": 0,
    "repo-bean": 0,
    "iface-slot": 0,
    "svc-bean": 0,
    "ctrl-bean": 0,
    "req-raw": 1,
    "dto-gate": 1,
    "advice-bin": 1,
    "entity-vault": 1,
    "debit-ledger": 2,
    "tx-bridge": 2,
    "credit-ledger": 2,
    "version-lock": 2,
    "jwt-token": 3,
    "sec-chain": 3,
    "page-slice0": 3,
    "page-slice1": 3,
    "page-slice2": 3,
    "idem-gate": 4,
    "fake-repo": 4,
    "actuator-beacon": 4,
  },
};
