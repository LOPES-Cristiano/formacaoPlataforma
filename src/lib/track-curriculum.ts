import type { TrackSlug } from "./track-meta";

export interface TrackTopic {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  from: number;
  to: number;
}

export interface ExercisePracticalContext {
  /** Explica para que serve e qual problema esse conhecimento resolve na prática */
  purpose: string;
  /** Exemplo concreto de onde isso aparece em sistemas reais */
  realWorld: string;
}

export const TRACK_TOPICS: Record<TrackSlug, TrackTopic[]> = {
  java: [
    {
      id: "primeiros-passos",
      order: 1,
      title: "Primeiros Passos",
      subtitle: "Variáveis, tipos primitivos, operadores, strings e fórmulas do dia a dia",
      from: 1,
      to: 8,
    },
    {
      id: "decisoes-condicionais",
      order: 2,
      title: "Fundamentos: Decisões e Condicionais",
      subtitle: "Controle de fluxo com if/else e switch para regras de negócio",
      from: 9,
      to: 16,
    },
    {
      id: "lacos-repeticao",
      order: 3,
      title: "Fundamentos: Laços de Repetição",
      subtitle: "Automatizando contagens, acumuladores e cálculos com for e while",
      from: 17,
      to: 24,
    },
    {
      id: "estruturas-dados",
      order: 4,
      title: "Estruturas de Dados (Arrays e Listas)",
      subtitle: "Armazenamento, busca, soma e remoção em arrays fixos e ArrayList",
      from: 25,
      to: 30,
    },
    {
      id: "metodos-modularizacao",
      order: 5,
      title: "Métodos e Modularização",
      subtitle: "Dividindo lógica em métodos reutilizáveis com parâmetros e retorno",
      from: 31,
      to: 36,
    },
    {
      id: "orientacao-objetos",
      order: 6,
      title: "Orientação a Objetos (POO)",
      subtitle: "Estado, validações, composição e coleções de objetos Pessoa e Carro",
      from: 37,
      to: 44,
    },
    {
      id: "desafios-integradores",
      order: 7,
      title: "Desafios Integradores",
      subtitle: "Problemas completos unindo coleções, validações e mini-sistemas",
      from: 45,
      to: 50,
    },
    {
      id: "java-moderno-streams",
      order: 8,
      title: "Java 25 Moderno & Streams",
      subtitle: "Records, Pattern Matching, Optional, Streams, coletores e APIs modernas",
      from: 51,
      to: 60,
    },
  ],
  js: [
    {
      id: "primeiros-passos",
      order: 1,
      title: "Primeiros Passos",
      subtitle: "Variáveis (let/const), objetos iniciais, matemática, tipos e strings",
      from: 1,
      to: 8,
    },
    {
      id: "decisoes-condicionais",
      order: 2,
      title: "Fundamentos: Decisões e Condicionais",
      subtitle: "Regras de negócio e desvios de fluxo com if/else e switch",
      from: 9,
      to: 16,
    },
    {
      id: "lacos-repeticao",
      order: 3,
      title: "Fundamentos: Laços de Repetição",
      subtitle: "Iteração, contadores e acumuladores com for e while",
      from: 17,
      to: 24,
    },
    {
      id: "estruturas-dados",
      order: 4,
      title: "Estruturas de Dados (Arrays)",
      subtitle: "Manipulação, agregação, busca e remoção de itens em listas",
      from: 25,
      to: 30,
    },
    {
      id: "funcoes-modularizacao",
      order: 5,
      title: "Funções e Modularização",
      subtitle: "Encapsulando lógica em funções reutilizáveis com entrada e saída",
      from: 31,
      to: 36,
    },
    {
      id: "objetos-colecoes",
      order: 6,
      title: "Objetos e Coleções",
      subtitle: "Modelagem de entidades, listas de objetos, filtros e relacionamentos",
      from: 37,
      to: 44,
    },
    {
      id: "desafios-integradores",
      order: 7,
      title: "Desafios Integradores",
      subtitle: "Projetos curtos combinando lógica, arrays, objetos e validações",
      from: 45,
      to: 50,
    },
    {
      id: "js-moderno-async-arquitetura",
      order: 8,
      title: "JavaScript Moderno, Async & Arquitetura",
      subtitle: "Closures, Promises, async/await, Map/Set, imutabilidade e padrões modulares",
      from: 51,
      to: 60,
    },
  ],
  "css-avancado": [
    {
      id: "shorthands-compostas",
      order: 1,
      title: "Shorthands & Propriedades Compostas",
      subtitle: "margin/padding (1 a 4 valores + lógicas), border-radius elíptico, box-shadow em camadas e múltiplos backgrounds",
      from: 1,
      to: 4,
    },
    {
      id: "nesting-seletores-cascata",
      order: 2,
      title: "CSS Nesting Nativo, Seletores Modernos & Cascata",
      subtitle: "Aninhamento nativo (&), :has(), :is(), pseudo-elementos criativos, @layer e color-mix()",
      from: 5,
      to: 8,
    },
    {
      id: "transformacoes-3d-recortes",
      order: 3,
      title: "Transformações 2D, 3D & Recortes",
      subtitle: "transform-origin, Card 3D Flip (preserve-3d), profundidade translateZ, clip-path e mask-image",
      from: 9,
      to: 12,
    },
    {
      id: "transicoes-microinteracoes",
      order: 4,
      title: "Transições, Curvas de Tempo & Microinterações",
      subtitle: "cubic-bezier, steps(), performance na GPU, Switch/Floating Label e acordeão 0fr → 1fr",
      from: 13,
      to: 16,
    },
    {
      id: "animacoes-keyframes-scroll",
      order: 5,
      title: "Animações Avançadas com @keyframes & Scroll",
      subtitle: "Shorthand animation completa, stagger com --i, Scroll-Driven Animations e prefers-reduced-motion",
      from: 17,
      to: 20,
    },
    {
      id: "responsividade-moderna-projetos",
      order: 6,
      title: "Responsividade Moderna & Projetos de UI",
      subtitle: "Container Queries (@container), clamp(), borda iluminada com @property e vitrine final",
      from: 21,
      to: 24,
    },
  ],
  "html-css": [
    {
      id: "primeiros-passos",
      order: 1,
      title: "Primeiros Passos: HTML5 Semântico",
      subtitle: "Estrutura de documento, listas, links, imagens e significado semântico",
      from: 1,
      to: 3,
    },
    {
      id: "fundamentos-css",
      order: 2,
      title: "Fundamentos de CSS e Box Model",
      subtitle: "Cores, tipografia, espaçamentos (margin/padding/border) e estados hover",
      from: 4,
      to: 6,
    },
    {
      id: "estruturas-interface",
      order: 3,
      title: "Estruturas de Interface",
      subtitle: "Formulários de entrada de dados e tabelas organizadas",
      from: 7,
      to: 8,
    },
    {
      id: "layouts-responsividade",
      order: 4,
      title: "Layouts Modernos e Responsividade",
      subtitle: "Flexbox, CSS Grid, Media Queries, Variáveis CSS e posicionamento",
      from: 9,
      to: 14,
    },
    {
      id: "desafio-final",
      order: 5,
      title: "Desafio Final",
      subtitle: "Unindo estrutura, estilo e layout em um componente completo",
      from: 15,
      to: 15,
    },
    {
      id: "css-moderno-variaveis-animacoes",
      order: 6,
      title: "CSS Moderno, Variáveis e Animações",
      subtitle: "Design tokens, transições, keyframes, transformações e seletores avançados",
      from: 16,
      to: 23,
    },
    {
      id: "layouts-avancados-acessibilidade",
      order: 7,
      title: "Layouts Avançados e Acessibilidade",
      subtitle: "Grid Areas, clamp(), Container Queries, Dark Mode e foco acessível",
      from: 24,
      to: 30,
    },
  ],
  web: [
    {
      id: "primeiros-passos-dom",
      order: 1,
      title: "Primeiros Passos no DOM e Eventos",
      subtitle: "Selecionar elementos, reagir a cliques, classes CSS e Dark Mode",
      from: 1,
      to: 4,
    },
    {
      id: "formularios-entradas",
      order: 2,
      title: "Formulários e Entradas do Usuário",
      subtitle: "Leitura em tempo real, campo de senha e validação no front-end",
      from: 5,
      to: 7,
    },
    {
      id: "dom-dinamico-listas",
      order: 3,
      title: "DOM Dinâmico e Listas",
      subtitle: "Criação dinâmica de elementos, To-Do List e filtros de busca",
      from: 8,
      to: 10,
    },
    {
      id: "componentes-ui",
      order: 4,
      title: "Estruturas de UI Interativas",
      subtitle: "Modal acessível, sistema de abas (Tabs) e Accordion (FAQ)",
      from: 11,
      to: 13,
    },
    {
      id: "estado-persistencia",
      order: 5,
      title: "Estado, Persistência e Tempo",
      subtitle: "Armazenamento local com localStorage e temporizadores",
      from: 14,
      to: 16,
    },
    {
      id: "apis-assincrono",
      order: 6,
      title: "APIs e Dados Assíncronos",
      subtitle: "Fetch API, consumo de serviços externos, loading e tratamento de erros",
      from: 17,
      to: 19,
    },
    {
      id: "mini-apps-projeto",
      order: 7,
      title: "Mini-Apps e Projeto Final",
      subtitle: "Aplicações completas: calculadoras, carrossel, toasts, carrinho e CRUD",
      from: 20,
      to: 25,
    },
    {
      id: "mini-apps-avancados-estado",
      order: 8,
      title: "Mini-Apps Avançados & Estado",
      subtitle: "Drag & Drop, debounce, histórico undo/redo, roteamento SPA e estado reativo",
      from: 26,
      to: 35,
    },
  ],
  mysql: [
    {
      id: "primeiros-passos",
      order: 1,
      title: "Primeiros Passos: SELECT e Filtros",
      subtitle: "Consultas básicas, WHERE, operadores lógicos, LIKE, IN, BETWEEN e ORDER BY",
      from: 1,
      to: 7,
    },
    {
      id: "agregacoes-agrupamento",
      order: 2,
      title: "Agregações, GROUP BY e HAVING",
      subtitle: "COUNT, SUM, AVG, MIN, MAX, agrupamentos e filtros pós-agregação",
      from: 8,
      to: 14,
    },
    {
      id: "joins-relacionamentos",
      order: 3,
      title: "JOINs e Consultas Relacionais",
      subtitle: "INNER JOIN, LEFT JOIN, RIGHT JOIN, Self Join e múltiplos relacionamentos",
      from: 15,
      to: 22,
    },
    {
      id: "ddl-dml-modelagem",
      order: 4,
      title: "Modelagem DDL, DML e Constraints",
      subtitle: "CREATE TABLE, PRIMARY/FOREIGN KEY, CHECK, INSERT, UPDATE e DELETE seguros",
      from: 23,
      to: 30,
    },
    {
      id: "subqueries-ctes-funcoes",
      order: 5,
      title: "Subqueries, CTEs e Funções MySQL",
      subtitle: "Subconsultas correlacionadas, WITH (CTEs), datas, strings e CASE WHEN",
      from: 31,
      to: 37,
    },
    {
      id: "views-procedures-triggers",
      order: 6,
      title: "Views, Triggers e Stored Procedures",
      subtitle: "Abstração de consultas, automação de eventos e rotinas armazenadas",
      from: 38,
      to: 44,
    },
    {
      id: "transacoes-indices-tuning",
      order: 7,
      title: "Transações ACID, Índices e Tuning",
      subtitle: "START TRANSACTION, COMMIT/ROLLBACK, índices compostos e análise com EXPLAIN",
      from: 45,
      to: 50,
    },
  ],
  postgresql: [
    {
      id: "primeiros-passos",
      order: 1,
      title: "Primeiros Passos: SELECT, Tipos e Filtros",
      subtitle: "Consultas essenciais, ILIKE, NULLS LAST, casting :: e paginação",
      from: 1,
      to: 7,
    },
    {
      id: "agregacoes-joins",
      order: 2,
      title: "Agregações, JOINs e Conjuntos",
      subtitle: "GROUP BY, FILTER (WHERE ...), JOINs avançados, UNION, INTERSECT e EXCEPT",
      from: 8,
      to: 15,
    },
    {
      id: "ctes-window-functions",
      order: 3,
      title: "CTEs e Window Functions Analíticas",
      subtitle: "WITH, CTEs recursivas, ROW_NUMBER, RANK, LAG, LEAD e somas móveis",
      from: 16,
      to: 23,
    },
    {
      id: "jsonb-arrays-tipos",
      order: 4,
      title: "JSONB, Arrays e Tipos Avançados",
      subtitle: "Operadores ->, ->>, @>, jsonb_agg, arrays nativos, UUID e TIMESTAMPTZ",
      from: 24,
      to: 30,
    },
    {
      id: "modelagem-constraints-upsert",
      order: 5,
      title: "Modelagem, Constraints e Upsert",
      subtitle: "GENERATED ALWAYS AS IDENTITY, RETURNING, ON CONFLICT DO UPDATE e integridade",
      from: 31,
      to: 37,
    },
    {
      id: "fts-views-funcoes",
      order: 6,
      title: "Full-Text Search, Views e PL/pgSQL",
      subtitle: "tsvector/tsquery, Materialized Views, funções SQL e blocos PL/pgSQL",
      from: 38,
      to: 44,
    },
    {
      id: "mvcc-indices-performance",
      order: 7,
      title: "Transações MVCC, Índices e Performance",
      subtitle: "Isolamento, locks FOR UPDATE, índices B-Tree/GIN parciais e EXPLAIN ANALYZE",
      from: 45,
      to: 50,
    },
  ],
  oracle: [
    {
      id: "primeiros-passos",
      order: 1,
      title: "Primeiros Passos: DUAL, SELECT e Filtros",
      subtitle: "Tabela DUAL, operadores Oracle, filtros WHERE, aliases e ordenação",
      from: 1,
      to: 7,
    },
    {
      id: "funcoes-nvl-decode",
      order: 2,
      title: "Funções Oracle e Agregações",
      subtitle: "NVL, NVL2, COALESCE, DECODE, TO_CHAR/TO_DATE, SYSDATE e GROUP BY",
      from: 8,
      to: 14,
    },
    {
      id: "joins-subqueries-rownum",
      order: 3,
      title: "JOINs, Subqueries e Paginação",
      subtitle: "JOINs ANSI, subconsultas, ROWNUM, FETCH FIRST N ROWS ONLY e consultas hierárquicas",
      from: 15,
      to: 22,
    },
    {
      id: "funcoes-analiticas",
      order: 4,
      title: "Funções Analíticas Oracle",
      subtitle: "PARTITION BY, ORDER BY, DENSE_RANK, LAG/LEAD, LISTAGG e acumulados",
      from: 23,
      to: 30,
    },
    {
      id: "ddl-sequences-merge",
      order: 5,
      title: "Modelagem DDL, Sequences e MERGE",
      subtitle: "VARCHAR2, NUMBER, SEQUENCE (NEXTVAL), Views e carga incremental com MERGE",
      from: 31,
      to: 37,
    },
    {
      id: "plsql-blocos-cursores",
      order: 6,
      title: "PL/SQL: Blocos, Controle e Cursores",
      subtitle: "DECLARE/BEGIN/END, %TYPE, %ROWTYPE, FOR/LOOP e cursores explícitos",
      from: 38,
      to: 44,
    },
    {
      id: "packages-triggers-excecoes",
      order: 7,
      title: "Packages, Triggers e Exceções PL/SQL",
      subtitle: "Procedures, Functions, Packages, Triggers de auditoria e EXCEPTION handling",
      from: 45,
      to: 50,
    },
  ],
  "linux-terminal": [
    {
      id: "primeiros-passos-cli",
      order: 1,
      title: "Primeiros Passos no Terminal",
      subtitle: "Navegação, arquivos, diretórios e comandos essenciais do Bash",
      from: 1,
      to: 5,
    },
    {
      id: "filtros-pipes",
      order: 2,
      title: "Fundamentos: Pipes e Filtros",
      subtitle: "Redirecionamento, grep, sed, awk e processamento de texto",
      from: 6,
      to: 12,
    },
    {
      id: "permissoes-scripting",
      order: 3,
      title: "Permissões e Shell Scripting",
      subtitle: "chmod, variáveis, condicionais, laços e automação de rotinas",
      from: 13,
      to: 20,
    },
    {
      id: "automacao-forense-backup",
      order: 4,
      title: "Automação, Forense & Backup",
      subtitle: "Processos, cron, tar/gzip, checksums SHA-256, análise forense de logs e scripts robustos",
      from: 21,
      to: 30,
    },
  ],
  devops: [
    {
      id: "ambiente-logs",
      order: 1,
      title: "Primeiros Passos: Ambiente e Logs",
      subtitle: "Variáveis de ambiente, configuração e análise de logs",
      from: 1,
      to: 5,
    },
    {
      id: "containers-orquestracao",
      order: 2,
      title: "Containers e Infraestrutura",
      subtitle: "Dockerfile, Compose, redes e healthchecks",
      from: 6,
      to: 10,
    },
    {
      id: "cicd-deploy",
      order: 3,
      title: "CI/CD e Deploy",
      subtitle: "Pipelines automatizados, testes e entrega contínua",
      from: 11,
      to: 15,
    },
    {
      id: "kubernetes-observabilidade-sre",
      order: 4,
      title: "Kubernetes, Observabilidade & SRE",
      subtitle: "Manifests K8s, probes, IaC, SLOs/SLIs, alertas, rollback e engenharia de confiabilidade",
      from: 16,
      to: 30,
    },
  ],
  seguranca: [
    {
      id: "fundamentos-appsec",
      order: 1,
      title: "Primeiros Passos: Dados e LGPD",
      subtitle: "Prevenção de vazamentos, higienização e privacidade de dados",
      from: 1,
      to: 6,
    },
    {
      id: "defesa-owasp",
      order: 2,
      title: "Defesa contra Payloads (OWASP)",
      subtitle: "Mitigação de XSS, injeção e validação segura de entradas",
      from: 7,
      to: 13,
    },
    {
      id: "cripto-hardening",
      order: 3,
      title: "Criptografia, JWT e Hardening",
      subtitle: "Hashing, tokens, análise forense e proteção de aplicações",
      from: 14,
      to: 20,
    },
    {
      id: "defesa-avancada-rbac-hardening",
      order: 4,
      title: "Defesa Avançada, RBAC & Hardening",
      subtitle: "Autorização RBAC/ABAC, CSP estrita, proteção contra SSRF/CSRF e resposta a incidentes",
      from: 21,
      to: 30,
    },
  ],
  introducao: [
    {
      id: "conhecendo-programacao",
      order: 1,
      title: "Módulo 1 — Conhecendo a programação",
      subtitle: "O que é programação, softwares, Frontend/Backend/Banco (restaurante), linguagens, bibliotecas e frameworks",
      from: 1,
      to: 3,
    },
    {
      id: "como-computador-funciona",
      order: 2,
      title: "Módulo 2 — Como um computador funciona",
      subtitle: "Hardware, CPU, bits/bytes, simulador de Memória RAM vs. SSD, sistema operacional e execução",
      from: 4,
      to: 6,
    },
    {
      id: "como-internet-funciona",
      order: 3,
      title: "Módulo 3 — Como funciona a internet",
      subtitle: "Redes, cliente/servidor, IP, DNS, portas, simulador HTTP (200/404/403/500), HTTPS e nuvem",
      from: 7,
      to: 9,
    },
    {
      id: "logica-antes-do-codigo",
      order: 4,
      title: "Módulo 4 — Lógica antes do código",
      subtitle: "Algoritmos, Entrada/Processamento/Saída, decisões, repetições e desafio do desconto de 10%",
      from: 10,
      to: 12,
    },
  ],
  "git-github": [
    { id: "git-base", order: 1, title: "Módulo 1 — Fundamentos do Git", subtitle: "init, status, add, commit e log", from: 1, to: 2 },
    { id: "git-colab", order: 2, title: "Módulo 2 — GitHub, Branches & Conflitos", subtitle: "pull, push, branches isoladas, merge e resolução de conflitos", from: 3, to: 5 },
    { id: "git-pro", order: 3, title: "Módulo 3 — Fluxo Profissional", subtitle: "Pull Request, Code Review, stash, revert, tags e projeto integrador", from: 6, to: 8 },
  ],
  "http-apis": [
    { id: "http-base", order: 1, title: "Módulo 1 — Fundamentos HTTP", subtitle: "GET, Path Params, 404, Query Params, filtros e paginação", from: 1, to: 3 },
    { id: "http-rest", order: 2, title: "Módulo 2 — REST na Prática", subtitle: "POST (201/422), JSON, PUT e DELETE (204)", from: 4, to: 5 },
    { id: "http-sec", order: 3, title: "Módulo 3 — Segurança & Produção", subtitle: "JWT Bearer (401), Autorização (403), CORS e OpenAPI", from: 6, to: 8 },
  ],
  "spring-boot": [
    { id: "sb-core", order: 1, title: "Módulo 1 — Arquitetura & REST", subtitle: "IoC/DI, DTOs/Records, Controllers, Validation e @ControllerAdvice", from: 1, to: 5 },
    { id: "sb-prod", order: 2, title: "Módulo 2 — Negócio, Segurança & Testes", subtitle: "BigDecimal, transações/estoque, Spring Security/RBAC, paginação e testes", from: 6, to: 10 },
  ],
  "react-nextjs": [
    { id: "rn-react", order: 1, title: "Módulo 1 — TypeScript & React", subtitle: "Props tipadas, composição, State, Hooks, formulários e listas", from: 1, to: 6 },
    { id: "rn-next", order: 2, title: "Módulo 2 — Next.js App Router & Dashboard", subtitle: "Context, App Router, Server vs Client Components e projeto final", from: 7, to: 10 },
  ],
  "system-design": [
    {
      id: "fundamentos-escala",
      order: 1,
      title: "Fundamentos & Escala",
      subtitle: "Escala vertical vs. horizontal, Load Balancing com Health Check e contas de guardanapo",
      from: 1,
      to: 3,
    },
    {
      id: "cache-edge",
      order: 2,
      title: "Cache & Edge Performance",
      subtitle: "Cache-Aside com TTL, taxa de HIT/MISS e CDN global no Edge",
      from: 4,
      to: 5,
    },
    {
      id: "armazenamento-escala",
      order: 3,
      title: "Armazenamento em Escala",
      subtitle: "Primary & Read Replicas, Replication Lag, Sharding e Consistent Hashing",
      from: 6,
      to: 7,
    },
    {
      id: "comunicacao-resiliencia",
      order: 4,
      title: "Filas, Rate Limiting & Resiliência",
      subtitle: "Filas assíncronas com DLQ, Token Bucket (HTTP 429) e Circuit Breaker",
      from: 8,
      to: 10,
    },
    {
      id: "sistemas-completos",
      order: 5,
      title: "Sistemas Completos (Case Studies)",
      subtitle: "Design de Encurtador de URL (Base62) e Feed de Notícias com Fan-out Híbrido",
      from: 11,
      to: 12,
    },
  ],
};

export function getTopicForExercise(trackSlug: TrackSlug, exerciseNumber: number): TrackTopic {
  const topics = TRACK_TOPICS[trackSlug] ?? [];
  return (
    topics.find((t) => exerciseNumber >= t.from && exerciseNumber <= t.to) ??
    topics[0] ?? {
      id: "geral",
      order: 1,
      title: "Geral",
      subtitle: "Exercícios da trilha",
      from: 1,
      to: 999,
    }
  );
}

/**
 * Explicações práticas compartilhadas para a base lógica de 50 exercícios (Java e JS),
 * com sobrescritas específicas por linguagem quando o conceito técnico muda.
 */
const LOGIC_EXERCISES_CONTEXT: Record<number, ExercisePracticalContext> = {
  1: {
    purpose:
      "Ensina a guardar informações na memória e exibi-las no console — a base absoluta para qualquer programa receber, armazenar e mostrar dados.",
    realWorld:
      "Perfis de usuário, cadastros, logs de monitoramento e qualquer dado exibido em tela.",
  },
  2: {
    purpose:
      "Mostra como agrupar características relacionadas em uma única estrutura (objeto), evitando dezenas de variáveis soltas e difíceis de manter.",
    realWorld:
      "Representar clientes, produtos, pedidos ou veículos em sistemas comerciais e APIs.",
  },
  3: {
    purpose:
      "Resolve cálculos numéricos diretos no código, permitindo transformar valores brutos em resultados úteis para o usuário.",
    realWorld:
      "Cálculo de subtotal de carrinho, parcelas, saldo bancário e métricas em dashboards.",
  },
  4: {
    purpose:
      "O operador de módulo (%) descobre o resto de uma divisão — essencial para ciclos, alternância de padrões e checagem de divisibilidade.",
    realWorld:
      "Paginação, linhas zebradas em tabelas, rodízio de tarefas e validação de dígitos verificadores.",
  },
  5: {
    purpose:
      "Resolve o problema de dados que chegam em um formato (como texto ou decimal) mas precisam ser usados em outro (como número inteiro) sem quebrar o cálculo.",
    realWorld:
      "Ler valores digitados em formulários ou arquivos CSV e convertê-los para cálculos financeiros.",
  },
  6: {
    purpose:
      "Permite montar mensagens dinâmicas, padronizar textos e extrair informações de strings vindas de usuários ou integrações.",
    realWorld:
      "Normalizar e-mails em minúsculas, gerar saudações personalizadas e formatar recibos.",
  },
  7: {
    purpose:
      "Combina variáveis e precedência de operadores para resumir vários números em um único indicador confiável.",
    realWorld:
      "Nota média de avaliações de produtos, ticket médio de vendas e indicadores de desempenho.",
  },
  8: {
    purpose:
      "Pratica a tradução de fórmulas matemáticas reais em código limpo, resolvendo conversões entre unidades de medida.",
    realWorld:
      "Apps de previsão do tempo, conversão de moedas, cálculo de frete por peso/distância e sensores IoT.",
  },
  9: {
    purpose:
      "Introduz tomada de decisão no código: executar caminhos diferentes dependendo de uma regra de negócio.",
    realWorld:
      "Restrição de idade em cadastros, controle de acesso por permissão e checagem de limites.",
  },
  10: {
    purpose:
      "Une o operador de módulo com condicionais para classificar entradas automaticamente em categorias.",
    realWorld:
      "Alternar estilos visuais, distribuir cargas entre servidores ou validar regras numéricas.",
  },
  11: {
    purpose:
      "Ensina a tratar múltiplos cenários mutuamente exclusivos (`if / else if / else`) sem deixar casos de borda sem resposta.",
    realWorld:
      "Indicar se um saldo está positivo, zerado ou negativo, ou classificar variações de estoque.",
  },
  12: {
    purpose:
      "Resolve comparações diretas entre valores para escolher automaticamente a melhor opção ou o limite superior.",
    realWorld:
      "Destacar o maior lance em um leilão, comparar preços ou definir limites de orçamento.",
  },
  13: {
    purpose:
      "Modela faixas de decisão com múltiplas condições (aprovado, recuperação, reprovado), muito comum em regras corporativas.",
    realWorld:
      "Sistemas acadêmicos, análise de crédito (aprovado/em análise/negado) e níveis de SLA.",
  },
  14: {
    purpose:
      "Aplica cálculos condicionais onde o preço ou resultado muda conforme critérios atingidos pelo usuário.",
    realWorld:
      "Cupons de desconto, frete grátis acima de um valor mínimo e tabelas progressivas de imposto.",
  },
  15: {
    purpose:
      "Substitui vários `if/else` repetitivos por um `switch` mais legível quando há um conjunto fixo de opções conhecidas.",
    realWorld:
      "Mapear códigos de status de pedido, dias de funcionamento, planos de assinatura ou menus.",
  },
  16: {
    purpose:
      "Usa `switch` para despachar operações diferentes a partir de um comando ou símbolo escolhido pelo usuário.",
    realWorld:
      "Interpretadores de comandos, ações em botões de interface e roteamento simples de eventos.",
  },
  17: {
    purpose:
      "Elimina repetição manual de código permitindo executar uma ação várias vezes de forma controlada com um laço `for`.",
    realWorld:
      "Gerar páginas de numeração, enviar lotes de notificações ou criar parcelas de um financiamento.",
  },
  18: {
    purpose:
      "Mostra como controlar a direção e o passo de um laço para percorrer sequências do fim para o começo.",
    realWorld:
      "Contagens regressivas, exibir notificações mais recentes primeiro e desfazer históricos.",
  },
  19: {
    purpose:
      "Combina repetição com filtragem para processar apenas os itens que atendem a um critério específico.",
    realWorld:
      "Listar apenas pedidos pagos, clientes ativos ou horários disponíveis em uma agenda.",
  },
  20: {
    purpose:
      "Aplica laços para gerar séries calculadas dinamicamente a partir de uma única entrada.",
    realWorld:
      "Simuladores de parcelas, tabelas de preços por quantidade e projeções mensais.",
  },
  21: {
    purpose:
      "Introduz o padrão de variável acumuladora — fundamental para somar, contar e consolidar grandes volumes de dados.",
    realWorld:
      "Somar o valor total de uma fatura, calcular faturamento do mês ou totalizar horas trabalhadas.",
  },
  22: {
    purpose:
      "Apresenta o laço `while`, ideal quando você não sabe exatamente quantas repetições serão necessárias até uma condição ser satisfeita.",
    realWorld:
      "Ler páginas de uma API até acabar os resultados, aguardar entrada válida ou tentar reconexão.",
  },
  23: {
    purpose:
      "Treina raciocínio algorítmico com acumulação multiplicativa, consolidando como o estado evolui a cada iteração.",
    realWorld:
      "Cálculos de juros compostos, probabilidade, combinatória e algoritmos matemáticos.",
  },
  24: {
    purpose:
      "Reforça a identificação de padrões periódicos dentro de intervalos usando laços e condição de divisibilidade.",
    realWorld:
      "Agendamento de rotinas a cada N dias, lotes de processamento e regras de bonificação periódica.",
  },
  25: {
    purpose:
      "Resolve o limite das variáveis individuais: permite armazenar e percorrer uma coleção inteira de valores sob um único nome.",
    realWorld:
      "Listas de preços, notas de alunos, histórico de transações ou itens de um menu.",
  },
  26: {
    purpose:
      "Combina coleções com acumuladores para extrair totais a partir de dados que podem variar de tamanho.",
    realWorld:
      "Calcular o total de um carrinho de compras, soma de despesas ou consumo mensal.",
  },
  27: {
    purpose:
      "Ensina o algoritmo clássico de busca de extremos (máximo/mínimo) percorrendo uma coleção item por item.",
    realWorld:
      "Encontrar o produto mais caro, o recorde de pontuação ou o pico de acesso de um servidor.",
  },
  28: {
    purpose:
      "Trabalha com listas dinâmicas que crescem conforme novos itens chegam, sem precisar saber o tamanho final antes de rodar.",
    realWorld:
      "Cadastros em tempo real, filas de atendimento, lista de tarefas e carrinhos dinâmicos.",
  },
  29: {
    purpose:
      "Implementa busca em coleções para verificar se um registro existe e localizar sua posição.",
    realWorld:
      "Barra de pesquisa, checagem se um e-mail já está cadastrado e busca de contatos.",
  },
  30: {
    purpose:
      "Resolve a atualização de listas em memória removendo registros obsoletos sem perder o restante dos dados.",
    realWorld:
      "Remover um item do carrinho, cancelar uma tarefa ou excluir um participante de um grupo.",
  },
  31: {
    purpose:
      "Ensina a isolar um bloco de código em uma rotina com nome claro para evitar copiar e colar a mesma lógica em vários lugares.",
    realWorld:
      "Organizar etapas de um processo (validar, salvar, notificar) deixando o código legível e sustentável.",
  },
  32: {
    purpose:
      "Torna a lógica reutilizável para diferentes cenários recebendo dados externos como entrada (parâmetros).",
    realWorld:
      "Enviar e-mails personalizados para qualquer usuário ou formatar qualquer valor em reais.",
  },
  33: {
    purpose:
      "Permite que a lógica devolva um resultado calculado para ser reutilizado em outras operações, testes ou telas.",
    realWorld:
      "Calcular frete e usar o valor retornado tanto na tela de checkout quanto no pedido salvo no banco.",
  },
  34: {
    purpose:
      "Cria funções predicado (que retornam verdadeiro ou falso) para deixar condições complexas fáceis de ler e testar.",
    realWorld:
      "Validadores como `ehEmailValido`, `podeEditarPedido` ou `estaNoPrazo`.",
  },
  35: {
    purpose:
      "Encapsula uma fórmula de negócio com múltiplos parâmetros, garantindo que o cálculo seja feito sempre da mesma forma no sistema.",
    realWorld:
      "Cálculo de área para orçamento de materiais, IMC, juros ou dimensões de embalagens.",
  },
  36: {
    purpose:
      "Combina parâmetros, condicionais e retorno para construir utilitários de decisão reutilizáveis e fáceis de testar isoladamente.",
    realWorld:
      "Escolher o menor frete entre transportadoras ou a melhor oferta entre fornecedores.",
  },
  37: {
    purpose:
      "Mostra como o estado de uma entidade muda ao longo do tempo de forma controlada após sua criação.",
    realWorld:
      "Atualizar dados de perfil, mudar endereço de entrega ou alterar o status de um chamado.",
  },
  38: {
    purpose:
      "Une listas com objetos — a estrutura mais comum em praticamente todo sistema real (uma coleção de registros estruturados).",
    realWorld:
      "Catálogo de produtos, lista de usuários retornada por uma API ou tabela de pedidos.",
  },
  39: {
    purpose:
      "Resolve a filtragem de coleções de objetos com base em regras sobre seus atributos, gerando subconjuntos prontos para exibição.",
    realWorld:
      "Filtrar produtos em estoque, clientes inadimplentes ou pedidos entregues no mês.",
  },
  40: {
    purpose:
      "Ensina a controlar o ciclo de vida e o estado interno de um objeto (ligado/desligado) para evitar transições inválidas.",
    realWorld:
      "Máquinas de estado em pedidos (criado → pago → enviado), sessões de usuário ou dispositivos conectados.",
  },
  41: {
    purpose:
      "Aplica regras de proteção (invariantes) para impedir que um objeto entre em estado inválido ou inconsistente.",
    realWorld:
      "Impedir saque maior que o saldo, bloquear estoque negativo ou limitar velocidade/taxa de requisições.",
  },
  42: {
    purpose:
      "Pratica a comparação entre duas instâncias distintas a partir de seus atributos para tomar decisões de negócio.",
    realWorld:
      "Comparador de produtos, ordenação de rankings e detecção de conflitos entre registros.",
  },
  43: {
    purpose:
      "Introduz composição entre objetos: quando uma entidade contém ou se relaciona com outra, refletindo o domínio real.",
    realWorld:
      "Um Pedido que possui um Cliente e uma lista de Itens, ou um Usuário com seu Endereço.",
  },
  44: {
    purpose:
      "Combina iteração em coleções com inspeção de estado para gerar contagens e indicadores em tempo real.",
    realWorld:
      "Cards de KPI em dashboards (quantos usuários online, quantas tarefas abertas, quantos servidores ativos).",
  },
  45: {
    purpose:
      "Integra listas, acumulação e cálculo estatístico para consolidar dados de um grupo inteiro em um resumo gerencial.",
    realWorld:
      "Relatórios de desempenho de equipe, boletins escolares e médias de atendimento no suporte.",
  },
  46: {
    purpose:
      "Resolve a consulta de registros específicos dentro de uma coleção de entidades tratando também o caso de não encontrado.",
    realWorld:
      "Endpoint `GET /usuarios?nome=...`, busca de clientes no CRM ou pesquisa em catálogos.",
  },
  47: {
    purpose:
      "Pratica buscas por atributos secundários retornando múltiplos resultados correspondentes a um critério.",
    realWorld:
      "Filtros de e-commerce por cor, marca, categoria ou faixa de preço.",
  },
  48: {
    purpose:
      "Aplica validação estrutural de documentos e strings antes de aceitar dados no sistema, prevenindo dados corrompidos.",
    realWorld:
      "Validação de CPF, CNPJ, CEP e cartões em formulários de cadastro e APIs de pagamento.",
  },
  49: {
    purpose:
      "Simula múltiplos objetos interagindo em rodadas sucessivas, consolidando estado, regras e laços em um cenário dinâmico.",
    realWorld:
      "Simuladores financeiros, engines de jogos, processamento de filas e testes de carga.",
  },
  50: {
    purpose:
      "Reúne tudo o que foi aprendido na trilha em um mini-sistema de cadastro completo (criar, listar, buscar e validar).",
    realWorld:
      "A espinha dorsal (CRUD) de praticamente qualquer aplicação comercial, ERP, SaaS ou API backend.",
  },
};

const JAVA_OVERRIDES: Partial<Record<number, ExercisePracticalContext>> = {
  1: {
    purpose:
      "Apresenta a tipagem estática do Java (`int`, `double`, `boolean`, `String`), que previne erros de tipo ainda antes de o programa rodar.",
    realWorld:
      "Sistemas bancários e corporativos onde precisão de tipos e segurança em tempo de compilação são essenciais.",
  },
  2: {
    purpose:
      "Consolida o uso de variáveis combinando textos com `+` e formatando valores decimais (como preços) com `System.out.printf`, sem complicação de objetos ainda.",
    realWorld:
      "Exibição de recibos, notas fiscais, relatórios no terminal e logs legíveis para o usuário.",
  },
  5: {
    purpose:
      "Explica como converter tipos explicitamente (casting) no Java sem perder o controle sobre arredondamentos ou incompatibilidades.",
    realWorld:
      "Integração entre bibliotecas, cálculos de métricas inteiras a partir de médias decimais e otimização de memória.",
  },
  28: {
    purpose:
      "Apresenta `ArrayList`, a estrutura de lista dinâmica mais usada no dia a dia Java quando o número de registros não é fixo.",
    realWorld:
      "Retorno de consultas de banco de dados, listas de DTOs em APIs Spring Boot e filas em memória.",
  },
};

const JS_OVERRIDES: Partial<Record<number, ExercisePracticalContext>> = {
  1: {
    purpose:
      "Mostra como escolher entre `const` e `let` para proteger dados que não mudam e evitar bugs silenciosos de reatribuição.",
    realWorld:
      "Configurações de app, estados iniciais em React/Node.js e scripts de automação.",
  },
  5: {
    purpose:
      "Evita uma das armadilhas mais famosas do JavaScript (somar `'10' + 5` e virar `'105'`) convertendo tipos de forma explícita.",
    realWorld:
      "Ler parâmetros de URL (`req.query`), inputs HTML ou variáveis de ambiente (`.env`) que chegam como texto.",
  },
};

const HTML_CSS_CONTEXT: Record<number, ExercisePracticalContext> = {
  1: {
    purpose:
      "Cria o esqueleto válido de toda página web (`doctype`, `head`, `body`, títulos e parágrafos) para que navegadores e buscadores entendam o conteúdo.",
    realWorld:
      "Ponto de partida de qualquer site, landing page, blog ou aplicação web.",
  },
  2: {
    purpose:
      "Organiza itens relacionados e conecta páginas entre si com links — a essência da navegação na web.",
    realWorld:
      "Menus de navegação, índices de documentação, listas de benefícios e rodapés.",
  },
  3: {
    purpose:
      "Usa tags semânticas (`header`, `main`, `article`, `footer`) e texto alternativo em imagens para melhorar acessibilidade (leitores de tela) e SEO.",
    realWorld:
      "Portais de notícias, e-commerces bem ranqueados no Google e interfaces inclusivas.",
  },
  4: {
    purpose:
      "Separa conteúdo (HTML) de apresentação visual (CSS), permitindo definir identidade visual consistente com cores e tipografia.",
    realWorld:
      "Aplicação de marca (branding), hierarquia visual e legibilidade em qualquer produto digital.",
  },
  5: {
    purpose:
      "Domina o Box Model (`margin`, `padding`, `border`), que explica exatamente por que elementos ficam espaçados, alinhados ou estourando a tela.",
    realWorld:
      "Cards, botões, modais e qualquer ajuste fino de respiro visual em interfaces profissionais.",
  },
  6: {
    purpose:
      "Cria feedback visual imediato (`:hover`, transições) para deixar claro o que é clicável e tornar a interface viva e intuitiva.",
    realWorld:
      "Botões de ação (CTA), links de menu, cards interativos e controles de formulário.",
  },
  7: {
    purpose:
      "Estrutura campos de entrada com `label` associado corretamente — a principal forma de um site coletar dados do usuário com acessibilidade.",
    realWorld:
      "Telas de login, cadastro, checkout, contato e filtros de busca.",
  },
  8: {
    purpose:
      "Organiza dados tabulares em linhas e colunas legíveis com cabeçalhos claros e destaque visual para facilitar comparação.",
    realWorld:
      "Planos de preços, extratos financeiros, relatórios administrativos e painéis de pedidos.",
  },
  9: {
    purpose:
      "Usa Flexbox para alinhar e distribuir itens em uma linha ou coluna sem gambiarras, resolvendo o layout de barras e cabeçalhos.",
    realWorld:
      "Navbars com logo à esquerda e menu à direita, barras de ferramentas e grupos de botões.",
  },
  10: {
    purpose:
      "Resolve com duas linhas de Flexbox um dos problemas mais clássicos do CSS: centralizar perfeitamente horizontal e verticalmente.",
    realWorld:
      "Telas de login centralizadas, modais, estados vazios (empty states) e telas de carregamento.",
  },
  11: {
    purpose:
      "Aplica CSS Grid para organizar galerias e layouts bidimensionais (linhas e colunas) que se ajustam automaticamente ao espaço disponível.",
    realWorld:
      "Catálogos de produtos, dashboards de métricas, portfólios e grades de cursos.",
  },
  12: {
    purpose:
      "Usa Media Queries para adaptar o layout a celulares, tablets e desktops, garantindo boa experiência em qualquer tamanho de tela.",
    realWorld:
      "Todo site moderno mobile-first onde a maioria dos acessos vem de smartphones.",
  },
  13: {
    purpose:
      "Centraliza cores, fontes e espaçamentos em Variáveis CSS (`:root`), permitindo alterar o tema inteiro do site editando um único lugar.",
    realWorld:
      "Design Systems, troca rápida para Dark Mode e produtos white-label com múltiplas marcas.",
  },
  14: {
    purpose:
      "Controla elementos que acompanham a rolagem (`fixed` e `sticky`), mantendo ações importantes sempre acessíveis sem poluir a tela.",
    realWorld:
      "Cabeçalhos fixos, botões flutuantes de suporte, índices laterais e cabeçalhos de tabela fixos.",
  },
  15: {
    purpose:
      "Integra semântica, Box Model, Flexbox, tipografia e estados interativos em um componente real pronto para portfólio.",
    realWorld:
      "Cards de autor, perfis em redes sociais, cartões de equipe e previews de usuário.",
  },
};

const WEB_CONTEXT: Record<number, ExercisePracticalContext> = {
  1: {
    purpose:
      "Conecta o JavaScript à página HTML pelo DOM, permitindo ler e atualizar o conteúdo da tela sem precisar recarregar o navegador.",
    realWorld:
      "Atualizar saudações com o nome do usuário logado, badges de notificação e placares ao vivo.",
  },
  2: {
    purpose:
      "Ensina a reagir a interações reais do usuário (`click`) atualizando estado e interface em sincronia.",
    realWorld:
      "Botões de curtir, seletor de quantidade no carrinho de compras e controles de paginação.",
  },
  3: {
    purpose:
      "Alterna estados visuais manipulando classes CSS (`classList`) em vez de misturar estilos inline no JavaScript.",
    realWorld:
      "Abrir/fechar menus mobile, destacar abas ativas e marcar cards selecionados.",
  },
  4: {
    purpose:
      "Aplica alternância de tema (claro/escuro) combinando manipulação de classes e variáveis CSS para conforto visual.",
    realWorld:
      "Preferência de Dark Mode presente em praticamente todo app, dashboard e documentação moderna.",
  },
  5: {
    purpose:
      "Captura o que o usuário digita em tempo real (`input`), permitindo respostas instantâneas antes mesmo de enviar o formulário.",
    realWorld:
      "Contador de caracteres, preview ao vivo de perfil, sugestões de busca e cálculo instantâneo.",
  },
  6: {
    purpose:
      "Resolve um problema real de usabilidade em autenticação: deixar o usuário conferir a senha digitada sem comprometer a privacidade padrão.",
    realWorld:
      "Telas de login, cadastro e redefinição de senha em bancos, e-commerces e SaaS.",
  },
  7: {
    purpose:
      "Impede envio de dados incompletos ou incorretos direto no navegador, dando feedback imediato e economizando requisições desnecessárias ao servidor.",
    realWorld:
      "Cadastros de conta, formulários de checkout, envio de leads e configurações de perfil.",
  },
  8: {
    purpose:
      "Constrói elementos HTML dinamicamente via código para renderizar dados que só existem em tempo de execução.",
    realWorld:
      "Feeds de notícias, comentários recém-enviados, resultados de busca e linhas de tabela.",
  },
  9: {
    purpose:
      "Reúne entrada de dados, criação dinâmica, conclusão e remoção — o padrão completo de gerenciamento de itens em interface.",
    realWorld:
      "Checklists, gerenciadores de tarefas (Trello/Notion), listas de compras e notas rápidas.",
  },
  10: {
    purpose:
      "Filtra grandes listas instantaneamente conforme o usuário digita, reduzindo drasticamente o tempo para encontrar uma informação.",
    realWorld:
      "Busca em tabelas administrativas, seletores de cidade/país, catálogos e listas de contatos.",
  },
  11: {
    purpose:
      "Cria diálogos sobrepostos com atenção a acessibilidade (fechamento por teclado/overlay) para fluxos que exigem foco sem sair da página.",
    realWorld:
      "Confirmação de exclusão, visualização de detalhes, formulários rápidos e avisos importantes.",
  },
  12: {
    purpose:
      "Organiza grandes quantidades de conteúdo em painéis alternáveis, evitando páginas infinitas e mantendo a interface limpa.",
    realWorld:
      "Páginas de produto (Descrição / Avaliações / Especificações) e configurações de conta.",
  },
  13: {
    purpose:
      "Implementa revelação progressiva (mostrar detalhes apenas quando solicitado), economizando espaço visual especialmente no celular.",
    realWorld:
      "Seções de perguntas frequentes (FAQ), filtros laterais de loja e módulos de curso.",
  },
  14: {
    purpose:
      "Salva dados no próprio navegador (`localStorage`) para que preferências e rascunhos não sumam ao atualizar a página.",
    realWorld:
      "Manter tema escolhido, rascunho de formulário, filtros salvos e carrinho de visitante.",
  },
  15: {
    purpose:
      "Combina CRUD de interface com serialização JSON no `localStorage`, criando um app funcional mesmo sem servidor backend.",
    realWorld:
      "Apps offline-first, extensões de navegador e protótipos interativos com estado persistente.",
  },
  16: {
    purpose:
      "Controla execução baseada em tempo (`setInterval` / `clearInterval`) evitando vazamentos de memória e múltiplos timers concorrentes.",
    realWorld:
      "Pomodoro, contagem regressiva de ofertas, reenvio de código SMS e cronômetros de treino.",
  },
  17: {
    purpose:
      "Integra sua interface a uma API real externa via `fetch` + `async/await` para preencher dados automaticamente.",
    realWorld:
      "Autocompletar endereço por CEP no checkout, reduzindo erros de entrega e abandono de carrinho.",
  },
  18: {
    purpose:
      "Consome uma lista JSON remota e transforma cada registro em componentes visuais na tela — o fluxo padrão de toda SPA moderna.",
    realWorld:
      "Listagens de usuários, feeds de rede social, vitrines de produtos e painéis conectados a APIs.",
  },
  19: {
    purpose:
      "Trata o mundo real da rede: requisições demoram e falham; mostrar estado de carregamento e mensagem clara de erro evita frustração.",
    realWorld:
      "Spinners/skeletons, botões de 'tentar novamente' e alertas de falha de conexão em apps reais.",
  },
  20: {
    purpose:
      "Une leitura de formulário, cálculo de regra de negócio e classificação visual em uma ferramenta interativa completa.",
    realWorld:
      "Calculadoras de saúde, simuladores de financiamento, conversores e ferramentas de orçamento.",
  },
  21: {
    purpose:
      "Combina entradas numéricas, seleção de opções e formatação de moeda (`Intl.NumberFormat`) para apresentar valores financeiros corretamente.",
    realWorld:
      "E-commerces internacionais, apps de viagem, fintechs e dashboards financeiros.",
  },
  22: {
    purpose:
      "Controla índice circular de slides com navegação manual e indicadores visuais para apresentar múltiplos itens em espaço compacto.",
    realWorld:
      "Banners promocionais, galerias de fotos de imóveis/produtos e depoimentos de clientes.",
  },
  23: {
    purpose:
      "Entrega feedback não-intrusivo com desaparecimento automático, confirmando ações do usuário sem interromper o fluxo com `alert()`.",
    realWorld:
      "Mensagens de 'Salvo com sucesso', 'Link copiado' ou 'Item adicionado ao carrinho'.",
  },
  24: {
    purpose:
      "Gerencia estado complexo com múltiplos itens, quantidades e recálculo automático de totais em tempo real.",
    realWorld:
      "A experiência central de qualquer loja virtual, delivery de comida ou sistema de pedidos.",
  },
  25: {
    purpose:
      "Consolida toda a trilha Web em um Dashboard CRUD completo (criar, listar, editar, excluir, filtrar e persistir).",
    realWorld:
      "Sistemas internos de gestão, painéis administrativos, CRMs e a base para migrar para React/Next.js.",
  },
};

export function getExercisePracticalContext(
  trackSlug: TrackSlug,
  exerciseNumber: number
): ExercisePracticalContext | null {
  if (trackSlug === "java") {
    return JAVA_OVERRIDES[exerciseNumber] ?? LOGIC_EXERCISES_CONTEXT[exerciseNumber] ?? null;
  }
  if (trackSlug === "js") {
    return JS_OVERRIDES[exerciseNumber] ?? LOGIC_EXERCISES_CONTEXT[exerciseNumber] ?? null;
  }
  if (trackSlug === "html-css") {
    return HTML_CSS_CONTEXT[exerciseNumber] ?? null;
  }
  if (trackSlug === "web") {
    return WEB_CONTEXT[exerciseNumber] ?? null;
  }
  return null;
}

export interface TrackOverview {
  level: string;
  prerequisites: string;
  headline: string;
  learnings: string[];
  realWorldSummary: string;
}

export const TRACK_OVERVIEWS: Record<TrackSlug, TrackOverview> = {
  java: {
    level: "Iniciante ao Intermediário",
    prerequisites: "Nenhum — começa do zero absoluto",
    headline: "Domine lógica de programação, estruturas de dados e Orientação a Objetos com Java 25.",
    learnings: [
      "Tipos primitivos (int, double, boolean), Strings, casting e operadores",
      "Controle de fluxo com if/else, switch moderno e laços for/while",
      "Arrays fixos, ArrayList, busca, filtragem e métodos reutilizáveis",
      "Orientação a Objetos na prática: classes, construtores, encapsulamento e composição",
      "Debug passo a passo (JDI) inspecionando variáveis em memória linha a linha",
    ],
    realWorldSummary:
      "Base sólida para construir APIs backend com Spring Boot, microsserviços corporativos e sistemas de alta confiabilidade.",
  },
  js: {
    level: "Iniciante ao Intermediário",
    prerequisites: "Nenhum — começa do zero absoluto",
    headline: "Aprenda JavaScript moderno (ES2022+) com Node.js resolvendo 50 desafios progressivos.",
    learnings: [
      "Declaração segura com const/let, template strings e conversão de tipos",
      "Condicionais, operadores lógicos e laços de repetição (for, while, for...of)",
      "Manipulação de Arrays com push, filter, map, find e reduce",
      "Funções declarativas, arrow functions, objetos literais e coleções",
      "Resolução de problemas reais como média de turma, busca, filtro e mini-cadastros",
    ],
    realWorldSummary:
      "Essencial para atuar tanto no Frontend (React, Next.js) quanto no Backend (Node.js, APIs REST e automações).",
  },
  "css-avancado": {
    level: "Intermediário / Avançado",
    prerequisites: "Fundamentos de HTML5 & CSS3 (Box Model, Flexbox e Grid)",
    headline: "Domine shorthands multi-valor, CSS Nesting nativo, :has(), sombras realistas, 3D, animações 60fps e Container Queries.",
    learnings: [
      "Leitura e escrita fluente de shorthands multi-valor (margin, padding, border-radius elíptico, box-shadow em camadas e animation)",
      "CSS Nesting nativo (&), :has(), @layer e color-mix() para Design Systems modernos",
      "Transformações 2D/3D (perspective, preserve-3d, translateZ), clip-path e mask-image",
      "Microinterações 60fps na GPU, curvas cubic-bezier/steps(), Stagger Animations e Scroll-Driven Animations",
      "Container Queries (@container), escala fluida com clamp() e acessibilidade com prefers-reduced-motion",
    ],
    realWorldSummary:
      "Você será capaz de criar interfaces com acabamento de produto moderno (nível Linear/Vercel/Stripe) usando CSS puro, performático e acessível.",
  },
  "html-css": {
    level: "Iniciante",
    prerequisites: "Nenhum — ideal como primeira trilha web",
    headline: "Construa interfaces modernas, semânticas, responsivas e acessíveis com HTML5 e CSS3.",
    learnings: [
      "HTML5 semântico (header, main, section, article, footer) e acessibilidade",
      "Formulários com labels associados, tabelas estilizadas e links seguros",
      "Box Model (padding, border, margin), tipografia, cores e pseudo-classe :hover",
      "Layouts profissionais com Flexbox, CSS Grid e Media Queries responsivas",
      "Variáveis CSS (:root / var()) e posicionamento sticky/fixed",
    ],
    realWorldSummary:
      "Você será capaz de transformar qualquer layout ou protótipo do Figma em páginas web responsivas e bem estruturadas.",
  },
  web: {
    level: "Intermediário",
    prerequisites: "Noções básicas de HTML, CSS e JavaScript",
    headline: "Una HTML, CSS e JavaScript manipulando o DOM, eventos, localStorage e APIs externas.",
    learnings: [
      "Seleção e alteração do DOM com querySelector, textContent e classList",
      "Eventos de clique, input em tempo real, validação de formulários e preventDefault",
      "Componentes interativos: Dark Mode, Modal acessível, Abas, Accordion e Toasts",
      "Persistência de dados no navegador com localStorage + JSON",
      "Consumo de APIs REST com Fetch API, async/await, loading e tratamento de erros",
    ],
    realWorldSummary:
      "Culmina em mini-aplicações reais (To-Do List, Busca de CEP, Carrinho e Dashboard CRUD) prontas para portfólio.",
  },
  "linux-terminal": {
    level: "Iniciante ao Intermediário",
    prerequisites: "Nenhum — terminal virtual integrado no navegador",
    headline: "Perca o medo da linha de comando e automatize tarefas com Bash e ferramentas Unix.",
    learnings: [
      "Navegação e gerenciamento de arquivos (pwd, ls, cd, mkdir, cp, mv, rm, cat)",
      "Pipes (|) e redirecionamento (>, >>) para encadear comandos",
      "Busca e processamento de texto/logs com grep, sed, awk, sort, uniq e wc",
      "Permissões de arquivos e diretórios com chmod (notação octal e simbólica)",
      "Shell Scripting com variáveis, condicionais, laços e automação de rotinas",
    ],
    realWorldSummary:
      "Indispensável para operar servidores Linux, containers Docker, pipelines CI/CD e investigar logs em produção.",
  },
  devops: {
    level: "Intermediário",
    prerequisites: "Noções básicas de lógica e terminal",
    headline: "Aprenda os pilares de infraestrutura moderna: 12-Factor, logs, Docker, CI/CD e deploy.",
    learnings: [
      "Gestão de variáveis de ambiente (.env) e validação fail-fast no boot",
      "Logs estruturados em JSON, análise de erros e monitoramento de latência/SLOs",
      "Boas práticas de Dockerfile, Docker Compose, portas e healthchecks",
      "Pipelines de CI/CD (lint, build, testes) e gates de qualidade automatizados",
      "Estratégias de entrega segura: Blue-Green, Canary e Rollback automático",
    ],
    realWorldSummary:
      "Prepara você para empacotar, publicar, monitorar e manter aplicações em produção com segurança e previsibilidade.",
  },
  seguranca: {
    level: "Intermediário",
    prerequisites: "Noções básicas de Web/JavaScript e terminal",
    headline: "Pense como Blue Team e AppSec defendendo aplicações contra vazamentos e ataques OWASP.",
    learnings: [
      "Secret Scanning para caçar chaves vazadas e mascaramento de dados (LGPD / PII)",
      "Defesa contra XSS, SQL Injection, Path Traversal, SSRF e CSRF",
      "Headers de segurança HTTP, políticas de CORS e validação por allowlist",
      "Hashing seguro de senhas, assinatura HMAC e validação de tokens JWT",
      "Controle de acesso (RBAC), rate limiting contra força bruta e análise forense",
    ],
    realWorldSummary:
      "Habilidades críticas para escrever código resistente a vulnerabilidades desde o primeiro commit.",
  },
  mysql: {
    level: "Iniciante ao Intermediário",
    prerequisites: "Nenhum — começa dos fundamentos de SQL",
    headline: "Domine modelagem relacional, consultas SQL, JOINs, Views, Triggers, Procedures e Tuning no MySQL 8.",
    learnings: [
      "Consultas SELECT, filtros WHERE, operadores LIKE/IN/BETWEEN, ordenação e paginação",
      "Agregações (COUNT, SUM, AVG), GROUP BY, HAVING e múltiplos JOINs relacionais",
      "Modelagem DDL com PRIMARY KEY, FOREIGN KEY, CHECK, índices e DML seguro",
      "Subqueries, CTEs (WITH), Views, Triggers automáticos e Stored Procedures",
      "Transações ACID (COMMIT/ROLLBACK) e otimização de performance com EXPLAIN",
    ],
    realWorldSummary:
      "Um dos bancos relacionais mais usados do mundo em e-commerces, SaaS, CMS e APIs web de alto volume.",
  },
  postgresql: {
    level: "Iniciante ao Avançado",
    prerequisites: "Nenhum — evolui do SQL essencial ao PostgreSQL avançado",
    headline: "Construa consultas analíticas e sistemas resilientes com PostgreSQL: CTEs, Window Functions, JSONB e MVCC.",
    learnings: [
      "SQL padrão e recursos PostgreSQL: ILIKE, casting ::, RETURNING e ON CONFLICT (Upsert)",
      "CTEs (inclusive recursivas) e Window Functions (ROW_NUMBER, RANK, LAG, LEAD, SUM OVER)",
      "Armazenamento e consulta de dados semi-estruturados com JSONB, operadores @> e índices GIN",
      "Full-Text Search em português (tsvector/tsquery), Materialized Views e funções PL/pgSQL",
      "Concorrência MVCC, bloqueios seletivos (FOR UPDATE) e diagnóstico via EXPLAIN ANALYZE",
    ],
    realWorldSummary:
      "O banco de dados relacional preferido de startups, fintechs e plataformas modernas (Supabase, AWS RDS, Neon).",
  },
  oracle: {
    level: "Iniciante ao Avançado",
    prerequisites: "Nenhum — começa pelo SQL Oracle e avança até PL/SQL",
    headline: "Aprenda Oracle SQL e programação PL/SQL corporativa: funções analíticas, Sequences, Packages e Triggers.",
    learnings: [
      "Sintaxe e funções nativas Oracle: tabela DUAL, NVL/NVL2, DECODE, TO_DATE, SYSDATE e FETCH FIRST",
      "JOINs ANSI, consultas hierárquicas, funções analíticas (PARTITION BY, DENSE_RANK, LISTAGG)",
      "DDL corporativo com VARCHAR2, NUMBER, Sequences, Views e cargas com MERGE",
      "Blocos anônimos PL/SQL, variáveis %TYPE/%ROWTYPE, laços e cursores explícitos",
      "Arquitetura modular com Procedures, Functions, Packages, Triggers de auditoria e Exceções",
    ],
    realWorldSummary:
      "Padrão em grandes bancos, seguradoras, ERPs e sistemas de missão crítica que exigem alta disponibilidade e auditoria.",
  },
  introducao: {
    level: "Iniciante Absoluto (Etapa 0)",
    prerequisites: "Nenhum conhecimento prévio necessário",
    headline:
      "Construa um modelo mental sólido de como computadores, internet, HTTP e algoritmos funcionam — antes de escrever sua primeira linha de código.",
    learnings: [
      "Diferenciar Frontend, Backend e Banco de Dados usando a analogia do restaurante",
      "Acompanhar instruções passo a passo na Memória RAM vs. armazenamento persistente (SSD)",
      "Disparar requisições GET em um simulador HTTP e interpretar respostas 200, 404, 403 e 500",
      "Montar algoritmos sem código com Entrada, Processamento, Decisão, Repetição e teste de mesa",
    ],
    realWorldSummary:
      "Porta de entrada da Formação Dev: elimina o medo inicial da tecnologia e prepara você para aprender Java, JavaScript ou Web com autonomia real.",
  },
  "git-github": {
    level: "Iniciante ao Intermediário",
    prerequisites: "Etapa 0 (Introdução à Tecnologia)",
    headline: "Domine versionamento profissional no navegador com simulador Git interativo de commits, branches, conflitos e Pull Requests.",
    learnings: [
      "Ciclo de vida local: init, status, add, commit e log",
      "Colaboração com GitHub: pull, push, branches isoladas e Pull Requests",
      "Resolução segura de conflitos de merge, stash, revert e tags de release",
    ],
    realWorldSummary: "Ferramenta obrigatória em 100% das equipes de engenharia de software.",
  },
  "http-apis": {
    level: "Iniciante ao Intermediário",
    prerequisites: "Etapa 0 (Introdução à Tecnologia)",
    headline: "Pratique requisições REST reais (GET, POST, DELETE, JWT, CORS e OpenAPI) em um cliente HTTP integrado ao navegador.",
    learnings: [
      "Métodos HTTP, códigos de status (200, 201, 204, 401, 403, 404, 422, 500) e headers",
      "Path parameters, Query parameters, paginação, filtros e JSON",
      "Autenticação Bearer/JWT, autorização RBAC, CORS e contratos OpenAPI",
    ],
    realWorldSummary: "Base indispensável para conectar qualquer frontend a APIs backend profissionais.",
  },
  "spring-boot": {
    level: "Especialização Backend",
    prerequisites: "Java 25, HTTP & APIs e PostgreSQL",
    headline: "Construa serviços backend profissionais com padrões do ecossistema Spring Boot, DTOs/Records, transações, segurança RBAC e testes.",
    learnings: [
      "Inversão de Controle (IoC), Injeção de Dependência, DTOs/Records e Bean Validation",
      "Tratamento global de exceções, precisão financeira com BigDecimal e controle concorrente de estoque",
      "Autenticação/autorização RBAC, paginação e testes automatizados",
    ],
    realWorldSummary: "Stack Java corporativa mais demandada para backends de alta confiabilidade.",
  },
  "react-nextjs": {
    level: "Especialização Frontend",
    prerequisites: "HTML5 & CSS3, JavaScript e Web Completo",
    headline: "Evolua para o desenvolvimento frontend moderno com TypeScript, componentes React, Hooks, Next.js App Router e dashboards reais.",
    learnings: [
      "TypeScript para contratos de componentes, composição, estado reativo e Hooks",
      "Formulários acessíveis, listas filtráveis e gerenciamento de estado compartilhado",
      "Next.js App Router, Server vs. Client Components e projeto de dashboard administrativo",
    ],
    realWorldSummary: "Principal stack de mercado para aplicações web modernas e performáticas.",
  },
  "system-design": {
    level: "Intermediário ao Avançado",
    prerequisites: "Noções básicas de HTTP, bancos de dados e JavaScript",
    headline:
      "Domine arquitetura de sistemas escaláveis com diagramas animados passo-a-passo e simulações executáveis.",
    learnings: [
      "Escala vertical vs. horizontal, Load Balancers com Health Checks e contas de guardanapo",
      "Cache-Aside com TTL, Cache Hit Ratio e redução de latência global com CDN/Edge",
      "Primary & Read Replicas, Read-Your-Own-Writes, Sharding e Consistent Hashing",
      "Filas assíncronas com Dead-Letter Queue (DLQ), Token Bucket Rate Limiter e Circuit Breaker",
      "Arquitetura de sistemas completos: Encurtador de URL (Base62) e Feed de Notícias (Fan-out Híbrido)",
    ],
    realWorldSummary:
      "Prepara você para projetar sistemas de alta disponibilidade, evitar gargalos em produção e brilhar em entrevistas técnicas de System Design.",
  },
};
