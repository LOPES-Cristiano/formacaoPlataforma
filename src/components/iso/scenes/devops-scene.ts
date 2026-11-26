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
  // Passo 0 · Processos, 0.0.0.0, Container vs VM & Exit Code
  {
    id: "vm-heavy",
    kind: "slab",
    tone: "warn",
    r: 4,
    bevel: 1,
    hatch: true,
    label: "VM OS",
    labelSize: 7.5,
    ariaLabel: "Máquina virtual pesada com Guest OS completo",
    enter: () => ({ h: 0 }),
  },
  {
    id: "kernel-slab",
    kind: "slab",
    tone: "ink",
    r: 3.5,
    bevel: 0.8,
    label: "KERNEL",
    labelSize: 7.4,
    ariaLabel: "Kernel Linux compartilhado por namespaces e cgroups",
    enter: sinkTo(BZ),
  },
  {
    id: "ctr-app",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    label: "0.0.0.0",
    labelSize: 7.2,
    dots: { cols: 3, rows: 1, gap: 11, glow: true },
    ariaLabel: "Container leve escutando em 0.0.0.0:8080",
    enter: sinkTo(BZ),
  },
  {
    id: "exit-lamp",
    kind: "cyl",
    tone: "ok",
    steps: 30,
    bevel: 0.6,
    knurl: 20,
    glow: true,
    spring: BOUNCY,
    label: "EXIT 0",
    labelSize: 6.8,
    ariaLabel: "Sinal de término limpo exit code 0",
    enter: (p) => ({ z: p.z + 36 }),
  },

  // Passo 1 · 12-Factor ENV & Logs JSON em stdout
  {
    id: "env-cart",
    kind: "slab",
    tone: "brand",
    r: 3,
    bevel: 0.8,
    hatch: true,
    label: ".ENV",
    labelSize: 7.5,
    ariaLabel: "Injeção externa de variáveis de ambiente fail-fast",
    enter: (p) => ({ x: p.x - 16 }),
  },
  {
    id: "json-pkt",
    kind: "slab",
    tone: "mid",
    r: 2.5,
    bevel: 0.6,
    label: "JSON",
    labelSize: 6.6,
    ariaLabel: "Evento de log estruturado em JSON no stdout",
    enter: sinkTo(BZ),
  },
  {
    id: "log-sink",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 24,
    glow: true,
    label: "STDOUT",
    labelSize: 6.8,
    ariaLabel: "Coletor central de streams de log",
    enter: (p) => ({ z: p.z + 36 }),
  },

  // Passo 2 · Multi-Stage Build, Compose & CI
  {
    id: "build-stage",
    kind: "slab",
    tone: "warn",
    r: 4,
    bevel: 1,
    hatch: true,
    label: "BUILD",
    labelSize: 7.8,
    ariaLabel: "Estágio pesado de compilação descartado após o build",
    enter: () => ({ h: 0 }),
  },
  {
    id: "ci-gate",
    kind: "slab",
    tone: "brand",
    r: 3.5,
    bevel: 0.8,
    glow: true,
    label: "CI ✓",
    labelSize: 7.4,
    ariaLabel: "Pipeline de Integração Contínua validando testes",
    enter: sinkTo(BZ),
  },
  {
    id: "runtime-img",
    kind: "slab",
    tone: "ok",
    r: 3.5,
    bevel: 0.8,
    label: "SLIM",
    labelSize: 7.5,
    ariaLabel: "Imagem final enxuta apenas com o binário/runtime",
    enter: sinkTo(BZ),
  },
  {
    id: "compose-db",
    kind: "cyl",
    tone: "mid",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    label: "DB",
    labelSize: 8,
    ariaLabel: "Banco orquestrado em rede isolada Docker Compose",
    enter: (p) => ({ z: p.z + 34 }),
  },

  // Passo 3 · NGINX Reverse Proxy & Deploy Blue-Green
  {
    id: "nginx-proxy",
    kind: "slab",
    tone: "brand",
    r: 4.5,
    bevel: 1,
    label: "NGINX",
    labelSize: 7.8,
    dots: { cols: 3, rows: 1, gap: 12, glow: true },
    ariaLabel: "Reverse Proxy NGINX chaveando tráfego sem queda",
    enter: () => ({ h: 0 }),
  },
  {
    id: "cluster-blue",
    kind: "slab",
    tone: "mid",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "BLUE V1",
    labelSize: 7.2,
    ariaLabel: "Ambiente Blue v1 mantido quente para rollback imediato",
    enter: sinkTo(BZ),
  },
  {
    id: "cluster-green",
    kind: "slab",
    tone: "ok",
    r: 4,
    bevel: 0.9,
    glow: true,
    label: "GREEN V2",
    labelSize: 7,
    ariaLabel: "Ambiente Green v2 recebendo tráfego após Readiness OK",
    enter: sinkTo(BZ),
  },
  {
    id: "ready-probe",
    kind: "cyl",
    tone: "ok",
    steps: 28,
    bevel: 0.6,
    knurl: 18,
    glow: true,
    spring: BOUNCY,
    label: "READY",
    labelSize: 6.4,
    ariaLabel: "Sonda de prontidão Readiness aprovada",
    enter: (p) => ({ z: p.z + 36 }),
  },

  // Passo 4 · Kubernetes, HPA, Prometheus & Error Budget SLO
  {
    id: "k8s-ing",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    label: "K8S ING",
    labelSize: 6.8,
    ariaLabel: "Ingress e Service do cluster Kubernetes",
    enter: () => ({ h: 0 }),
  },
  {
    id: "pod-0",
    kind: "slab",
    tone: "ok",
    r: 3,
    bevel: 0.7,
    label: "POD 1",
    labelSize: 6.8,
    ariaLabel: "Réplica Pod 1 saudável",
    enter: sinkTo(BZ),
  },
  {
    id: "pod-1",
    kind: "slab",
    tone: "ok",
    r: 3,
    bevel: 0.7,
    label: "POD 2",
    labelSize: 6.8,
    ariaLabel: "Réplica Pod 2 saudável",
    enter: sinkTo(BZ),
  },
  {
    id: "pod-2",
    kind: "slab",
    tone: "brand",
    r: 3,
    bevel: 0.7,
    hatch: true,
    label: "HPA +1",
    labelSize: 6.6,
    ariaLabel: "Réplica Pod 3 auto-escalada pelo HPA",
    enter: (p) => ({ z: p.z + 32 }),
  },
  {
    id: "prom-srv",
    kind: "cyl",
    tone: "ink",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    label: "PROM",
    labelSize: 7.2,
    ariaLabel: "Servidor Prometheus coletando métricas RED/golden signals",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "slo-gauge",
    kind: "slab",
    tone: "ok",
    r: 4,
    bevel: 0.9,
    glow: true,
    label: "99.9%",
    labelSize: 7.4,
    dots: { cols: 2, rows: 3, gap: 12, glow: true },
    ariaLabel: "Painel de SLO 99.9% e Error Budget saudável",
    enter: () => ({ h: 0 }),
  },
];

const POSES: Group[] = [
  // 0 · Processos, 0.0.0.0 & Containers vs VM
  {
    "vm-heavy": { x: 20, y: 58, w: 66, d: 62, z: BZ, h: 52, delay: 0 },
    "ctr-app": { x: 112, y: 42, w: 76, d: 54, z: BZ, h: 28, delay: 90 },
    "kernel-slab": { x: 106, y: 112, w: 88, d: 46, z: BZ, h: 14, delay: 150 },
    "exit-lamp": { x: 218, y: 74, w: 50, d: 50, z: BZ, h: 22, g: 1, delay: 240 },
  },

  // 1 · 12-Factor ENV & Logs JSON
  {
    "env-cart": { x: 22, y: 78, w: 52, d: 48, z: BZ, h: 26, delay: 0 },
    "ctr-app": { x: 96, y: 72, w: 68, d: 60, z: BZ, h: 36, delay: 80 },
    "json-pkt": { x: 180, y: 86, w: 30, d: 32, z: BZ, h: 16, delay: 170 },
    "log-sink": { x: 224, y: 74, w: 54, d: 54, z: BZ, h: 34, g: 1, delay: 250 },
  },

  // 2 · Multi-Stage CI & Compose
  {
    "build-stage": { x: 20, y: 66, w: 62, d: 62, z: BZ, h: 52, delay: 0 },
    "ci-gate": { x: 100, y: 78, w: 44, d: 42, z: BZ, h: 26, g: 1, delay: 100 },
    "runtime-img": { x: 162, y: 76, w: 54, d: 46, z: BZ, h: 22, delay: 190 },
    "compose-db": { x: 232, y: 74, w: 48, d: 48, z: BZ, h: 30, delay: 270 },
  },

  // 3 · CI/CD Deploy Blue-Green com NGINX
  {
    "nginx-proxy": { x: 24, y: 76, w: 64, d: 58, z: BZ, h: 38, delay: 0 },
    "cluster-blue": { x: 182, y: 32, w: 78, d: 52, z: BZ, h: 28, delay: 90 },
    "ready-probe": { x: 118, y: 122, w: 38, d: 38, z: BZ, h: 18, g: 1, delay: 180 },
    "cluster-green": { x: 182, y: 112, w: 78, d: 56, z: BZ, h: 38, g: 1, delay: 250 },
  },

  // 4 · Kubernetes, Observabilidade & SRE
  {
    "k8s-ing": { x: 20, y: 78, w: 52, d: 52, z: BZ, h: 34, delay: 0 },
    "pod-0": { x: 96, y: 34, w: 48, d: 40, z: BZ, h: 26, delay: 70 },
    "pod-1": { x: 96, y: 84, w: 48, d: 40, z: BZ, h: 26, delay: 120 },
    "pod-2": { x: 96, y: 134, w: 48, d: 40, z: BZ, h: 26, delay: 180 },
    "prom-srv": { x: 170, y: 76, w: 48, d: 48, z: BZ, h: 32, delay: 240 },
    "slo-gauge": { x: 234, y: 72, w: 46, d: 58, z: BZ, h: 42, g: 1, delay: 310 },
  },
];

const WIRES: WireDef[] = [
  // Passo 0
  {
    id: "w-kern-ctr",
    points: [
      [150, 112, BZ + 0.6],
      [150, 96, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "w-ctr-exit",
    points: [
      [188, 69, BZ + 0.6],
      [243, 69, BZ + 0.6],
      [243, 74, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },

  // Passo 1
  {
    id: "w-env-app",
    points: [
      [74, 102, BZ + 0.6],
      [96, 102, BZ + 0.6],
    ],
    steps: [1],
    tone: "brand",
  },
  {
    id: "w-app-json",
    points: [
      [164, 102, BZ + 0.6],
      [180, 102, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },
  {
    id: "w-json-sink",
    points: [
      [210, 102, BZ + 0.6],
      [224, 102, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },

  // Passo 2
  {
    id: "w-build-ci",
    points: [
      [82, 99, BZ + 0.6],
      [100, 99, BZ + 0.6],
    ],
    steps: [2],
    tone: "warn",
  },
  {
    id: "w-ci-slim",
    points: [
      [144, 99, BZ + 0.6],
      [162, 99, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-slim-db",
    points: [
      [216, 99, BZ + 0.6],
      [232, 99, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },

  // Passo 3
  {
    id: "w-nginx-blue",
    points: [
      [88, 90, BZ + 0.6],
      [136, 58, BZ + 0.6],
      [182, 58, BZ + 0.6],
    ],
    steps: [3],
    tone: "ink",
  },
  {
    id: "w-nginx-ready",
    points: [
      [88, 118, BZ + 0.6],
      [118, 141, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },
  {
    id: "w-ready-green",
    points: [
      [156, 141, BZ + 0.6],
      [182, 141, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },

  // Passo 4
  {
    id: "w-k8s-p0",
    points: [
      [72, 94, BZ + 0.6],
      [84, 54, BZ + 0.6],
      [96, 54, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "w-k8s-p1",
    points: [
      [72, 104, BZ + 0.6],
      [96, 104, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "w-k8s-p2",
    points: [
      [72, 114, BZ + 0.6],
      [84, 154, BZ + 0.6],
      [96, 154, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
  {
    id: "w-pods-prom",
    points: [
      [144, 104, BZ + 0.6],
      [170, 100, BZ + 0.6],
    ],
    steps: [4],
    tone: "ink",
  },
  {
    id: "w-prom-slo",
    points: [
      [218, 100, BZ + 0.6],
      [234, 100, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
];

const CALLOUTS: CalloutDef[] = [
  // Passo 0
  { id: "do0-vm", part: "vm-heavy", text: "VM duplica Guest OS", tone: "warn", steps: [0], stem: 22 },
  { id: "do0-ctr", part: "ctr-app", text: "bind 0.0.0.0:8080", tone: "brand", steps: [0], stem: 24 },
  { id: "do0-ex", part: "exit-lamp", text: "PID 1 · exit code 0", tone: "ok", steps: [0], stem: 22 },

  // Passo 1
  { id: "do1-env", part: "env-cart", text: "ENV externo fail-fast", tone: "brand", steps: [1], stem: 22 },
  { id: "do1-json", part: "json-pkt", text: "stdout JSON estruturado", tone: "ink", steps: [1], stem: 26 },
  { id: "do1-sink", part: "log-sink", text: "coletor centralizado", tone: "ok", steps: [1], stem: 22 },

  // Passo 2
  { id: "do2-bld", part: "build-stage", text: "builder 800MB descartado", tone: "warn", steps: [2], stem: 22 },
  { id: "do2-ci", part: "ci-gate", text: "CI testa antes do push", tone: "brand", steps: [2], stem: 26 },
  { id: "do2-rt", part: "runtime-img", text: "imagem runtime 28MB", tone: "ok", steps: [2], stem: 20 },

  // Passo 3
  { id: "do3-ngx", part: "nginx-proxy", text: "NGINX chaveia upstream", tone: "brand", steps: [3], stem: 24 },
  { id: "do3-blu", part: "cluster-blue", text: "Blue v1 · rollback pronto", tone: "ink", steps: [3], stem: 20 },
  { id: "do3-grn", part: "cluster-green", text: "Green v2 · Readiness OK", tone: "ok", steps: [3], stem: 22 },

  // Passo 4
  { id: "do4-hpa", part: "pod-2", text: "HPA escala 3 réplicas", tone: "brand", steps: [4], stem: 20 },
  { id: "do4-prm", part: "prom-srv", text: "Prometheus p95 & traces", tone: "ink", steps: [4], stem: 26 },
  { id: "do4-slo", part: "slo-gauge", text: "SLO 99.9% · budget OK", tone: "ok", steps: [4], stem: 22 },
];

export const DEVOPS_BENCH: TrackBenchSpec = {
  slug: "devops",
  benchTitle: "Bancada Cloud & SRE · Containers, CI/CD & Kubernetes",
  benchSubtitle:
    "Isolamento por Kernel Linux, fatores 12-Factor, imagens multi-stage, chaveamento Blue-Green e SLOs em produção",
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
      topicId: "base-processos-ambientes",
      tag: "0.0.0.0 & Exit",
      title: "Containers Leves no Kernel, Bind 0.0.0.0 e Exit Code",
      text: "Enquanto uma VM carrega um Guest OS inteiro, o container compartilha o Kernel do host via namespaces, escuta em 0.0.0.0:8080 para aceitar tráfego externo e devolve exit 0 ao encerrar limpo.",
      note: "Escutar em 127.0.0.1 dentro do container é a pegadinha clássica: o loopback do namespace aponta para o próprio container, deixando o host sem resposta!",
      changes: [
        ["+", "Container compartilha o Kernel sem o peso de uma VM inteira"],
        ["+", "Socket 0.0.0.0:8080 expõe a porta para fora do namespace"],
        ["+", "Sinal SIGTERM tratado devolvendo exit code 0 determinístico"],
      ],
      code: `# dentro do container: sempre 0.0.0.0, nunca apenas 127.0.0.1
SERVER_HOST=0.0.0.0 PORT=8080 ./app`,
    },
    {
      topicId: "ambiente-logs",
      tag: "12-Factor & JSON",
      title: "Configuração 12-Factor Fail-Fast e Logs JSON em stdout",
      text: "Um mesmo artefato roda em dev, staging e prod recebendo credenciais por variáveis de ambiente validadas no boot, enquanto grava logs JSON estruturados direto no stdout.",
      note: "Gravar log em arquivo dentro de container efêmero perde tudo quando o Pod reinicia; emitir JSON em uma linha no stdout alimenta o coletor central automaticamente.",
      changes: [
        ["+", "Cartucho .ENV injeta configuração externa com validação fail-fast"],
        ["+", "Eventos saem em JSON estruturado com traceId e nível"],
        ["~", "Arquivos locais de log trocados por stream contínuo em stdout"],
      ],
      code: `{"ts":"2026-03-10T12:00:01Z","level":"INFO","traceId":"9f2a","msg":"pedido_pago","ms":18}`,
    },
    {
      topicId: "containers-orquestracao",
      tag: "Multi-Stage CI",
      title: "Multi-Stage Dockerfile, Compose e Portão de CI",
      text: "O estágio BUILD compila o projeto com todos os SDKs e é descartado; apenas o artefato enxuto cruza o portão de testes da CI rumo à imagem SLIM orquestrada com o banco.",
      note: "Separar BUILD de RUNTIME reduz a imagem de centenas de megabytes para poucos MB, acelera o pull no deploy e elimina compiladores que serviriam a invasores.",
      changes: [
        ["+", "Estágio builder pesado compila e fica para trás após o COPY --from"],
        ["+", "Portão CI barra merge se lint, build ou testes falharem"],
        ["+", "Imagem runtime mínima sobe junto ao DB via Docker Compose"],
      ],
      code: `FROM eclipse-temurin:21-jdk AS build
RUN ./mvnw -q package -DskipTests
FROM eclipse-temurin:21-jre-alpine
COPY --from=build /app/target/app.jar /app.jar`,
    },
    {
      topicId: "cicd-deploy",
      tag: "Blue-Green",
      title: "Reverse Proxy NGINX e Deploy Blue-Green Zero-Downtime",
      text: "O cluster GREEN v2 sobe em paralelo ao BLUE v1; só depois que a sonda Readiness fica verde o NGINX vira a chave de tráfego sem derrubar nenhuma requisição em voo.",
      note: "Repare que o BLUE v1 continua de pé em standby: se a v2 apresentar regressão de latência nos primeiros minutos, o rollback é instantâneo no proxy.",
      changes: [
        ["+", "Sonda Readiness valida banco e dependências antes de abrir tráfego"],
        ["~", "NGINX comuta upstream do Blue v1 para o Green v2 sem downtime"],
        ["+", "Ambiente anterior preservado para rollback em segundos"],
      ],
      code: `upstream api_active {
  server app-green-v2:8080 max_fails=2 fail_timeout=5s;
  # server app-blue-v1:8080; # rollback imediato
}`,
    },
    {
      topicId: "kubernetes-observabilidade-sre",
      tag: "K8s & SLO",
      title: "Kubernetes Auto-Scaling, Prometheus e Error Budget SRE",
      text: "O Ingress distribui carga para réplicas Pod escaladas pelo HPA sob pico, enquanto o Prometheus coleta latência p95/erros e acompanha a saúde do SLO de 99.9%.",
      note: "Em SRE, alerta bom nasce do consumo do Error Budget (sintoma no usuário) e não de qualquer oscilação isolada de CPU que acorda o plantão à toa.",
      changes: [
        ["+", "HPA adiciona a réplica POD +1 automaticamente sob pressão"],
        ["+", "Prometheus raspa métricas RED (Rate, Errors, Duration p95)"],
        ["+", "Medidor de SLO 99.9% governa velocidade de deploys vs estabilidade"],
      ],
      code: `readinessProbe:
  httpGet: { path: /actuator/health/readiness, port: 8080 }
  periodSeconds: 5`,
    },
  ],
  partToStep: {
    "vm-heavy": 0,
    "kernel-slab": 0,
    "ctr-app": 0,
    "exit-lamp": 0,
    "env-cart": 1,
    "json-pkt": 1,
    "log-sink": 1,
    "build-stage": 2,
    "ci-gate": 2,
    "runtime-img": 2,
    "compose-db": 2,
    "nginx-proxy": 3,
    "cluster-blue": 3,
    "cluster-green": 3,
    "ready-probe": 3,
    "k8s-ing": 4,
    "pod-0": 4,
    "pod-1": 4,
    "pod-2": 4,
    "prom-srv": 4,
    "slo-gauge": 4,
  },
};
