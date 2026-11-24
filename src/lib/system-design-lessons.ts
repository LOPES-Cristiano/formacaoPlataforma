export type PedagogicalBeat =
  | "CONTEXTO"
  | "PROBLEMA"
  | "SOLUÇÃO"
  | "TÉCNICA"
  | "CASO"
  | "RESUMO";

export type SdNodeKind =
  | "users"
  | "lb"
  | "server"
  | "cache"
  | "cdn"
  | "db"
  | "queue"
  | "worker"
  | "limiter"
  | "breaker"
  | "ring"
  | "analytics";

export type SdPacketKind =
  | "request"
  | "response"
  | "miss"
  | "error"
  | "async"
  | "sync";

export interface SdDiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  kind: SdNodeKind;
  /** Coordenadas percentuais no viewBox 800x360 */
  x: number;
  y: number;
  /** Barra de CPU opcional (0..100) */
  cpuPct?: number;
  status?: "ok" | "warn" | "error" | "muted";
  highlight?: boolean;
}

export interface SdDiagramEdge {
  from: string;
  to: string;
  packet?: SdPacketKind;
  dashed?: boolean;
  label?: string;
}

export interface SdCalcCard {
  title: string;
  lines: string[];
}

export interface SdKpi {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "warn" | "bad";
}

export interface SdChangeItem {
  type: "add" | "change";
  text: string;
}

export interface SdSummaryTable {
  caption: string;
  headers: string[];
  rows: string[][];
  ruleOfThumb: string;
}

export interface SdLessonStep {
  shortLabel: string;
  title: string;
  beat: PedagogicalBeat;
  paragraphs: string[];
  keyIdea?: string;
  goodToKnow?: string;
  changes?: SdChangeItem[];
  kpis: SdKpi[];
  nodes: SdDiagramNode[];
  edges: SdDiagramEdge[];
  calcCard?: SdCalcCard;
  summaryTable?: SdSummaryTable;
}

export interface SdLearningGoal {
  text: string;
  /** Índice do passo (0-based) em que este objetivo é marcado como concluído */
  unlockAtStep: number;
}

export interface SystemDesignLesson {
  exSlug: string;
  title: string;
  chapter: string;
  hook: string;
  estimatedMinutes: number;
  difficulty: "Iniciante" | "Intermediário" | "Avançado";
  learningGoals: SdLearningGoal[];
  steps: SdLessonStep[];
}

export const SYSTEM_DESIGN_LESSONS: Record<string, SystemDesignLesson> = {
  ex01: {
    exSlug: "ex01",
    title: "Escala Vertical vs. Horizontal",
    chapter: "01. Fundamentos & Escala",
    hook: "Seu único servidor está derretendo sob tráfego viral. Você compra uma máquina maior ou adiciona mais máquinas?",
    estimatedMinutes: 8,
    difficulty: "Iniciante",
    learningGoals: [
      { text: "Identificar quando um servidor único satura", unlockAtStep: 1 },
      { text: "Entender o teto físico e o risco da escala vertical", unlockAtStep: 2 },
      { text: "Distribuir carga com Load Balancer + N servidores", unlockAtStep: 3 },
      { text: "Decidir quando usar vertical vs. horizontal", unlockAtStep: 4 },
    ],
    steps: [
      {
        shortLabel: "1 servidor",
        title: "Ponto de partida: tudo em uma única máquina",
        beat: "CONTEXTO",
        paragraphs: [
          "No começo do produto, 1 servidor com 4 vCPUs atende 250 req/s com folga. A arquitetura é simples, barata e sem rede extra entre serviços.",
          "Com CPU em 25%, a latência p95 fica em 35 ms e o time foca 100% em entregar produto.",
        ],
        goodToKnow:
          "Começar simples não é erro de arquitetura — é disciplina. Otimizar para milhões de usuários antes de ter mil gera custo desnecessário.",
        kpis: [
          { label: "USUÁRIOS", value: "1.200" },
          { label: "REQ / S", value: "250" },
          { label: "LATÊNCIA P95", value: "35 ms", tone: "good" },
          { label: "ERROS", value: "0%", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", sublabel: "1.2k ativos", kind: "users", x: 130, y: 180 },
          { id: "s1", label: "API Server #1", sublabel: "4 vCPU · 8 GB", kind: "server", x: 430, y: 180, cpuPct: 25, status: "ok" },
          { id: "db", label: "PostgreSQL", sublabel: "Primary", kind: "db", x: 675, y: 180, status: "ok" },
        ],
        edges: [
          { from: "u", to: "s1", packet: "request" },
          { from: "s1", to: "db", packet: "sync" },
        ],
      },
      {
        shortLabel: "Pico viral",
        title: "O post viralizou: tráfego multiplica por 10x",
        beat: "PROBLEMA",
        paragraphs: [
          "Uma campanha leva o tráfego para 2.400 req/s. Seu servidor só aguenta 1.000 req/s: a fila de conexões enche, a CPU trava em 100% e requisições começam a dar timeout.",
          "Acima de 85% de utilização, a fila cresce exponencialmente e a latência p95 salta de 35 ms para mais de 4 segundos.",
        ],
        keyIdea:
          "Saturação não degrada de forma linear: passar de 80% para 100% de CPU pode multiplicar a latência em 50x.",
        changes: [
          { type: "change", text: "Tráfego 250 → 2.400 req/s" },
          { type: "change", text: "CPU do API Server #1 em 100% (saturado)" },
          { type: "change", text: "Erros 503/timeout sobem para 58%" },
        ],
        kpis: [
          { label: "USUÁRIOS", value: "45.000", tone: "warn" },
          { label: "REQ / S", value: "2.400", tone: "bad" },
          { label: "LATÊNCIA P95", value: "4.200 ms", tone: "bad" },
          { label: "ERROS", value: "58%", tone: "bad" },
        ],
        nodes: [
          { id: "u", label: "Usuários", sublabel: "45k pico!", kind: "users", x: 130, y: 180, status: "warn" },
          { id: "s1", label: "API Server #1", sublabel: "4 vCPU · LENTO", kind: "server", x: 430, y: 180, cpuPct: 100, status: "error", highlight: true },
          { id: "db", label: "PostgreSQL", sublabel: "Primary", kind: "db", x: 675, y: 180, status: "ok" },
        ],
        edges: [
          { from: "u", to: "s1", packet: "error" },
          { from: "s1", to: "db", packet: "sync" },
        ],
      },
      {
        shortLabel: "Vertical",
        title: "Escala Vertical (Scale Up): máquina parruda",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Você migra para um servidor de 32 vCPUs sem mudar uma linha de código. Os erros zeram na hora e a latência cai para 48 ms.",
          "Mas existem dois limites duros: existe um teto físico de hardware (e o preço explode) e você ainda tem um Ponto Único de Falha (SPOF) — se essa máquina reiniciar, tudo cai.",
        ],
        goodToKnow:
          "Escala vertical é ótima para bancos relacionais no início e para ganhar tempo rápido durante um incidente.",
        changes: [
          { type: "change", text: "API Server #1: 4 vCPU → 32 vCPU" },
          { type: "change", text: "Erros 58% → 0% (sem mudar código)" },
          { type: "change", text: "Custo sobe ~8x e SPOF continua" },
        ],
        kpis: [
          { label: "USUÁRIOS", value: "45.000" },
          { label: "REQ / S", value: "2.400" },
          { label: "LATÊNCIA P95", value: "48 ms", tone: "good" },
          { label: "DISPONIBILIDADE", value: "SPOF", tone: "warn" },
        ],
        nodes: [
          { id: "u", label: "Usuários", sublabel: "45k ativos", kind: "users", x: 130, y: 180 },
          { id: "s1", label: "API Server XL", sublabel: "32 vCPU · 128 GB", kind: "server", x: 430, y: 180, cpuPct: 62, status: "warn", highlight: true },
          { id: "db", label: "PostgreSQL", sublabel: "Primary", kind: "db", x: 675, y: 180, status: "ok" },
        ],
        edges: [
          { from: "u", to: "s1", packet: "request" },
          { from: "s1", to: "db", packet: "sync" },
        ],
      },
      {
        shortLabel: "Horizontal",
        title: "Escala Horizontal (Scale Out): Load Balancer + 3 nós",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Agora colocamos um Load Balancer na frente de 3 servidores stateless idênticos. Cada máquina recebe ~800 req/s (80% de carga).",
          "Se o tráfego dobrar na Black Friday, basta subir mais instâncias. Se uma máquina morrer, o Load Balancer remove-a da rotação sem derrubar o site.",
        ],
        keyIdea:
          "Para escalar horizontalmente, seus servidores de aplicação precisam ser stateless (sem sessão presa na memória local).",
        changes: [
          { type: "add", text: "Load Balancer na entrada" },
          { type: "add", text: "API #2 e API #3 (3 instâncias iguais)" },
          { type: "change", text: "Eliminado ponto único de falha na API" },
        ],
        kpis: [
          { label: "INSTÂNCIAS", value: "3 nós", tone: "good" },
          { label: "REQ / S", value: "2.400 (800/nó)" },
          { label: "LATÊNCIA P95", value: "42 ms", tone: "good" },
          { label: "ERROS", value: "0%", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", sublabel: "45k ativos", kind: "users", x: 95, y: 180 },
          { id: "lb", label: "Load Balancer", sublabel: "L7 · Health Check", kind: "lb", x: 265, y: 180, highlight: true },
          { id: "s1", label: "API #1", sublabel: "800 req/s", kind: "server", x: 470, y: 75, cpuPct: 80, status: "ok" },
          { id: "s2", label: "API #2", sublabel: "800 req/s", kind: "server", x: 470, y: 180, cpuPct: 80, status: "ok", highlight: true },
          { id: "s3", label: "API #3", sublabel: "800 req/s", kind: "server", x: 470, y: 285, cpuPct: 80, status: "ok", highlight: true },
          { id: "db", label: "PostgreSQL", sublabel: "Primary", kind: "db", x: 690, y: 180, status: "ok" },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
          { from: "lb", to: "s2", packet: "request" },
          { from: "lb", to: "s3", packet: "request" },
          { from: "s1", to: "db", packet: "sync" },
          { from: "s2", to: "db", packet: "sync" },
          { from: "s3", to: "db", packet: "sync" },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Comparativo direto: Vertical vs. Horizontal",
        beat: "RESUMO",
        paragraphs: [
          "Na prática, times experientes combinam as duas: máquinas de tamanho razoável (vertical) multiplicadas horizontalmente com auto-scaling.",
        ],
        kpis: [
          { label: "ESTRATÉGIA", value: "Híbrida", tone: "good" },
          { label: "ELASTICIDADE", value: "Alta", tone: "good" },
          { label: "TOLERÂNCIA", value: "N-1 nós", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 95, y: 180 },
          { id: "lb", label: "Load Balancer", kind: "lb", x: 265, y: 180 },
          { id: "s1", label: "API #1", kind: "server", x: 470, y: 95, cpuPct: 55, status: "ok" },
          { id: "s2", label: "API #2", kind: "server", x: 470, y: 265, cpuPct: 55, status: "ok" },
          { id: "db", label: "PostgreSQL", kind: "db", x: 690, y: 180, status: "ok" },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
          { from: "lb", to: "s2", packet: "request" },
          { from: "s1", to: "db", packet: "sync" },
          { from: "s2", to: "db", packet: "sync" },
        ],
        summaryTable: {
          caption: "Comparação entre Escala Vertical e Escala Horizontal",
          headers: ["Critério", "Vertical (Scale Up)", "Horizontal (Scale Out)"],
          rows: [
            ["Como funciona", "Mais CPU/RAM na mesma máquina", "Mais máquinas + Load Balancer"],
            ["Mudança no código", "Quase nenhuma", "App precisa ser stateless"],
            ["Teto de escala", "Limite físico de hardware", "Praticamente ilimitado"],
            ["Falha de máquina", "Sistema cai inteiro (SPOF)", "Outros nós absorvem o tráfego"],
            ["Ideal para", "Início do projeto e DB inicial", "APIs em produção e picos variáveis"],
          ],
          ruleOfThumb:
            "Regra de bolso: escale verticalmente até ficar caro ou arriscado; escale horizontalmente para alta disponibilidade e crescimento contínuo.",
        },
      },
    ],
  },

  ex02: {
    exSlug: "ex02",
    title: "Balanceamento de Carga (Load Balancing)",
    chapter: "01. Fundamentos & Escala",
    hook: "Você tem 3 servidores atrás de um Load Balancer, mas o servidor #2 trava. Como garantir 0% de erro para os clientes?",
    estimatedMinutes: 7,
    difficulty: "Iniciante",
    learningGoals: [
      { text: "Entender distribuição Round-Robin entre instâncias", unlockAtStep: 0 },
      { text: "Ver o impacto de um nó morto sem Health Check", unlockAtStep: 1 },
      { text: "Isolar falhas automaticamente com Health Checks", unlockAtStep: 2 },
      { text: "Comparar Round-Robin, Least Connections e IP Hash", unlockAtStep: 3 },
    ],
    steps: [
      {
        shortLabel: "Round-Robin",
        title: "Distribuição cíclica: 1 → 2 → 3 → 1",
        beat: "CONTEXTO",
        paragraphs: [
          "O algoritmo Round-Robin entrega cada nova requisição ao próximo servidor da lista em ciclo. É simples, O(1) e funciona muito bem quando as máquinas têm hardware igual.",
        ],
        kpis: [
          { label: "ALGORITMO", value: "Round-Robin" },
          { label: "NÓS ATIVOS", value: "3 / 3", tone: "good" },
          { label: "ERROS 502", value: "0%", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Clientes", kind: "users", x: 100, y: 180 },
          { id: "lb", label: "Load Balancer", sublabel: "Round-Robin", kind: "lb", x: 310, y: 180, highlight: true },
          { id: "s1", label: "api-1", sublabel: "200 OK", kind: "server", x: 580, y: 70, cpuPct: 42, status: "ok" },
          { id: "s2", label: "api-2", sublabel: "200 OK", kind: "server", x: 580, y: 180, cpuPct: 40, status: "ok" },
          { id: "s3", label: "api-3", sublabel: "200 OK", kind: "server", x: 580, y: 290, cpuPct: 41, status: "ok" },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
          { from: "lb", to: "s2", packet: "request" },
          { from: "lb", to: "s3", packet: "request" },
        ],
      },
      {
        shortLabel: "Nó caiu",
        title: "Sem Health Check, 33% dos usuários veem erro 502",
        beat: "PROBLEMA",
        paragraphs: [
          "O processo do `api-2` travou por falta de memória. Sem monitoramento ativo, o Load Balancer continua mandando 1 em cada 3 requisições para o nó morto.",
        ],
        changes: [
          { type: "change", text: "api-2 ficou indisponível" },
          { type: "change", text: "1/3 do tráfego retorna 502 Bad Gateway" },
        ],
        kpis: [
          { label: "NÓS SAUDÁVEIS", value: "2 / 3", tone: "warn" },
          { label: "ERROS 502", value: "33%", tone: "bad" },
          { label: "LATÊNCIA P95", value: "5.000 ms", tone: "bad" },
        ],
        nodes: [
          { id: "u", label: "Clientes", kind: "users", x: 100, y: 180 },
          { id: "lb", label: "Load Balancer", sublabel: "Cego para falhas", kind: "lb", x: 310, y: 180, status: "warn" },
          { id: "s1", label: "api-1", sublabel: "200 OK", kind: "server", x: 580, y: 70, cpuPct: 42, status: "ok" },
          { id: "s2", label: "api-2", sublabel: "CRASHED", kind: "server", x: 580, y: 180, cpuPct: 0, status: "error", highlight: true },
          { id: "s3", label: "api-3", sublabel: "200 OK", kind: "server", x: 580, y: 290, cpuPct: 41, status: "ok" },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
          { from: "lb", to: "s2", packet: "error" },
          { from: "lb", to: "s3", packet: "request" },
        ],
      },
      {
        shortLabel: "Health Check",
        title: "Remoção automática com GET /health",
        beat: "SOLUÇÃO",
        paragraphs: [
          "A cada 5 segundos, o Load Balancer chama `GET /health` em cada servidor. Após 2 falhas consecutivas, o `api-2` é retirado da rotação e o tráfego flui 100% entre `api-1` e `api-3`.",
        ],
        keyIdea:
          "Um endpoint `/health` rápido deve testar se o processo responde — nunca faça queries pesadas nele, senão o próprio health check derruba o servidor.",
        changes: [
          { type: "add", text: "Probe periódico GET /health a cada 5s" },
          { type: "change", text: "api-2 isolado do pool automaticamente" },
          { type: "change", text: "Erros 502 caem de 33% → 0%" },
        ],
        kpis: [
          { label: "POOL ATIVO", value: "api-1, api-3", tone: "good" },
          { label: "ERROS 502", value: "0%", tone: "good" },
          { label: "CPU RESTANTE", value: "62%", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Clientes", kind: "users", x: 100, y: 180 },
          { id: "lb", label: "Load Balancer", sublabel: "Health Check ON", kind: "lb", x: 310, y: 180, status: "ok", highlight: true },
          { id: "s1", label: "api-1", sublabel: "50% tráfego", kind: "server", x: 580, y: 70, cpuPct: 62, status: "ok" },
          { id: "s2", label: "api-2", sublabel: "REMOVIDO", kind: "server", x: 580, y: 180, status: "muted" },
          { id: "s3", label: "api-3", sublabel: "50% tráfego", kind: "server", x: 580, y: 290, cpuPct: 62, status: "ok" },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
          { from: "lb", to: "s3", packet: "request" },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Escolhendo o algoritmo de balanceamento",
        beat: "RESUMO",
        paragraphs: [
          "Round-Robin resolve 80% dos casos. Quando requisições têm durações muito diferentes (ex.: streaming ou relatórios pesados), prefira Least Connections.",
        ],
        kpis: [
          { label: "PADRÃO", value: "Round-Robin" },
          { label: "CARGAS LONGAS", value: "Least Conn." },
          { label: "FAILOVER", value: "Automático", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Clientes", kind: "users", x: 100, y: 180 },
          { id: "lb", label: "Load Balancer", kind: "lb", x: 310, y: 180 },
          { id: "s1", label: "api-1", kind: "server", x: 580, y: 105, cpuPct: 45, status: "ok" },
          { id: "s3", label: "api-3", kind: "server", x: 580, y: 255, cpuPct: 45, status: "ok" },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
          { from: "lb", to: "s3", packet: "request" },
        ],
        summaryTable: {
          caption: "Algoritmos de Load Balancing",
          headers: ["Algoritmo", "Como escolhe", "Melhor cenário"],
          rows: [
            ["Round-Robin", "Sequencial em ciclo", "Servidores iguais e requisições rápidas"],
            ["Weighted RR", "Proporcional ao peso", "Servidores com capacidades diferentes"],
            ["Least Connections", "Nó com menos conexões abertas", "WebSockets, uploads ou queries longas"],
            ["IP Hash", "Hash do IP do cliente", "Afinidade simples sem cookie"],
          ],
          ruleOfThumb:
            "Regra de bolso: comece com Round-Robin + Health Check ativo; migre para Least Connections se notar servidores desbalanceados por requisições longas.",
        },
      },
    ],
  },

  ex03: {
    exSlug: "ex03",
    title: "Contas de Guardanapo (Estimativa de Capacidade)",
    chapter: "01. Fundamentos & Escala",
    hook: "Seu app terá 10 milhões de usuários diários. Você precisa de 2 servidores, 10 ou 200? Vamos calcular em 60 segundos.",
    estimatedMinutes: 7,
    difficulty: "Iniciante",
    learningGoals: [
      { text: "Converter DAU em requisições por segundo (média)", unlockAtStep: 1 },
      { text: "Dimensionar para o pico (regra dos 3x)", unlockAtStep: 2 },
      { text: "Adicionar margem de segurança (+30% de servidores)", unlockAtStep: 3 },
      { text: "Estimar armazenamento anual em GB/TB", unlockAtStep: 4 },
    ],
    steps: [
      {
        shortLabel: "Premissas",
        title: "Comece pelos números que você conhece",
        beat: "CONTEXTO",
        paragraphs: [
          "Em System Design, você não busca exatidão decimal — busca a ordem de grandeza. Sabemos apenas que temos 10 milhões de usuários ativos/dia (DAU), fazendo ~20 requisições cada.",
          "Observe os cards no topo: os 4 indicadores desconhecidos começam como `?` e vamos preenchê-los passo a passo.",
        ],
        kpis: [
          { label: "DAU", value: "10M" },
          { label: "MÉDIA REQ/S", value: "?" },
          { label: "PICO REQ/S", value: "?" },
          { label: "SERVIDORES", value: "?" },
          { label: "DISCO / ANO", value: "?" },
        ],
        nodes: [
          { id: "u", label: "10M Usuários/dia", sublabel: "20 req cada", kind: "users", x: 180, y: 180, highlight: true },
          { id: "s", label: "Cluster API", sublabel: "? servidores", kind: "server", x: 470, y: 180, status: "muted" },
          { id: "db", label: "Storage", sublabel: "? GB/ano", kind: "db", x: 690, y: 180, status: "muted" },
        ],
        edges: [
          { from: "u", to: "s", packet: "request", dashed: true },
          { from: "s", to: "db", packet: "sync", dashed: true },
        ],
        calcCard: {
          title: "Premissas do problema",
          lines: [
            "DAU = 10.000.000 usuários",
            "20 req/usuário/dia = 200M req/dia",
            "1 dia = 86.400 segundos",
          ],
        },
      },
      {
        shortLabel: "Média req/s",
        title: "Passo 1: requisições médias por segundo",
        beat: "TÉCNICA",
        paragraphs: [
          "Dividimos 200 milhões de requisições por 86.400 segundos no dia: chegamos a ~2.315 req/s de média.",
        ],
        goodToKnow:
          "Truque de entrevista: arredonde 86.400s para 100.000s (10⁵) para fazer de cabeça em 3 segundos (200M ÷ 100k ≈ 2.000 req/s).",
        changes: [{ type: "change", text: "MÉDIA REQ/S: ? → 2.315 req/s" }],
        kpis: [
          { label: "DAU", value: "10M" },
          { label: "MÉDIA REQ/S", value: "2.315", tone: "good" },
          { label: "PICO REQ/S", value: "?" },
          { label: "SERVIDORES", value: "?" },
          { label: "DISCO / ANO", value: "?" },
        ],
        nodes: [
          { id: "u", label: "10M Usuários/dia", sublabel: "2.315 req/s médio", kind: "users", x: 180, y: 180 },
          { id: "s", label: "Cluster API", sublabel: "2.315 req/s", kind: "server", x: 470, y: 180, highlight: true },
          { id: "db", label: "Storage", sublabel: "? GB/ano", kind: "db", x: 690, y: 180, status: "muted" },
        ],
        edges: [{ from: "u", to: "s", packet: "request" }],
        calcCard: {
          title: "Cálculo da média",
          lines: [
            "200.000.000 ÷ 86.400 s",
            "= 2.315 req/s (média)",
          ],
        },
      },
      {
        shortLabel: "Pico 3x",
        title: "Passo 2: tráfego não é uniforme — planeje para o pico",
        beat: "PROBLEMA",
        paragraphs: [
          "Às 3h da manhã quase ninguém acessa; às 20h todo mundo acessa junto. Uma regra prática de mercado é multiplicar a média por 3x para estimar o pico diário: ~6.945 req/s.",
        ],
        keyIdea:
          "Sistemas dimensionados pela média caem todos os dias no horário nobre. Sempre dimensione pela carga de pico.",
        changes: [{ type: "change", text: "PICO REQ/S: ? → 6.945 req/s (3x média)" }],
        kpis: [
          { label: "DAU", value: "10M" },
          { label: "MÉDIA REQ/S", value: "2.315" },
          { label: "PICO REQ/S", value: "6.945", tone: "warn" },
          { label: "SERVIDORES", value: "?" },
          { label: "DISCO / ANO", value: "?" },
        ],
        nodes: [
          { id: "u", label: "Horário de Pico", sublabel: "6.945 req/s", kind: "users", x: 180, y: 180, status: "warn" },
          { id: "s", label: "Cluster API", sublabel: "Precisa aguentar 7k/s", kind: "server", x: 470, y: 180, status: "warn", highlight: true },
          { id: "db", label: "Storage", sublabel: "? GB/ano", kind: "db", x: 690, y: 180, status: "muted" },
        ],
        edges: [{ from: "u", to: "s", packet: "request" }],
        calcCard: {
          title: "Fator de Pico (3x)",
          lines: [
            "2.315 req/s × 3",
            "= 6.945 req/s (~7.000 req/s)",
          ],
        },
      },
      {
        shortLabel: "Servidores",
        title: "Passo 3: servidores + 30% de folga operacional",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Se cada servidor sustenta ~1.000 req/s, 6.945 ÷ 1.000 = 7 servidores no limite. Adicionamos +30% de folga para deploys (rolling update) e falha de nó → 10 servidores.",
        ],
        changes: [
          { type: "change", text: "SERVIDORES: ? → 10 máquinas (7 + 30% folga)" },
        ],
        kpis: [
          { label: "DAU", value: "10M" },
          { label: "MÉDIA REQ/S", value: "2.315" },
          { label: "PICO REQ/S", value: "6.945" },
          { label: "SERVIDORES", value: "10 nós", tone: "good" },
          { label: "DISCO / ANO", value: "?" },
        ],
        nodes: [
          { id: "u", label: "Horário de Pico", sublabel: "6.945 req/s", kind: "users", x: 110, y: 180 },
          { id: "lb", label: "Load Balancer", kind: "lb", x: 290, y: 180 },
          { id: "s1", label: "10× API Nodes", sublabel: "~700 req/s cada", kind: "server", x: 510, y: 180, cpuPct: 70, status: "ok", highlight: true },
          { id: "db", label: "Storage", sublabel: "? GB/ano", kind: "db", x: 705, y: 180, status: "muted" },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
        ],
        calcCard: {
          title: "Dimensionamento",
          lines: [
            "6.945 ÷ 1.000 = 6,95",
            "6,95 × 1,30 = 9,03 → 10 nós",
          ],
        },
      },
      {
        shortLabel: "Disco & Resumo",
        title: "Passo 4: armazenamento anual (~70 TB/ano)",
        beat: "RESUMO",
        paragraphs: [
          "Com 1 KB por registro em 200M req/dia, geramos ~200 GB/dia — quase 70 TB por ano. Esse número já avisa de cara que 1 único disco não vai bastar: precisaremos de particionamento/sharding ou arquivamento.",
        ],
        changes: [{ type: "change", text: "DISCO / ANO: ? → ~69.619 GB (~70 TB)" }],
        kpis: [
          { label: "DAU", value: "10M" },
          { label: "MÉDIA REQ/S", value: "2.315" },
          { label: "PICO REQ/S", value: "6.945" },
          { label: "SERVIDORES", value: "10 nós", tone: "good" },
          { label: "DISCO / ANO", value: "~70 TB", tone: "warn" },
        ],
        nodes: [
          { id: "u", label: "10M DAU", kind: "users", x: 110, y: 180 },
          { id: "lb", label: "Load Balancer", kind: "lb", x: 290, y: 180 },
          { id: "s1", label: "10× API Nodes", kind: "server", x: 500, y: 180, cpuPct: 70, status: "ok" },
          { id: "db", label: "Storage 70 TB", sublabel: "Sharded / Cold", kind: "db", x: 705, y: 180, status: "warn", highlight: true },
        ],
        edges: [
          { from: "u", to: "lb", packet: "request" },
          { from: "lb", to: "s1", packet: "request" },
          { from: "s1", to: "db", packet: "sync" },
        ],
        summaryTable: {
          caption: "Números de referência para contas de guardanapo",
          headers: ["Grandeza", "Referência prática", "Por que importa"],
          rows: [
            ["Segundos por dia", "86.400 (~10⁵)", "Converte tráfego diário em req/s"],
            ["Fator de pico", "2x a 5x a média (use 3x)", "Evita quedas em horário nobre"],
            ["Folga de cluster", "+30% servidores", "Aguenta deploys e falhas de nó"],
            ["1M registros × 1 KB", "≈ 1 GB", "Estima disco e necessidade de sharding"],
          ],
          ruleOfThumb:
            "Regra de bolso: a conta de guardanapo existe para responder 'cabe em 1 máquina ou precisa distribuir?' antes de desenhar caixinhas.",
        },
      },
    ],
  },

  ex04: {
    exSlug: "ex04",
    title: "Estratégias de Cache (Cache-Aside & TTL)",
    chapter: "02. Cache & Performance",
    hook: "O mesmo catálogo de produtos é lido 50.000 vezes por minuto no PostgreSQL. Por que recalcular o que quase nunca muda?",
    estimatedMinutes: 8,
    difficulty: "Iniciante",
    learningGoals: [
      { text: "Identificar gargalo de leituras repetidas no banco", unlockAtStep: 0 },
      { text: "Aplicar o fluxo Cache-Aside (HIT vs. MISS)", unlockAtStep: 1 },
      { text: "Usar TTL para equilibrar frescor e performance", unlockAtStep: 2 },
      { text: "Prevenir dados obsoletos e Thundering Herd", unlockAtStep: 3 },
    ],
    steps: [
      {
        shortLabel: "Sem cache",
        title: "Toda leitura bate no disco do banco",
        beat: "PROBLEMA",
        paragraphs: [
          "100% das consultas vão direto ao PostgreSQL. Como ler do disco + executar JOIN leva ~45 ms, a CPU do banco chega a 95% mesmo servindo os mesmos 200 produtos populares.",
        ],
        kpis: [
          { label: "CACHE HIT", value: "0%", tone: "bad" },
          { label: "QUERIES DB/S", value: "5.000", tone: "bad" },
          { label: "LATÊNCIA P95", value: "180 ms", tone: "warn" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 130, y: 180 },
          { id: "api", label: "API", kind: "server", x: 390, y: 180, cpuPct: 45, status: "ok" },
          { id: "db", label: "PostgreSQL", sublabel: "5.000 q/s · 95% CPU", kind: "db", x: 660, y: 180, cpuPct: 95, status: "error", highlight: true },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "db", packet: "error" },
        ],
      },
      {
        shortLabel: "Cache-Aside",
        title: "Redis na frente: 90% das leituras em < 2 ms",
        beat: "SOLUÇÃO",
        paragraphs: [
          "No padrão Cache-Aside, a API checa o Redis primeiro. Se encontrar (HIT), responde em ~1 ms. Se não encontrar (MISS), busca no PostgreSQL, grava no Redis com TTL e devolve.",
        ],
        keyIdea:
          "Regra 80/20: em quase todo sistema, 20% dos dados recebem 80%+ das leituras. Cachear esse conjunto quente salva o banco.",
        changes: [
          { type: "add", text: "Redis in-memory (~1 ms por leitura)" },
          { type: "change", text: "Queries no DB caem de 5.000 → 500/s" },
          { type: "change", text: "Latência p95 cai de 180 ms → 12 ms" },
        ],
        kpis: [
          { label: "CACHE HIT", value: "90%", tone: "good" },
          { label: "QUERIES DB/S", value: "500", tone: "good" },
          { label: "LATÊNCIA P95", value: "12 ms", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 100, y: 180 },
          { id: "api", label: "API", kind: "server", x: 320, y: 180, cpuPct: 35, status: "ok" },
          { id: "c", label: "Redis Cache", sublabel: "90% HIT · 1 ms", kind: "cache", x: 540, y: 90, status: "ok", highlight: true },
          { id: "db", label: "PostgreSQL", sublabel: "10% MISS · 15% CPU", kind: "db", x: 540, y: 270, cpuPct: 15, status: "ok" },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "c", packet: "response", label: "HIT" },
          { from: "api", to: "db", packet: "miss", dashed: true, label: "MISS" },
        ],
      },
      {
        shortLabel: "TTL & Expiração",
        title: "Quando o TTL expira: equilíbrio entre frescor e carga",
        beat: "CASO",
        paragraphs: [
          "Sem TTL (Time-To-Live), o cache enche de memória morta e mostra preços antigos para sempre. Com TTL curto (ex.: 60s), os dados se renovam automaticamente.",
          "Cuidado com chaves hiper-populares expirando ao mesmo tempo (**Thundering Herd**): adicione um pequeno jitter aleatório no TTL ou invalide no update.",
        ],
        goodToKnow:
          "Ao atualizar um produto no banco, delete a chave no Redis (`DEL produto:p1`) em vez de tentar atualizar os dois em paralelo.",
        changes: [
          { type: "add", text: "TTL com jitter aleatório (+0..15%)" },
          { type: "change", text: "Invalidação explícita em escritas" },
        ],
        kpis: [
          { label: "TTL", value: "60s ± jitter" },
          { label: "STALE WINDOW", value: "Baixa", tone: "good" },
          { label: "THUNDERING HERD", value: "Mitigado", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 100, y: 180 },
          { id: "api", label: "API", sublabel: "TTL + Invalidate", kind: "server", x: 320, y: 180, status: "ok" },
          { id: "c", label: "Redis Cache", sublabel: "TTL 60s + jitter", kind: "cache", x: 560, y: 95, status: "ok", highlight: true },
          { id: "db", label: "PostgreSQL", sublabel: "Fonte da verdade", kind: "db", x: 560, y: 265, status: "ok" },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "c", packet: "response" },
          { from: "api", to: "db", packet: "sync", dashed: true },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Quando usar Cache-Aside vs. Write-Through",
        beat: "RESUMO",
        paragraphs: [
          "Cache-Aside é o padrão mais adotado em produção por ser resiliente: se o Redis cair, o sistema continua funcionando (mais lento, mas vivo).",
        ],
        kpis: [
          { label: "PADRÃO", value: "Cache-Aside", tone: "good" },
          { label: "RESILIÊNCIA", value: "Alta", tone: "good" },
        ],
        nodes: [
          { id: "api", label: "API", kind: "server", x: 240, y: 180 },
          { id: "c", label: "Redis", kind: "cache", x: 520, y: 100, status: "ok" },
          { id: "db", label: "PostgreSQL", kind: "db", x: 520, y: 260, status: "ok" },
        ],
        edges: [
          { from: "api", to: "c", packet: "response" },
          { from: "api", to: "db", packet: "miss", dashed: true },
        ],
        summaryTable: {
          caption: "Comparação de estratégias de cache",
          headers: ["Estratégia", "Como funciona", "Trade-off principal"],
          rows: [
            ["Cache-Aside", "App lê cache; em MISS lê DB e popula", "Primeiro acesso é MISS; simples e resiliente"],
            ["Write-Through", "Escreve no cache e no DB juntos", "Cache sempre quente, mas escrita fica mais lenta"],
            ["Write-Back", "Escreve só no cache e persiste depois", "Escrita ultrarrápida, risco de perda se cair"],
          ],
          ruleOfThumb:
            "Regra de bolso: comece sempre com Cache-Aside + TTL + exclusão da chave quando o dado mudar.",
        },
      },
    ],
  },

  ex05: {
    exSlug: "ex05",
    title: "CDN & Edge Caching",
    chapter: "02. Cache & Performance",
    hook: "Seu servidor está nos EUA, mas 70% dos usuários estão no Brasil, Europa e Japão. Como cortar 180 ms de latência sem duplicar o backend?",
    estimatedMinutes: 6,
    difficulty: "Iniciante",
    learningGoals: [
      { text: "Entender o custo físico da distância geográfica", unlockAtStep: 0 },
      { text: "Servir estáticos direto do PoP (Edge) mais próximo", unlockAtStep: 1 },
      { text: "Configurar Cache-Control e versionamento de assets", unlockAtStep: 2 },
    ],
    steps: [
      {
        shortLabel: "Sem CDN",
        title: "A velocidade da luz cobra caro em cada requisição",
        beat: "PROBLEMA",
        paragraphs: [
          "Um usuário em São Paulo ou Tóquio precisa atravessar cabos submarinos até a origem nos EUA para baixar cada imagem, fonte e bundle JS.",
        ],
        kpis: [
          { label: "LATÊNCIA BR", value: "185 ms", tone: "warn" },
          { label: "LATÊNCIA JP", value: "240 ms", tone: "bad" },
          { label: "BANDA ORIGEM", value: "100%", tone: "bad" },
        ],
        nodes: [
          { id: "br", label: "Usuário BR", kind: "users", x: 110, y: 95 },
          { id: "jp", label: "Usuário JP", kind: "users", x: 110, y: 265 },
          { id: "org", label: "Origem (US-East)", sublabel: "Saturada de estáticos", kind: "server", x: 640, y: 180, cpuPct: 88, status: "error", highlight: true },
        ],
        edges: [
          { from: "br", to: "org", packet: "error", label: "185 ms" },
          { from: "jp", to: "org", packet: "error", label: "240 ms" },
        ],
      },
      {
        shortLabel: "CDN Edge",
        title: "PoPs distribuídos entregam conteúdo a 15 ms",
        beat: "SOLUÇÃO",
        paragraphs: [
          "A CDN replica automaticamente imagens, CSS, JS e páginas estáticas em centenas de pontos de presença (PoPs). Apenas o primeiro MISS vai à origem; os milhões seguintes saem do Edge.",
        ],
        keyIdea:
          "Mover o dado para perto do usuário elimina não só latência, mas também até 90% da largura de banda do seu servidor de origem.",
        changes: [
          { type: "add", text: "Edge PoP São Paulo (18 ms) e Tóquio (12 ms)" },
          { type: "change", text: "Carga na origem cai 90%" },
        ],
        kpis: [
          { label: "LATÊNCIA BR", value: "18 ms", tone: "good" },
          { label: "LATÊNCIA JP", value: "12 ms", tone: "good" },
          { label: "BANDA ORIGEM", value: "8%", tone: "good" },
        ],
        nodes: [
          { id: "br", label: "Usuário BR", kind: "users", x: 95, y: 95 },
          { id: "jp", label: "Usuário JP", kind: "users", x: 95, y: 265 },
          { id: "ebr", label: "CDN Edge SP", sublabel: "HIT · 18 ms", kind: "cdn", x: 365, y: 95, status: "ok", highlight: true },
          { id: "ejp", label: "CDN Edge JP", sublabel: "HIT · 12 ms", kind: "cdn", x: 365, y: 265, status: "ok", highlight: true },
          { id: "org", label: "Origem (US-East)", sublabel: "Só MISS", kind: "server", x: 660, y: 180, cpuPct: 14, status: "ok" },
        ],
        edges: [
          { from: "br", to: "ebr", packet: "response" },
          { from: "jp", to: "ejp", packet: "response" },
          { from: "ebr", to: "org", packet: "miss", dashed: true },
          { from: "ejp", to: "org", packet: "miss", dashed: true },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Invalidação inteligente: hash no nome do arquivo",
        beat: "RESUMO",
        paragraphs: [
          "Em vez de purgar a CDN manualmente a cada deploy, use nomes versionados (`app.8f3a1c.js`) com `Cache-Control: public, max-age=31536000, immutable`.",
        ],
        kpis: [
          { label: "CACHE ASSETS", value: "1 ano immutable", tone: "good" },
          { label: "HTML", value: "s-maxage curto" },
        ],
        nodes: [
          { id: "u", label: "Usuários Globais", kind: "users", x: 130, y: 180 },
          { id: "cdn", label: "CDN Global", sublabel: "300+ PoPs", kind: "cdn", x: 410, y: 180, status: "ok" },
          { id: "org", label: "Origem", kind: "server", x: 675, y: 180, status: "ok" },
        ],
        edges: [
          { from: "u", to: "cdn", packet: "response" },
          { from: "cdn", to: "org", packet: "miss", dashed: true },
        ],
        summaryTable: {
          caption: "O que colocar na CDN",
          headers: ["Tipo de conteúdo", "Cabeçalho recomendado", "Benefício"],
          rows: [
            ["JS/CSS com hash", "max-age=31536000, immutable", "Cache perpétuo sem risco de versão velha"],
            ["Imagens / Vídeos", "max-age=86400+", "Economia massiva de banda na origem"],
            ["Páginas públicas", "s-maxage=60, stale-while-revalidate", "Resposta rápida + atualização em segundo plano"],
            ["Dados privados", "private, no-store", "Nunca vaza dados de um usuário para outro"],
          ],
          ruleOfThumb:
            "Regra de bolso: nunca cacheie respostas autenticadas/privadas em CDN compartilhada sem isolamento rigoroso.",
        },
      },
    ],
  },

  ex06: {
    exSlug: "ex06",
    title: "Replicação de Banco (Primary & Read Replicas)",
    chapter: "03. Armazenamento & Dados em Escala",
    hook: "Sua API já escalou para 10 servidores, mas todos brigam pelo mesmo banco de dados. Como escalar leituras sem corromper escritas?",
    estimatedMinutes: 8,
    difficulty: "Intermediário",
    learningGoals: [
      { text: "Separar tráfego de escrita (Primary) e leitura (Replicas)", unlockAtStep: 1 },
      { text: "Compreender Replication Lag e consistência eventual", unlockAtStep: 2 },
      { text: "Aplicar Read-Your-Own-Writes em fluxos críticos", unlockAtStep: 3 },
    ],
    steps: [
      {
        shortLabel: "Banco único",
        title: "90% leituras travando os 10% de escritas",
        beat: "PROBLEMA",
        paragraphs: [
          "Relatórios, buscas e páginas de perfil consomem toda a I/O do PostgreSQL único, atrasando checkouts e cadastros críticos.",
        ],
        kpis: [
          { label: "LEITURAS", value: "90%" },
          { label: "ESCRITAS", value: "10%" },
          { label: "CPU DB", value: "96%", tone: "bad" },
        ],
        nodes: [
          { id: "api", label: "APIs (10 nós)", kind: "server", x: 180, y: 180 },
          { id: "db", label: "DB Único", sublabel: "READ + WRITE", kind: "db", x: 560, y: 180, cpuPct: 96, status: "error", highlight: true },
        ],
        edges: [{ from: "api", to: "db", packet: "error" }],
      },
      {
        shortLabel: "Read Replicas",
        title: "Read/Write Splitting: 1 Primary + 2 Read Replicas",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Todas as escritas (`INSERT/UPDATE/DELETE`) vão ao **Primary**, que replica continuamente o log (WAL) para **Read Replicas**. As leituras são balanceadas entre as réplicas.",
        ],
        changes: [
          { type: "add", text: "Replica #1 e Replica #2 somente leitura" },
          { type: "change", text: "CPU do Primary cai de 96% → 22%" },
        ],
        kpis: [
          { label: "PRIMARY", value: "22% CPU", tone: "good" },
          { label: "RÉPLICAS", value: "2 nós", tone: "good" },
          { label: "VAZÃO READ", value: "3x", tone: "good" },
        ],
        nodes: [
          { id: "api", label: "API Router", sublabel: "Read/Write Split", kind: "lb", x: 160, y: 180, highlight: true },
          { id: "p", label: "DB Primary", sublabel: "WRITE", kind: "db", x: 430, y: 80, cpuPct: 22, status: "ok" },
          { id: "r1", label: "Replica #1", sublabel: "READ", kind: "db", x: 640, y: 150, cpuPct: 38, status: "ok", highlight: true },
          { id: "r2", label: "Replica #2", sublabel: "READ", kind: "db", x: 640, y: 270, cpuPct: 38, status: "ok", highlight: true },
        ],
        edges: [
          { from: "api", to: "p", packet: "request", label: "WRITE" },
          { from: "api", to: "r1", packet: "response", label: "READ" },
          { from: "api", to: "r2", packet: "response", label: "READ" },
          { from: "p", to: "r1", packet: "async", dashed: true },
          { from: "p", to: "r2", packet: "async", dashed: true },
        ],
      },
      {
        shortLabel: "Replication Lag",
        title: "Armadilha: usuário salva o perfil e vê o nome antigo",
        beat: "CASO",
        paragraphs: [
          "Como a replicação é assíncrona (~50–300 ms de atraso), se o usuário atualiza o perfil no Primary e imediatamente recarrega a página lendo da Replica, pode ver o dado antigo!",
          "A solução: para o próprio autor da escrita (ou fluxos financeiros), roteie a leitura para o Primary (**Read-Your-Own-Writes**).",
        ],
        keyIdea:
          "Consistência eventual é excelente para feeds e catálogos; para o próprio usuário que acabou de editar algo, leia do Primary.",
        changes: [
          { type: "add", text: "Flag exigirConsistenciaForte → roteia para Primary" },
        ],
        kpis: [
          { label: "LAG MÉDIO", value: "120 ms", tone: "warn" },
          { label: "CONSISTÊNCIA", value: "Híbrida", tone: "good" },
        ],
        nodes: [
          { id: "api", label: "API Router", sublabel: "Read-Your-Writes", kind: "lb", x: 160, y: 180, highlight: true },
          { id: "p", label: "DB Primary", sublabel: "WRITE + Forte", kind: "db", x: 460, y: 95, cpuPct: 28, status: "ok", highlight: true },
          { id: "r1", label: "Replica #1", sublabel: "READ Eventual", kind: "db", x: 640, y: 255, cpuPct: 35, status: "ok" },
        ],
        edges: [
          { from: "api", to: "p", packet: "sync", label: "Forte" },
          { from: "api", to: "r1", packet: "response", label: "Eventual" },
          { from: "p", to: "r1", packet: "async", dashed: true, label: "120ms lag" },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Quando replicação basta e quando precisa de Sharding",
        beat: "RESUMO",
        paragraphs: [
          "Read Replicas escalam leituras e dão failover, mas **não** escalam escritas nem volume de disco (cada réplica guarda 100% dos dados). Quando escritas ou disco estourarem, entra o Sharding.",
        ],
        kpis: [
          { label: "ESCALA READ", value: "Sim", tone: "good" },
          { label: "ESCALA WRITE", value: "Não (1 Primary)", tone: "warn" },
        ],
        nodes: [
          { id: "p", label: "Primary", kind: "db", x: 250, y: 180, status: "ok" },
          { id: "r1", label: "Replica #1", kind: "db", x: 560, y: 105, status: "ok" },
          { id: "r2", label: "Replica #2", kind: "db", x: 560, y: 255, status: "ok" },
        ],
        edges: [
          { from: "p", to: "r1", packet: "async", dashed: true },
          { from: "p", to: "r2", packet: "async", dashed: true },
        ],
        summaryTable: {
          caption: "Replicação Assíncrona vs. Síncrona",
          headers: ["Modo", "Latência escrita", "Risco de lag/perda"],
          rows: [
            ["Assíncrona", "Baixa (não espera réplica)", "Lag em ms; pequena janela se Primary morrer"],
            ["Síncrona", "Alta (espera ACK da réplica)", "Zero perda, mas réplica lenta trava escrita"],
            ["Semi-síncrona", "Média (espera 1 réplica)", "Bom equilíbrio para dados financeiros"],
          ],
          ruleOfThumb:
            "Regra de bolso: use replicação assíncrona por padrão + Read-Your-Own-Writes no Primary para ações do próprio usuário.",
        },
      },
    ],
  },

  ex07: {
    exSlug: "ex07",
    title: "Sharding & Consistent Hashing",
    chapter: "03. Armazenamento & Dados em Escala",
    hook: "Você dividiu dados entre 3 servidores com `hash % 3`. Ao adicionar o 4º servidor, quase todo o cache quebrou de uma vez. Por quê?",
    estimatedMinutes: 9,
    difficulty: "Intermediário",
    learningGoals: [
      { text: "Ver por que `hash % N` move ~75% das chaves ao escalar", unlockAtStep: 1 },
      { text: "Entender o anel circular de Consistent Hashing", unlockAtStep: 2 },
      { text: "Reduzir movimentação para ~1/N das chaves ao adicionar nó", unlockAtStep: 3 },
    ],
    steps: [
      {
        shortLabel: "Hash % 3",
        title: "Particionamento simples com módulo",
        beat: "CONTEXTO",
        paragraphs: [
          "Com 3 servidores (`N = 3`), `hash(chave) % 3` distribui as chaves de forma uniforme entre S1, S2 e S3.",
        ],
        kpis: [
          { label: "SERVIDORES", value: "3" },
          { label: "CHAVES MOVIDAS", value: "0" },
        ],
        nodes: [
          { id: "r", label: "Router", sublabel: "key % 3", kind: "lb", x: 150, y: 180 },
          { id: "s1", label: "Shard 0", kind: "db", x: 520, y: 75, status: "ok" },
          { id: "s2", label: "Shard 1", kind: "db", x: 520, y: 180, status: "ok" },
          { id: "s3", label: "Shard 2", kind: "db", x: 520, y: 285, status: "ok" },
        ],
        edges: [
          { from: "r", to: "s1", packet: "request" },
          { from: "r", to: "s2", packet: "request" },
          { from: "r", to: "s3", packet: "request" },
        ],
      },
      {
        shortLabel: "Tempestade % 4",
        title: "Adicionar 1 nó muda o destino de quase tudo!",
        beat: "PROBLEMA",
        paragraphs: [
          "Ao subir o 4º nó, a fórmula vira `hash % 4`. De 6 chaves, 5 mudam de servidor! Em um cluster de cache, isso gera uma avalanche de cache misses que derruba o banco.",
        ],
        changes: [
          { type: "add", text: "Shard 3 (N passa de 3 → 4)" },
          { type: "change", text: "83% das chaves mudam de dono simultaneamente" },
        ],
        kpis: [
          { label: "SERVIDORES", value: "4" },
          { label: "CHAVES MOVIDAS", value: "5 / 6 (83%)", tone: "bad" },
        ],
        nodes: [
          { id: "r", label: "Router", sublabel: "key % 4 (!)", kind: "lb", x: 150, y: 180, status: "error" },
          { id: "s1", label: "Shard 0", sublabel: "Rehash", kind: "db", x: 520, y: 55, status: "error" },
          { id: "s2", label: "Shard 1", sublabel: "Rehash", kind: "db", x: 520, y: 138, status: "error" },
          { id: "s3", label: "Shard 2", sublabel: "Rehash", kind: "db", x: 520, y: 222, status: "error" },
          { id: "s4", label: "Shard 3 (Novo)", kind: "db", x: 520, y: 305, status: "warn", highlight: true },
        ],
        edges: [
          { from: "r", to: "s1", packet: "error" },
          { from: "r", to: "s2", packet: "error" },
          { from: "r", to: "s3", packet: "error" },
          { from: "r", to: "s4", packet: "error" },
        ],
      },
      {
        shortLabel: "Anel Circular",
        title: "Consistent Hashing: chaves e servidores no mesmo anel",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Mapeamos tanto servidores quanto chaves para um anel circular (`0..359°`). Cada chave pertence ao primeiro servidor encontrado no sentido horário.",
          "Quando inserimos `S4` na posição `150°`, apenas as chaves entre `60°` e `150°` migram para `S4` — todo o resto do cluster nem percebe!",
        ],
        keyIdea:
          "Consistent Hashing garante que adicionar ou remover 1 servidor mova em média apenas `1/N` das chaves (e com nós virtuais, o anel fica balanceado).",
        changes: [
          { type: "add", text: "Anel circular 0..359° com S4 em 150°" },
          { type: "change", text: "Chaves movidas caem de 83% → 17% (1 de 6)" },
        ],
        kpis: [
          { label: "SERVIDORES NO ANEL", value: "4", tone: "good" },
          { label: "CHAVES MOVIDAS", value: "1 / 6 (17%)", tone: "good" },
        ],
        nodes: [
          { id: "ring", label: "Anel 0..359°", sublabel: "Sentido horário", kind: "ring", x: 260, y: 180, highlight: true },
          { id: "s1", label: "S1 (60°)", kind: "db", x: 570, y: 55, status: "ok" },
          { id: "s4", label: "S4 (150° Novo)", sublabel: "Só 1 chave migra", kind: "db", x: 570, y: 138, status: "ok", highlight: true },
          { id: "s2", label: "S2 (180°)", kind: "db", x: 570, y: 222, status: "ok" },
          { id: "s3", label: "S3 (300°)", kind: "db", x: 570, y: 305, status: "ok" },
        ],
        edges: [
          { from: "ring", to: "s1", packet: "sync" },
          { from: "ring", to: "s4", packet: "response" },
          { from: "ring", to: "s2", packet: "sync" },
          { from: "ring", to: "s3", packet: "sync" },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Modular vs. Consistent Hashing",
        beat: "RESUMO",
        paragraphs: [
          "Consistent Hashing é a base de sistemas como DynamoDB, Cassandra, Redis Cluster e CDNs modernas.",
        ],
        kpis: [
          { label: "REBALANCEAMENTO", value: "O(K / N)", tone: "good" },
          { label: "VIRTUAL NODES", value: "Evita hotspots", tone: "good" },
        ],
        nodes: [
          { id: "ring", label: "Hash Ring", sublabel: "Virtual Nodes", kind: "ring", x: 260, y: 180, status: "ok" },
          { id: "s1", label: "Shards 1..N", kind: "db", x: 560, y: 180, status: "ok" },
        ],
        edges: [{ from: "ring", to: "s1", packet: "response" }],
        summaryTable: {
          caption: "Comparação de estratégias de particionamento",
          headers: ["Critério", "Hash Modular (% N)", "Consistent Hashing"],
          rows: [
            ["Chaves movidas ao escalar", "Quase 100% (~(N-1)/N)", "Apenas ~1/N das chaves"],
            ["Complexidade", "Trivial", "Moderada (busca binária no anel)"],
            ["Balanceamento", "Uniforme", "Uniforme usando nós virtuais"],
          ],
          ruleOfThumb:
            "Regra de bolso: se o número de nós pode mudar (auto-scaling ou falhas), use Consistent Hashing com nós virtuais.",
        },
      },
    ],
  },

  ex08: {
    exSlug: "ex08",
    title: "Filas de Mensagens & Dead-Letter Queue",
    chapter: "04. Comunicação Assíncrona",
    hook: "Na Black Friday, 10.000 pedidos chegam por segundo, mas o serviço de nota fiscal só processa 500/s. Como não perder nenhum pedido?",
    estimatedMinutes: 7,
    difficulty: "Intermediário",
    learningGoals: [
      { text: "Desacoplar produtor rápido de consumidor lento com fila", unlockAtStep: 1 },
      { text: "Isolar mensagens corrompidas (poison pills) com DLQ", unlockAtStep: 2 },
      { text: "Decidir quando usar comunicação síncrona vs. assíncrona", unlockAtStep: 3 },
    ],
    steps: [
      {
        shortLabel: "Síncrono",
        title: "Acoplamento direto derruba o checkout",
        beat: "PROBLEMA",
        paragraphs: [
          "Se o checkout espera a geração de PDF da nota fiscal e envio de e-mail antes de responder HTTP 200, qualquer lentidão no serviço secundário trava todas as vendas.",
        ],
        kpis: [
          { label: "CHECKOUT P95", value: "9.500 ms", tone: "bad" },
          { label: "PEDIDOS PERDIDOS", value: "42%", tone: "bad" },
        ],
        nodes: [
          { id: "u", label: "Compradores", kind: "users", x: 110, y: 180 },
          { id: "api", label: "Checkout API", sublabel: "Bloqueada", kind: "server", x: 370, y: 180, cpuPct: 98, status: "error" },
          { id: "nf", label: "Serviço NF-e", sublabel: "Máx 500/s", kind: "worker", x: 650, y: 180, cpuPct: 100, status: "error", highlight: true },
        ],
        edges: [
          { from: "u", to: "api", packet: "error" },
          { from: "api", to: "nf", packet: "error" },
        ],
      },
      {
        shortLabel: "Fila + Workers",
        title: "Amortecimento de picos (Queue-Based Load Leveling)",
        beat: "SOLUÇÃO",
        paragraphs: [
          "O Checkout apenas grava o pedido e publica um evento na fila (2 ms), respondendo imediatamente ao cliente. Workers consomem no seu próprio ritmo sem cair.",
        ],
        keyIdea:
          "Nunca coloque trabalho secundário (e-mail, PDF, analytics) no caminho crítico da requisição do usuário.",
        changes: [
          { type: "add", text: "Message Queue (SQS / RabbitMQ / Kafka)" },
          { type: "change", text: "Checkout p95 cai de 9.500 ms → 45 ms" },
        ],
        kpis: [
          { label: "CHECKOUT P95", value: "45 ms", tone: "good" },
          { label: "PEDIDOS PERDIDOS", value: "0%", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Compradores", kind: "users", x: 85, y: 180 },
          { id: "api", label: "Checkout API", sublabel: "202 Accepted", kind: "server", x: 265, y: 180, cpuPct: 35, status: "ok" },
          { id: "q", label: "Fila Pedidos", sublabel: "Buffer elástico", kind: "queue", x: 475, y: 180, status: "ok", highlight: true },
          { id: "w", label: "Workers NF-e", sublabel: "Ritmo estável", kind: "worker", x: 690, y: 180, cpuPct: 65, status: "ok" },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "q", packet: "async" },
          { from: "q", to: "w", packet: "async" },
        ],
      },
      {
        shortLabel: "Dead-Letter Queue",
        title: "Lidando com poison pills via DLQ",
        beat: "CASO",
        paragraphs: [
          "E se o pedido `ped-3` vier com um CPF malformado que sempre lança exceção? Após `maxTentativas = 3`, o broker move `ped-3` para a **Dead-Letter Queue (DLQ)** e dispara um alerta, sem bloquear os demais pedidos.",
        ],
        changes: [
          { type: "add", text: "Dead-Letter Queue (DLQ) após 3 falhas" },
          { type: "change", text: "Workers continuam saudáveis processando a fila" },
        ],
        kpis: [
          { label: "MAX RETRIES", value: "3 tentativas" },
          { label: "POISON PILLS", value: "Isoladas na DLQ", tone: "good" },
        ],
        nodes: [
          { id: "q", label: "Fila Principal", kind: "queue", x: 160, y: 180, status: "ok" },
          { id: "w", label: "Workers", sublabel: "Retry ≤ 3", kind: "worker", x: 420, y: 180, status: "ok", highlight: true },
          { id: "ok", label: "Concluídos", kind: "analytics", x: 675, y: 95, status: "ok" },
          { id: "dlq", label: "DLQ (Alerta)", sublabel: "ped-3 isolado", kind: "queue", x: 675, y: 265, status: "warn", highlight: true },
        ],
        edges: [
          { from: "q", to: "w", packet: "async" },
          { from: "w", to: "ok", packet: "response" },
          { from: "w", to: "dlq", packet: "error", dashed: true },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Síncrono vs. Assíncrono na prática",
        beat: "RESUMO",
        paragraphs: [
          "Filas aumentam muito a resiliência, mas exigem consumidores **idempotentes** (processar a mesma mensagem 2x não pode cobrar o cliente duas vezes).",
        ],
        kpis: [
          { label: "ENTREGA", value: "At-least-once" },
          { label: "REQUISITO", value: "Idempotência", tone: "warn" },
        ],
        nodes: [
          { id: "api", label: "Produtor", kind: "server", x: 160, y: 180 },
          { id: "q", label: "Queue + DLQ", kind: "queue", x: 410, y: 180, status: "ok" },
          { id: "w", label: "Consumidores", kind: "worker", x: 660, y: 180, status: "ok" },
        ],
        edges: [
          { from: "api", to: "q", packet: "async" },
          { from: "q", to: "w", packet: "async" },
        ],
        summaryTable: {
          caption: "Quando usar chamada direta vs. fila",
          headers: ["Critério", "HTTP Síncrono", "Fila Assíncrona"],
          rows: [
            ["Resposta imediata necessária?", "Sim (login, saldo, busca)", "Não (e-mail, PDF, resize vídeo)"],
            ["Absorção de picos", "Baixa", "Excelente"],
            ["Falha do destino", "Propaga erro ao usuário", "Retenta + isola na DLQ"],
          ],
          ruleOfThumb:
            "Regra de bolso: se o usuário não precisa do resultado nos próximos 200 ms, coloque na fila com DLQ e idempotência.",
        },
      },
    ],
  },

  ex09: {
    exSlug: "ex09",
    title: "Rate Limiting (Token Bucket)",
    chapter: "05. Confiabilidade & Proteção",
    hook: "Um bot começa a disparar 20.000 requisições por segundo no seu endpoint de busca. Como barrar o abuso sem punir usuários reais?",
    estimatedMinutes: 7,
    difficulty: "Intermediário",
    learningGoals: [
      { text: "Proteger recursos escassos com Rate Limiter na borda", unlockAtStep: 1 },
      { text: "Entender o algoritmo Token Bucket (rajada + recarga)", unlockAtStep: 2 },
      { text: "Retornar HTTP 429 e headers Retry-After", unlockAtStep: 3 },
    ],
    steps: [
      {
        shortLabel: "Abuso",
        title: "Um único cliente barulhento derruba todos os outros",
        beat: "PROBLEMA",
        paragraphs: [
          "Sem limite por IP/API Key, um scraper consome todas as conexões da API e do banco — clientes pagantes legítimos começam a receber erro 503.",
        ],
        kpis: [
          { label: "TRÁFEGO BOT", value: "20k req/s", tone: "bad" },
          { label: "CLIENTES REAIS", value: "Fora do ar", tone: "bad" },
        ],
        nodes: [
          { id: "ok", label: "Usuários Reais", kind: "users", x: 115, y: 100 },
          { id: "bot", label: "Bot / Scraper", sublabel: "20k req/s!", kind: "users", x: 115, y: 265, status: "error", highlight: true },
          { id: "api", label: "API Cluster", sublabel: "Saturado", kind: "server", x: 560, y: 180, cpuPct: 100, status: "error" },
        ],
        edges: [
          { from: "ok", to: "api", packet: "error" },
          { from: "bot", to: "api", packet: "error" },
        ],
      },
      {
        shortLabel: "Token Bucket",
        title: "Um balde de fichas por cliente na borda da API",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Cada cliente recebe um balde com `capacidade` tokens (ex.: 3) que recarrega continuamente (`taxaPorSeg`). Cada requisição consome 1 token; quando o balde seca, o API Gateway responde `429 Too Many Requests` em < 1 ms.",
        ],
        keyIdea:
          "Token Bucket é o favorito da indústria porque tolera pequenas rajadas legítimas (ex.: carregar uma página) mantendo a média sob controle.",
        changes: [
          { type: "add", text: "Rate Limiter (Token Bucket) no Gateway" },
          { type: "change", text: "Bot bloqueado com HTTP 429 na borda" },
          { type: "change", text: "API volta a 32% de CPU para clientes reais" },
        ],
        kpis: [
          { label: "BOT BLOQUEADO", value: "HTTP 429", tone: "good" },
          { label: "CLIENTES REAIS", value: "200 OK", tone: "good" },
          { label: "CPU API", value: "32%", tone: "good" },
        ],
        nodes: [
          { id: "ok", label: "Usuários Reais", kind: "users", x: 95, y: 100 },
          { id: "bot", label: "Bot / Scraper", kind: "users", x: 95, y: 265, status: "error" },
          { id: "rl", label: "Rate Limiter", sublabel: "Token Bucket", kind: "limiter", x: 365, y: 180, status: "ok", highlight: true },
          { id: "api", label: "API Cluster", sublabel: "Protegido", kind: "server", x: 655, y: 180, cpuPct: 32, status: "ok" },
        ],
        edges: [
          { from: "ok", to: "rl", packet: "request" },
          { from: "bot", to: "rl", packet: "error", label: "429" },
          { from: "rl", to: "api", packet: "response" },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Comparando algoritmos de Rate Limiting",
        beat: "RESUMO",
        paragraphs: [
          "Em clusters com múltiplos gateways, o estado do balde fica centralizado no Redis (usando scripts Lua atômicos para evitar race conditions).",
        ],
        kpis: [
          { label: "STATUS HTTP", value: "429" },
          { label: "HEADER", value: "Retry-After" },
        ],
        nodes: [
          { id: "rl", label: "Gateway Limiter", kind: "limiter", x: 260, y: 180, status: "ok" },
          { id: "c", label: "Redis Counters", kind: "cache", x: 560, y: 180, status: "ok" },
        ],
        edges: [{ from: "rl", to: "c", packet: "sync" }],
        summaryTable: {
          caption: "Algoritmos clássicos de Rate Limiting",
          headers: ["Algoritmo", "Permite rajadas?", "Uso de memória"],
          rows: [
            ["Token Bucket", "Sim, até o limite do balde", "Baixo (2 números por cliente)"],
            ["Leaky Bucket", "Não (saída constante)", "Baixo (fila fixa)"],
            ["Sliding Window Log", "Exato na janela", "Alto (guarda timestamps)"],
          ],
          ruleOfThumb:
            "Regra de bolso: use Token Bucket na maioria das APIs públicas e sempre envie `X-RateLimit-Remaining` e `Retry-After`.",
        },
      },
    ],
  },

  ex10: {
    exSlug: "ex10",
    title: "Circuit Breaker, Timeouts & Resiliência",
    chapter: "05. Confiabilidade & Proteção",
    hook: "O gateway de pagamento começou a responder em 30 segundos. Em 2 minutos, seu site inteiro caiu. Como evitar falhas em cascata?",
    estimatedMinutes: 8,
    difficulty: "Intermediário",
    learningGoals: [
      { text: "Entender como uma dependência lenta derruba quem chama", unlockAtStep: 0 },
      { text: "Usar Timeouts curtos + Circuit Breaker (Fail-Fast)", unlockAtStep: 1 },
      { text: "Aplicar Retry com Exponential Backoff + Jitter", unlockAtStep: 2 },
    ],
    steps: [
      {
        shortLabel: "Cascata",
        title: "Falha em cascata: threads presas esperando resposta",
        beat: "PROBLEMA",
        paragraphs: [
          "Sem timeout curto, cada requisição na sua API fica presa por 30 segundos esperando o serviço de pagamento. Rapidamente todas as threads acabam e até a página inicial sai do ar.",
        ],
        kpis: [
          { label: "THREADS LIVRES", value: "0%", tone: "bad" },
          { label: "BLAST RADIUS", value: "Sistema inteiro", tone: "bad" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 105, y: 180 },
          { id: "api", label: "Sua API", sublabel: "Threads esgotadas", kind: "server", x: 375, y: 180, cpuPct: 100, status: "error", highlight: true },
          { id: "pay", label: "Pagamentos", sublabel: "Lento (30s)", kind: "server", x: 660, y: 180, status: "error" },
        ],
        edges: [
          { from: "u", to: "api", packet: "error" },
          { from: "api", to: "pay", packet: "error" },
        ],
      },
      {
        shortLabel: "Circuit Breaker",
        title: "Disjuntor aberto: falhar rápido salva o restante do sistema",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Após 3 falhas consecutivas (ou timeouts de 2s), o Circuit Breaker muda para `OPEN` e devolve um fallback imediato em 1 ms sem tocar no serviço degradado.",
          "Depois de um cooldown, entra em `HALF_OPEN` e deixa passar 1 requisição sonda para testar se o serviço voltou.",
        ],
        keyIdea:
          "É muito melhor degradar 1 funcionalidade rapidamente (fail-fast) do que derrubar a aplicação inteira esperando um timeout infinito.",
        changes: [
          { type: "add", text: "Timeout de 2s + Circuit Breaker (CLOSED → OPEN)" },
          { type: "change", text: "Threads da API voltam a ficar livres (25% uso)" },
        ],
        kpis: [
          { label: "CIRCUITO", value: "OPEN (Fail-Fast)", tone: "warn" },
          { label: "RESTO DO SITE", value: "100% Online", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 90, y: 180 },
          { id: "api", label: "Sua API", sublabel: "Saudável", kind: "server", x: 280, y: 180, cpuPct: 25, status: "ok" },
          { id: "cb", label: "Circuit Breaker", sublabel: "OPEN · 1 ms", kind: "breaker", x: 485, y: 180, status: "warn", highlight: true },
          { id: "pay", label: "Pagamentos", sublabel: "Isolado", kind: "server", x: 690, y: 180, status: "muted" },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "cb", packet: "response" },
          { from: "cb", to: "pay", packet: "error", dashed: true },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Estados do Circuit Breaker & Backoff",
        beat: "RESUMO",
        paragraphs: [
          "Quando fizer retries em falhas transitórias, nunca retente imediatamente em loop: use **Exponential Backoff + Jitter** (ex.: 100ms, 200ms, 400ms + aleatório).",
        ],
        kpis: [
          { label: "ESTADOS", value: "CLOSED / OPEN / HALF" },
          { label: "RETRY", value: "Backoff + Jitter", tone: "good" },
        ],
        nodes: [
          { id: "api", label: "Sua API", kind: "server", x: 220, y: 180, status: "ok" },
          { id: "cb", label: "Circuit Breaker", kind: "breaker", x: 520, y: 180, status: "ok" },
        ],
        edges: [{ from: "api", to: "cb", packet: "request" }],
        summaryTable: {
          caption: "Máquina de estados do Circuit Breaker",
          headers: ["Estado", "Comportamento", "Transição"],
          rows: [
            ["CLOSED", "Fluxo normal; conta falhas", "Abre (OPEN) ao atingir limite de falhas"],
            ["OPEN", "Bloqueia chamadas e retorna fallback", "Vai para HALF_OPEN após cooldown"],
            ["HALF_OPEN", "Testa poucas requisições sonda", "Sucesso → CLOSED; Falha → OPEN"],
          ],
          ruleOfThumb:
            "Regra de bolso: toda chamada de rede externa precisa de timeout explícito; serviços críticos precisam de Circuit Breaker.",
        },
      },
    ],
  },

  ex11: {
    exSlug: "ex11",
    title: "Design de Encurtador de URL (Bit.ly)",
    chapter: "06. Sistemas Completos",
    hook: "Como redirecionar 100.000 cliques por segundo em menos de 10 ms e ainda contar estatísticas sem travar o redirecionamento?",
    estimatedMinutes: 10,
    difficulty: "Avançado",
    learningGoals: [
      { text: "Reconhecer a assimetria 100:1 entre leitura e escrita", unlockAtStep: 0 },
      { text: "Gerar códigos curtos sem colisão com Base62", unlockAtStep: 1 },
      { text: "Acelerar redirecionamentos com Cache quente", unlockAtStep: 2 },
      { text: "Tirar a contagem de cliques do caminho crítico com Stream", unlockAtStep: 3 },
    ],
    steps: [
      {
        shortLabel: "Escala 100:1",
        title: "Um sistema extremamente dominado por leituras",
        beat: "CONTEXTO",
        paragraphs: [
          "Para cada 1 URL encurtada (`POST /shorten`), ocorrem ~100 redirecionamentos (`GET /:code` → `302 Found`). O redirecionamento precisa ser instantâneo.",
        ],
        kpis: [
          { label: "LEITURA : ESCRITA", value: "100 : 1" },
          { label: "TAMANHO CÓDIGO", value: "7 chars Base62" },
          { label: "COMBINAÇÕES", value: "3,5 trilhões", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 120, y: 180 },
          { id: "api", label: "Shortener API", kind: "server", x: 395, y: 180, status: "ok" },
          { id: "db", label: "KV Store", sublabel: "code → long_url", kind: "db", x: 665, y: 180, status: "ok" },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "db", packet: "sync" },
        ],
      },
      {
        shortLabel: "Base62 + Cache",
        title: "IDs em bloco + Base62 + Redis para 95% de HIT",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Cada API recebe blocos exclusivos de IDs (ex.: 1.000.000..1.009.999) e converte o número para Base62 (`4c92`) localmente — zero colisões e zero round-trip de verificação.",
          "Na leitura, o Redis guarda os links mais acessados em memória, devolvendo o `302` em ~5 ms.",
        ],
        changes: [
          { type: "add", text: "Codificador Base62 (62⁷ = 3,52 trilhões)" },
          { type: "add", text: "Redis Cache na frente do banco" },
          { type: "change", text: "Redirecionamento cai para ~5 ms" },
        ],
        kpis: [
          { label: "TEMPO REDIRECT", value: "5 ms", tone: "good" },
          { label: "CACHE HIT", value: "95%", tone: "good" },
          { label: "COLISÕES", value: "0", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 95, y: 180 },
          { id: "api", label: "Shortener API", sublabel: "Base62", kind: "server", x: 315, y: 180, status: "ok", highlight: true },
          { id: "c", label: "Redis Cache", sublabel: "95% HIT", kind: "cache", x: 585, y: 95, status: "ok", highlight: true },
          { id: "db", label: "Sharded KV", sublabel: "5% MISS", kind: "db", x: 585, y: 265, status: "ok" },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "c", packet: "response" },
          { from: "api", to: "db", packet: "miss", dashed: true },
        ],
      },
      {
        shortLabel: "Cliques Async",
        title: "Nunca faça UPDATE de cliques no caminho crítico",
        beat: "TÉCNICA",
        paragraphs: [
          "Se cada clique executasse `UPDATE links SET clicks = clicks + 1`, um link viral geraria lock de linha no banco e derrubaria o redirecionamento.",
          "Em vez disso, a API publica o evento de clique em um **Stream (Kafka)** de forma assíncrona, e workers agregam as contagens em lote no banco analítico.",
        ],
        keyIdea:
          "O redirecionamento é o produto; a contagem de cliques é um subproduto. Nunca deixe o subproduto bloquear o produto.",
        changes: [
          { type: "add", text: "Click Stream assíncrono + Analytics Worker" },
          { type: "change", text: "Zero lock de escrita no redirecionamento" },
        ],
        kpis: [
          { label: "TEMPO REDIRECT", value: "5 ms", tone: "good" },
          { label: "LOCKS DB", value: "0", tone: "good" },
          { label: "ANALYTICS", value: "Near real-time", tone: "good" },
        ],
        nodes: [
          { id: "u", label: "Usuários", kind: "users", x: 80, y: 180 },
          { id: "api", label: "API", sublabel: "302 Found", kind: "server", x: 255, y: 180, status: "ok" },
          { id: "c", label: "Redis", kind: "cache", x: 475, y: 75, status: "ok" },
          { id: "db", label: "Sharded KV", kind: "db", x: 475, y: 180, status: "ok" },
          { id: "q", label: "Click Stream", kind: "queue", x: 475, y: 290, status: "ok", highlight: true },
          { id: "an", label: "Analytics DB", sublabel: "Agregação lote", kind: "analytics", x: 700, y: 290, status: "ok", highlight: true },
        ],
        edges: [
          { from: "u", to: "api", packet: "request" },
          { from: "api", to: "c", packet: "response" },
          { from: "api", to: "db", packet: "miss", dashed: true },
          { from: "api", to: "q", packet: "async" },
          { from: "q", to: "an", packet: "async" },
        ],
      },
      {
        shortLabel: "Resumo",
        title: "Decisões-chave do Encurtador de URL",
        beat: "RESUMO",
        paragraphs: [
          "Com Base62 + Cache + Stream de cliques, uma arquitetura enxuta suporta bilhões de redirecionamentos por mês.",
        ],
        kpis: [
          { label: "REDIRECT", value: "302 (c/ analytics)" },
          { label: "CAPACIDADE", value: "3,5T URLs", tone: "good" },
        ],
        nodes: [
          { id: "api", label: "API + Base62", kind: "server", x: 200, y: 180, status: "ok" },
          { id: "c", label: "Redis + KV", kind: "cache", x: 460, y: 115, status: "ok" },
          { id: "an", label: "Stream → Analytics", kind: "analytics", x: 460, y: 255, status: "ok" },
        ],
        edges: [
          { from: "api", to: "c", packet: "response" },
          { from: "api", to: "an", packet: "async" },
        ],
        summaryTable: {
          caption: "Trade-offs do Encurtador de URL",
          headers: ["Decisão", "Opção A", "Opção B"],
          rows: [
            ["Status HTTP", "301 (browser cacheia, menos carga)", "302 (passa na API, permite contar cliques)"],
            ["Geração de código", "Hash + checar colisão", "ID em bloco + Base62 (zero colisão)"],
            ["Contagem de cliques", "UPDATE síncrono (gera lock)", "Stream assíncrono + agregação em lote"],
          ],
          ruleOfThumb:
            "Regra de bolso: desacoplar analytics com fila/stream é um dos padrões mais reutilizáveis de todo o System Design.",
        },
      },
    ],
  },

  ex12: {
    exSlug: "ex12",
    title: "Design de Feed de Notícias (Fan-out Híbrido)",
    chapter: "06. Sistemas Completos",
    hook: "Como montar o feed instantâneo de milhões de pessoas quando celebridades têm 50 milhões de seguidores?",
    estimatedMinutes: 10,
    difficulty: "Avançado",
    learningGoals: [
      { text: "Entender Fan-out on Write (leitura O(1))", unlockAtStep: 0 },
      { text: "Ver o problema da celebridade (hotkey / tempestade de escritas)", unlockAtStep: 1 },
      { text: "Combinar Fan-out on Write + Fan-out on Read (Híbrido)", unlockAtStep: 2 },
    ],
    steps: [
      {
        shortLabel: "Fan-out Write",
        title: "Pré-computando o feed no momento da postagem",
        beat: "SOLUÇÃO",
        paragraphs: [
          "Quando `@ana` (450 seguidores) publica um post, workers copiam o `post_id` para o cache de feed de cada seguidor. Quando o seguidor abre o app, o feed já está pronto em ~10 ms!",
        ],
        kpis: [
          { label: "LEITURA FEED", value: "10 ms (O(1))", tone: "good" },
          { label: "ESCRITAS (@ana)", value: "450", tone: "good" },
        ],
        nodes: [
          { id: "a", label: "@ana (450 seg)", kind: "users", x: 110, y: 180 },
          { id: "w", label: "Fan-out Workers", kind: "worker", x: 375, y: 180, status: "ok", highlight: true },
          { id: "c", label: "Redis Feeds", sublabel: "450 listas", kind: "cache", x: 655, y: 180, status: "ok" },
        ],
        edges: [
          { from: "a", to: "w", packet: "async" },
          { from: "w", to: "c", packet: "async" },
        ],
      },
      {
        shortLabel: "Celebridade",
        title: "O problema da celebridade: 5 milhões de escritas em 1 post",
        beat: "PROBLEMA",
        paragraphs: [
          "Quando `@estrela_pop` (5M seguidores) posta uma foto, o Fan-out on Write tenta gravar em 5 milhões de caches de uma vez — entupindo a fila e atrasando posts de todo o mundo.",
        ],
        changes: [
          { type: "change", text: "1 post gera 5.000.000 escritas no Redis" },
          { type: "change", text: "Fila de fan-out atrasa vários minutos" },
        ],
        kpis: [
          { label: "ESCRITAS (CELEB)", value: "5.000.000", tone: "bad" },
          { label: "ATRASO FILA", value: "8 min", tone: "bad" },
        ],
        nodes: [
          { id: "a", label: "@estrela_pop", sublabel: "5M seguidores", kind: "users", x: 110, y: 180, status: "error", highlight: true },
          { id: "w", label: "Fan-out Workers", sublabel: "Sobrecarregados", kind: "worker", x: 375, y: 180, cpuPct: 100, status: "error" },
          { id: "c", label: "Redis Feeds", sublabel: "5M escritas!", kind: "cache", x: 655, y: 180, status: "error" },
        ],
        edges: [
          { from: "a", to: "w", packet: "error" },
          { from: "w", to: "c", packet: "error" },
        ],
      },
      {
        shortLabel: "Híbrido",
        title: "Fan-out Híbrido: o melhor dos dois mundos",
        beat: "RESUMO",
        paragraphs: [
          "Contas abaixo do limiar (ex.: < 100k seguidores) usam **Fan-out on Write**. Celebridades gravam apenas 1 vez na própria timeline, e o Feed Service mescla esses poucos posts na hora da leitura (**Fan-out on Read**).",
        ],
        keyIdea:
          "Sistemas reais raramente escolhem um extremo puro: soluções híbridas resolvem o caso comum (99%) e o caso extremo (1%) sem comprometer o SLA.",
        changes: [
          { type: "add", text: "Limiar de celebridade (≥ 100k seguidores)" },
          { type: "change", text: "Escritas de celebridade caem de 5M → 1" },
        ],
        kpis: [
          { label: "LEITURA FEED", value: "22 ms", tone: "good" },
          { label: "ESCRITAS CELEB", value: "1", tone: "good" },
          { label: "MODELO", value: "Híbrido", tone: "good" },
        ],
        nodes: [
          { id: "n", label: "Contas Comuns", sublabel: "< 100k seg", kind: "users", x: 100, y: 95 },
          { id: "ce", label: "Celebridades", sublabel: "≥ 100k seg", kind: "users", x: 100, y: 265, highlight: true },
          { id: "c", label: "Redis Feeds", sublabel: "Pré-montado", kind: "cache", x: 400, y: 95, status: "ok" },
          { id: "db", label: "Timeline Celeb", sublabel: "1 escrita", kind: "db", x: 400, y: 265, status: "ok", highlight: true },
          { id: "m", label: "Feed Merger", sublabel: "Mescla na leitura", kind: "server", x: 680, y: 180, status: "ok", highlight: true },
        ],
        edges: [
          { from: "n", to: "c", packet: "async" },
          { from: "ce", to: "db", packet: "sync" },
          { from: "c", to: "m", packet: "response" },
          { from: "db", to: "m", packet: "request", dashed: true },
        ],
        summaryTable: {
          caption: "Comparação de estratégias de Fan-out",
          headers: ["Estratégia", "Escrita", "Leitura", "Ideal para"],
          rows: [
            ["Fan-out on Write", "O(seguidores)", "O(1) instantânea", "Usuários comuns"],
            ["Fan-out on Read", "O(1)", "O(quem segue)", "Celebridades"],
            ["Híbrido", "Controlada", "Rápida (~20 ms)", "Redes sociais em produção"],
          ],
          ruleOfThumb:
            "Regra de bolso: pré-compute na escrita para 99% das contas; faça pull sob demanda apenas para o 1% de celebridades.",
        },
      },
    ],
  },
};

export function getSystemDesignLesson(exSlug: string): SystemDesignLesson | null {
  return SYSTEM_DESIGN_LESSONS[exSlug] ?? null;
}
