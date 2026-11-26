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
      id: "primitivos-fundamentos",
      order: 1,
      title: "Fundamentos & Os 8 Tipos Primitivos",
      subtitle: "Anatomia do Java, byte/short/int/long/float/double/char/boolean, casting, overflow e Strings",
      from: 1,
      to: 14,
    },
    {
      id: "wrappers-pegadinhas",
      order: 2,
      title: "Wrappers, Stack vs Heap & Pegadinhas",
      subtitle: "Classes Wrapper, autoboxing/unboxing, NullPointerException, Integer Cache (-128..127), String Pool e BigDecimal",
      from: 15,
      to: 24,
    },
    {
      id: "decisoes-condicionais",
      order: 3,
      title: "Tomada de Decisão & Condicionais",
      subtitle: "if/else, faixas, operadores lógicos, curto-circuito, ternário e switch expressions",
      from: 25,
      to: 34,
    },
    {
      id: "classes-pilares-poo",
      order: 4,
      title: "Métodos, Classes & Os 4 Pilares de POO",
      subtitle: "Métodos, construtores, referências na Heap, Abstração, Encapsulamento, Herança, Polimorfismo e Interfaces",
      from: 35,
      to: 50,
    },
    {
      id: "lacos-repeticao",
      order: 5,
      title: "Laços de Repetição",
      subtitle: "for, while, do/while, break/continue, pegadinha off-by-one, StringBuilder e simulações com objetos",
      from: 51,
      to: 60,
    },
    {
      id: "estruturas-dados",
      order: 6,
      title: "Estruturas de Dados: Arrays, Listas, Set & Map",
      subtitle: "Arrays, matrizes, ArrayList<Wrapper>, imutabilidade, HashSet, HashMap, ArrayDeque e ordenação",
      from: 61,
      to: 74,
    },
    {
      id: "excecoes-enums-datas",
      order: 7,
      title: "Exceções, Enums & Datas",
      subtitle: "try/catch/finally, exceções customizadas de domínio, enums ricos, LocalDate/Period e Text Blocks",
      from: 75,
      to: 80,
    },
    {
      id: "java-moderno-projetos",
      order: 8,
      title: "Java 25 Moderno, Streams & Projetos",
      subtitle: "Records, Lambdas, Streams, Optional, Sealed Pattern Matching e projetos integradores reais",
      from: 81,
      to: 90,
    },
  ],
  js: [
    {
      id: "primitivos-fundamentos",
      order: 1,
      title: "Fundamentos & Os 7 Tipos Primitivos",
      subtitle: "const/let, number, BigInt, string/template literals, boolean, undefined vs null, Symbol e operadores",
      from: 1,
      to: 12,
    },
    {
      id: "coercao-wrappers-pegadinhas",
      order: 2,
      title: "Coerção, Wrappers JS & Pegadinhas",
      subtitle: "typeof null, auto-boxing vs new Boolean(false), '10'+5 vs '10'-5, == vs ===, truthy/falsy e NaN",
      from: 13,
      to: 22,
    },
    {
      id: "decisoes-condicionais",
      order: 3,
      title: "Condicionais & Curto-Circuito",
      subtitle: "if/else, curto-circuito && e ||, pegadinha do 0 com ?? (Nullish Coalescing), ?. e switch",
      from: 23,
      to: 32,
    },
    {
      id: "funcoes-classes-poo",
      order: 4,
      title: "Funções, Classes & Os 4 Pilares de POO",
      subtitle: "Funções, Arrow Functions, Closures, Objetos, this, class, Abstração, #privados, Herança e Polimorfismo",
      from: 33,
      to: 48,
    },
    {
      id: "lacos-repeticao",
      order: 5,
      title: "Laços de Repetição",
      subtitle: "for, while, break/continue, for...of vs pegadinha do for...in, Object.entries e simulações",
      from: 49,
      to: 58,
    },
    {
      id: "estruturas-dados",
      order: 6,
      title: "Estruturas de Dados: Arrays, Set & Map",
      subtitle: "slice vs splice, imutabilidade, map/filter/reduce, pegadinha do sort(), Destructuring, Set e Map",
      from: 59,
      to: 72,
    },
    {
      id: "erros-json-intl",
      order: 7,
      title: "Erros, JSON & Utilitários Nativos",
      subtitle: "try/catch, erros customizados, JSON seguro, Object.freeze e formatação com Intl",
      from: 73,
      to: 77,
    },
    {
      id: "js-moderno-async",
      order: 8,
      title: "Assincronicidade, Promises & Projetos",
      subtitle: "Event Loop, Promises, async/await, Promise.all, pipelines funcionais, Cache LRU e projeto final",
      from: 78,
      to: 84,
    },
  ],
  "css-avancado": [
    {
      id: "revisao-fundamentos-html-css",
      order: 1,
      title: "Revisão Base: HTML Semântico & CSS Lado a Lado",
      subtitle: "Seletores, cascata/especificidade, Box Model (border-box), display, unidades rem/em/dvh e position com HTML estruturado",
      from: 1,
      to: 6,
    },
    {
      id: "shorthands-compostas",
      order: 2,
      title: "Shorthands & Propriedades Compostas",
      subtitle: "margin/padding (1 a 4 valores + lógicas), border-radius elíptico, box-shadow em camadas e múltiplos backgrounds",
      from: 7,
      to: 10,
    },
    {
      id: "nesting-seletores-cascata",
      order: 3,
      title: "CSS Nesting Nativo, Seletores Modernos & Cascata",
      subtitle: "Aninhamento nativo (&), :has(), :is(), pseudo-elementos criativos, @layer e color-mix()",
      from: 11,
      to: 14,
    },
    {
      id: "transformacoes-3d-recortes",
      order: 4,
      title: "Transformações 2D, 3D & Recortes",
      subtitle: "transform-origin, Card 3D Flip (preserve-3d), profundidade translateZ, clip-path e mask-image",
      from: 15,
      to: 18,
    },
    {
      id: "transicoes-microinteracoes",
      order: 5,
      title: "Transições, Curvas de Tempo & Microinterações",
      subtitle: "cubic-bezier, steps(), performance na GPU, Switch/Floating Label e acordeão 0fr → 1fr",
      from: 19,
      to: 22,
    },
    {
      id: "animacoes-keyframes-scroll",
      order: 6,
      title: "Animações Avançadas com @keyframes & Scroll",
      subtitle: "Shorthand animation completa, stagger com --i, Scroll-Driven Animations e prefers-reduced-motion",
      from: 23,
      to: 26,
    },
    {
      id: "responsividade-moderna-projetos",
      order: 7,
      title: "Responsividade Moderna & Projetos de UI",
      subtitle: "Container Queries (@container), clamp(), borda iluminada com @property e vitrine final",
      from: 27,
      to: 30,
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
      id: "base-processos-ambientes",
      order: 1,
      title: "Módulo 1 — Base: Processos, Portas & Containers",
      subtitle: "Exit codes, stdout vs stderr, pegadinha 127.0.0.1 vs 0.0.0.0, fallback de env, dev/prod e VM vs Container",
      from: 1,
      to: 6,
    },
    {
      id: "ambiente-logs",
      order: 2,
      title: "Módulo 2 — Twelve-Factor, Config & Observabilidade",
      subtitle: "Validação fail-fast de .env, feature flags, logs JSON estruturados, jq e anatomia de Dockerfile",
      from: 7,
      to: 11,
    },
    {
      id: "containers-orquestracao",
      order: 3,
      title: "Módulo 3 — Docker Multi-Stage, Compose & CI",
      subtitle: "Cache de camadas, multi-stage builds, Docker Compose, Semantic Versioning e pipeline de CI",
      from: 12,
      to: 16,
    },
    {
      id: "cicd-deploy",
      order: 4,
      title: "Módulo 4 — Healthchecks, Proxy Reverso & Deploy",
      subtitle: "Liveness vs Readiness, pre-deploy check, Nginx Reverse Proxy, Blue-Green Deploy e prontidão",
      from: 17,
      to: 21,
    },
    {
      id: "kubernetes-observabilidade-sre",
      order: 5,
      title: "Módulo 5 — Kubernetes, Observabilidade & SRE",
      subtitle: "Matrix CI, métricas Prometheus, SIGTERM graceful shutdown, Token Bucket, Canary, K8s e SLO/Error Budget",
      from: 22,
      to: 36,
    },
  ],
  seguranca: [
    {
      id: "mentalidade-cia-entradas",
      order: 1,
      title: "Módulo 1 — Base: Tríade CIA, Allowlist & Auth",
      subtitle: "Tríade CIA, pegadinha de blocklist vs allowlist, encoding vs hash vs cripto, 401 vs 403, enumeração e PII",
      from: 1,
      to: 6,
    },
    {
      id: "fundamentos-appsec",
      order: 2,
      title: "Módulo 2 — Segredos, LGPD & Primeiras Defesas",
      subtitle: "Secret scanning, mascaramento LGPD, DTO seguro, auditoria de .gitignore e defesas iniciais contra SQLi e XSS",
      from: 7,
      to: 12,
    },
    {
      id: "defesa-owasp",
      order: 3,
      title: "Módulo 3 — OWASP, Criptografia & Tokens",
      subtitle: "Path Traversal, Command Injection, SSRF, SHA-256, scrypt + timingSafeEqual, HMAC e validação JWT",
      from: 13,
      to: 19,
    },
    {
      id: "cripto-hardening",
      order: 4,
      title: "Módulo 4 — IDOR, Headers, Forense & Hardening",
      subtitle: "Defesa contra IDOR, Rate Limit, CORS seguro, headers HTTP, forense de access.log, chmod e auditoria Docker",
      from: 20,
      to: 26,
    },
    {
      id: "defesa-avancada-rbac-hardening",
      order: 5,
      title: "Módulo 5 — Defesa Profunda, RBAC, CSP & Incidentes",
      subtitle: "Parameterized queries, CSRF constante, RBAC estrito, CSP headers, Supply Chain SCA e resposta a incidentes",
      from: 27,
      to: 36,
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
    {
      id: "fundamentos-ioc-di",
      order: 1,
      title: "Módulo 1 — Desacoplamento, Contratos & IoC",
      subtitle: "Do acoplamento forte a interfaces, injeção por construtor, container IoC e pegadinha de estado em Singleton",
      from: 1,
      to: 5,
    },
    {
      id: "rest-dtos-validacao",
      order: 2,
      title: "Módulo 2 — REST, DTOs com Records & Validação",
      subtitle: "Request/Response DTOs, mappers, status HTTP semânticos, Bean Validation e @ControllerAdvice",
      from: 6,
      to: 10,
    },
    {
      id: "negocio-bigdecimal-transacoes",
      order: 3,
      title: "Módulo 3 — Negócio, BigDecimal & Transações",
      subtitle: "Precisão financeira, repositórios Optional, exceções de domínio, rollback @Transactional e concorrência @Version",
      from: 11,
      to: 15,
    },
    {
      id: "seguranca-jwt-paginacao",
      order: 4,
      title: "Módulo 4 — Segurança RBAC/JWT & Paginação",
      subtitle: "Hashing de senhas com salt, validação JWT, RBAC anti-IDOR, paginação Page<T> e filtros Specifications",
      from: 16,
      to: 20,
    },
    {
      id: "testes-resiliencia-projeto",
      order: 5,
      title: "Módulo 5 — Testes, Resiliência & API Comercial",
      subtitle: "Testes unitários com Fake Repository, Idempotency-Key, healthcheck/logs e API Comercial completa",
      from: 21,
      to: 24,
    },
  ],
  "react-nextjs": [
    {
      id: "ui-declarativa-componentes",
      order: 1,
      title: "Módulo 1 — UI Declarativa, Props & Pegadinhas",
      subtitle: "UI = f(state), contratos de Props, composição, pegadinha do 0 && <Badge/> e keys estáveis em listas",
      from: 1,
      to: 5,
    },
    {
      id: "estado-imutabilidade-forms",
      order: 2,
      title: "Módulo 2 — Estado Reativo, Imutabilidade & Forms",
      subtitle: "useState, pegadinha do .push() mutável, stale closure prev => prev + 1, estado derivado e formulários",
      from: 6,
      to: 10,
    },
    {
      id: "efeitos-fetch-hooks",
      order: 3,
      title: "Módulo 3 — Efeitos, Dados Assíncronos & Hooks",
      subtitle: "useEffect, cleanup contra memory leaks, 4 estados de fetch, useRef/useMemo e Custom Hooks",
      from: 11,
      to: 15,
    },
    {
      id: "context-nextjs-arquitetura",
      order: 4,
      title: "Módulo 4 — Context & Next.js App Router",
      subtitle: "Context API, layouts e rotas aninhadas, fronteira Server vs Client Components, URL searchParams e Optimistic UI",
      from: 16,
      to: 20,
    },
    {
      id: "projetos-frontend-moderno",
      order: 5,
      title: "Módulo 5 — Projetos Frontend & Dashboard",
      subtitle: "Data Table ordenável/paginada, Checkout Multi-Step, Kanban interativo e Dashboard Administrativo",
      from: 21,
      to: 24,
    },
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
 * Contextos práticos alinhados à nova progressão pedagógica profunda:
 * Primitivos -> Wrappers & Pegadinhas -> Condicionais -> Classes & 4 Pilares POO -> Laços -> Estruturas de Dados -> Moderno.
 */
const JAVA_MODULE_CONTEXT: Array<{ from: number; to: number; ctx: ExercisePracticalContext }> = [
  {
    from: 1,
    to: 14,
    ctx: {
      purpose:
        "Domina os 8 tipos primitivos do Java, faixas de memória, literais (L/f), casting, overflow e Strings antes de avançar na linguagem.",
      realWorld:
        "Cálculos financeiros, sistemas embarcados/alta performance, leitura de protocolos e prevenção de bugs silenciosos de truncamento ou estouro.",
    },
  },
  {
    from: 15,
    to: 24,
    ctx: {
      purpose:
        "Diferencia tipos primitivos na Stack de objetos Wrapper na Heap, dominando autoboxing/unboxing, NullPointerException, Integer Cache (-128..127), String Pool e BigDecimal.",
      realWorld:
        "Evitar quedas em produção por campos nulos vindos do banco de dados (DTOs/JPA), comparações quebradas com == e erros de centavos em pagamentos.",
    },
  },
  {
    from: 25,
    to: 34,
    ctx: {
      purpose:
        "Constrói tomadas de decisão seguras com if/else, operadores lógicos, avaliação de curto-circuito anti-NPE e switch expressions modernas.",
      realWorld:
        "Motores de aprovação de pedidos, cálculo de alíquotas, regras de elegibilidade e máquinas de status comerciais.",
    },
  },
  {
    from: 35,
    to: 50,
    ctx: {
      purpose:
        "Modela sistemas reais criando métodos, construtores e classes do zero aplicando os 4 pilares de POO: Abstração, Encapsulamento, Herança e Polimorfismo.",
      realWorld:
        "Entidades de domínio ricas, meios de pagamento plugáveis via interface, proteção de saldo/estoque e arquitetura limpa em backends corporativos.",
    },
  },
  {
    from: 51,
    to: 60,
    ctx: {
      purpose:
        "Automatiza contagens, séries financeiras, acumuladores e simulações de objetos com for, while, break/continue e StringBuilder.",
      realWorld:
        "Geração de parcelas de financiamento, processamento em lote, conciliação diária e montagem eficiente de relatórios.",
    },
  },
  {
    from: 61,
    to: 74,
    ctx: {
      purpose:
        "Escolhe e manipula a estrutura de dados ideal: arrays fixos, matrizes, ArrayList<T>, HashSet sem duplicatas, HashMap chave-valor e filas/pilhas ArrayDeque.",
      realWorld:
        "Catálogos em memória, índices de busca O(1), agrupamento de vendas por categoria, carrinhos de compras e filas de atendimento.",
    },
  },
  {
    from: 75,
    to: 80,
    ctx: {
      purpose:
        "Torna o software resiliente com tratamento de exceções, exceções de negócio customizadas, enums ricos, datas java.time e Text Blocks.",
      realWorld:
        "Agendamentos com fuso/prazos, fluxos de status auditáveis e tratamento elegante de falhas sem derrubar o servidor.",
    },
  },
  {
    from: 81,
    to: 90,
    ctx: {
      purpose:
        "Aplica os recursos modernos do Java 25 (Records, Lambdas, Streams, Optional e Sealed Pattern Matching) em projetos integradores completos.",
      realWorld:
        "APIs modernas em Java 25 e Spring Boot, pipelines declarativos de análise financeira, validação real de CPF e sistemas ERP.",
    },
  },
];

const JAVA_SPECIFIC_CONTEXT: Partial<Record<number, ExercisePracticalContext>> = {
  1: {
    purpose: "Compreende a estrutura base (`class` e `main`) e as 3 formas de saída (`println`, `print`, `printf`) para inspecionar o programa.",
    realWorld: "Logs de diagnóstico, recibos formatados no console e ponto de entrada de microsserviços Java.",
  },
  8: {
    purpose: "Elimina duas pegadinhas clássicas de iniciantes: divisão inteira `5 / 2` truncando decimais e concatenação `'Total: ' + 10 + 5` virando `'105'`.",
    realWorld: "Cálculo de ticket médio, taxas percentuais e exibição correta de somatórios em relatórios.",
  },
  11: {
    purpose: "Revela o estouro silencioso de 32 bits (`Integer.MAX_VALUE + 1` virando negativo) e como prevenir com `long` ou `Math.addExact`.",
    realWorld: "Contadores de visualizações, IDs de transações globais e valores monetários em centavos.",
  },
  14: {
    purpose: "Mostra por que `0.1 + 0.2` em binário IEEE 754 gera `0.30000000000000004` e apresenta `BigDecimal` com String para valores monetários exatos.",
    realWorld: "Sistemas bancários, e-commerces, cálculo de impostos e fechamento contábil sem erro de centavos.",
  },
  18: {
    purpose: "Demonstra como fazer unboxing automático de um Wrapper `Integer` nulo dispara `NullPointerException` em contas aparentemente inocentes.",
    realWorld: "Campos opcionais vindos de JSON ou colunas `NULL` do banco mapeadas em entidades JPA.",
  },
  20: {
    purpose: "Desvenda o *Integer Cache* (`-128` a `127`): por que `100 == 100` em `Integer` dá `true`, mas `128 == 128` dá `false`!",
    realWorld: "Comparação segura de IDs de pedidos, códigos de clientes e valores numéricos em DTOs usando `.equals()`.",
  },
  21: {
    purpose: "Explica o *String Pool* da JVM e o idioma defensivo `\"ADMIN\".equals(perfil)` que nunca falha mesmo se a variável for `null`.",
    realWorld: "Checagem de permissões, status de pagamento e leitura de parâmetros externos.",
  },
  37: {
    purpose: "Ensina a projetar sua primeira classe do zero com atributos e instanciar múltiplos objetos independentes na memória Heap com `new`.",
    realWorld: "Modelagem de produtos, clientes e pedidos em qualquer aplicação orientada a objetos.",
  },
  40: {
    purpose: "Aplica o 1º Pilar de POO (Abstração): extrair do mundo real apenas os dados e operações essenciais para o domínio do sistema.",
    realWorld: "Modelar uma conta bancária real com foco em operações seguras de depósito, saque e extrato.",
  },
  42: {
    purpose: "Aplica o 2º Pilar de POO (Encapsulamento): blindar invariantes de negócio impedindo saldo negativo ou estado inconsistente.",
    realWorld: "Entidades de domínio ricas (DDD) onde o próprio objeto recusa transições ilegais.",
  },
  46: {
    purpose: "Aplica o 3º Pilar de POO (Herança): reaproveitar estrutura e especializar comportamento com `extends` e `super`.",
    realWorld: "Hierarquias de colaboradores, tipos de contas ou documentos fiscais com base comum.",
  },
  47: {
    purpose: "Aplica o 4º Pilar de POO (Polimorfismo): tratar diferentes implementações de forma uniforme despachando o método certo em tempo de execução.",
    realWorld: "Cálculo de frete (PAC, Sedex, Retirada) ou gateways de pagamento sem cadeias gigantes de `if/else`.",
  },
};

const JS_MODULE_CONTEXT: Array<{ from: number; to: number; ctx: ExercisePracticalContext }> = [
  {
    from: 1,
    to: 12,
    ctx: {
      purpose: "Domina `const`/`let`, os 7 tipos primitivos do JavaScript (`number`, `bigint`, `string`, `boolean`, `undefined`, `null`, `symbol`) e conversões explícitas.",
      realWorld: "Base de todo código Node.js, React e TypeScript moderno sem variáveis vazando escopo.",
    },
  },
  {
    from: 13,
    to: 22,
    ctx: {
      purpose: "Desvenda coerção implícita, auto-boxing de Wrappers (`new Boolean(false)`), `typeof null`, `==` vs `===`, truthy/falsy e `NaN`.",
      realWorld: "Prevenção de bugs críticos ao validar formulários, query params HTTP e payloads JSON dinâmicos.",
    },
  },
  {
    from: 23,
    to: 32,
    ctx: {
      purpose: "Controla decisões com curto-circuito, corrigindo a armadilha do `0` falso no `||` através de Nullish Coalescing (`??`) e Optional Chaining (`?.`).",
      realWorld: "Leitura segura de respostas de APIs com campos opcionais e configuração de preços/quantidades zeradas.",
    },
  },
  {
    from: 33,
    to: 48,
    ctx: {
      purpose: "Constrói funções puras, Closures, objetos literais e classes ES2022+ aplicando Abstração, Encapsulamento (`#privado`), Herança e Polimorfismo.",
      realWorld: "Serviços de negócio em Node.js, SDKs, fábricas com estado encapsulado e modelos de domínio.",
    },
  },
  {
    from: 49,
    to: 58,
    ctx: {
      purpose: "Domina iterações clássicas e modernas (`for...of` vs armadilha do `for...in`, `Object.entries`) sobre listas e instâncias de classes.",
      realWorld: "Processamento de lotes, relatórios financeiros e transformação de dicionários JSON.",
    },
  },
  {
    from: 59,
    to: 72,
    ctx: {
      purpose: "Manipula estruturas de dados com imutabilidade (`slice` vs `splice`, `map`, `filter`, `reduce`, `toSorted`, `Set` e `Map`).",
      realWorld: "Transformação declarativa de estados no React/Next.js, deduplicação rápida e indexação em memória.",
    },
  },
  {
    from: 73,
    to: 77,
    ctx: {
      purpose: "Aplica tratamento estruturado de erros, classes `Error` customizadas, parsing seguro de JSON, `Object.freeze` e internacionalização `Intl`.",
      realWorld: "Resiliência contra JSON malformado e exibição profissional de moedas e datas.",
    },
  },
  {
    from: 78,
    to: 84,
    ctx: {
      purpose: "Domina Event Loop, Promises, `async/await`, concorrência com `Promise.all`, Cache LRU e arquitetura de regras assíncronas.",
      realWorld: "Integrações paralelas com APIs externas, bancos de dados e serviços de alta vazão em Node.js.",
    },
  },
];

const EXTRA_TRACK_MODULE_CONTEXT: Partial<
  Record<TrackSlug, Array<{ from: number; to: number; ctx: ExercisePracticalContext }>>
> = {
  "spring-boot": [
    {
      from: 1,
      to: 5,
      ctx: {
        purpose: "Desacopla regras de negócio de detalhes de infraestrutura usando interfaces, injeção via construtor e beans stateless.",
        realWorld: "Arquitetura testável em microsserviços Spring Boot sem vazamento de estado entre requisições concorrentes.",
      },
    },
    {
      from: 6,
      to: 10,
      ctx: {
        purpose: "Protege contratos de API com DTOs em Records, status HTTP semânticos, Bean Validation e tratamento global estilo @ControllerAdvice.",
        realWorld: "Endpoints REST corporativos que nunca expõem entidades internas nem stack traces ao cliente.",
      },
    },
    {
      from: 11,
      to: 15,
      ctx: {
        purpose: "Garante exatidão financeira com BigDecimal, atomicidade transacional (@Transactional) e controle de concorrência otimista (@Version).",
        realWorld: "Sistemas de pedidos, pagamentos e abatimento de estoque sob alto tráfego simultâneo.",
      },
    },
    {
      from: 16,
      to: 20,
      ctx: {
        purpose: "Implementa segurança em camadas (hashing com salt, validação JWT, RBAC anti-IDOR), paginação e filtros dinâmicos.",
        realWorld: "APIs multi-usuário protegidas e listagens performáticas em catálogos com milhões de registros.",
      },
    },
    {
      from: 21,
      to: 24,
      ctx: {
        purpose: "Consolida testes unitários rápidos com Fake Repository, chaves de idempotência, observabilidade e API comercial completa.",
        realWorld: "Prevenção de cobrança duplicada no checkout e deploy seguro sustentado por suíte automatizada.",
      },
    },
  ],
  "react-nextjs": [
    {
      from: 1,
      to: 5,
      ctx: {
        purpose: "Constrói a mentalidade declarativa (`UI = f(state)`), contratos tipados de Props, composição e prevenção dos bugs `0 &&` e `key={index}`.",
        realWorld: "Design Systems reutilizáveis e listas dinâmicas sem perda de foco ou estado em produção.",
      },
    },
    {
      from: 6,
      to: 10,
      ctx: {
        purpose: "Domina `useState`, atualizações imutáveis, prevenção de stale closures (`prev => prev + 1`), estado derivado e formulários acessíveis.",
        realWorld: "Carrinhos interativos, filtros combinados e cadastros validados em aplicações React.",
      },
    },
    {
      from: 11,
      to: 15,
      ctx: {
        purpose: "Sincroniza efeitos colaterais com cleanup seguro, 4 estados de busca assíncrona, `useRef`/`useMemo` e Custom Hooks.",
        realWorld: "Consumo de APIs sem race conditions, busca com debounce e persistência reutilizável.",
      },
    },
    {
      from: 16,
      to: 20,
      ctx: {
        purpose: "Aplica Context API e os pilares do Next.js App Router: layouts aninhados, Server vs Client Components, URL searchParams e Optimistic UI.",
        realWorld: "Aplicações full-stack rápidas, links de busca compartilháveis e interações instantâneas.",
      },
    },
    {
      from: 21,
      to: 24,
      ctx: {
        purpose: "Integra estado, efeitos, roteamento e acessibilidade em componentes ricos de mercado (Data Table, Multi-Step, Kanban e Dashboard).",
        realWorld: "Painéis administrativos SaaS, CRMs e plataformas de gestão prontas para portfólio.",
      },
    },
  ],
  devops: [
    {
      from: 1,
      to: 6,
      ctx: {
        purpose: "Constrói a base de execução em servidores: exit codes, stdout vs stderr, binding `0.0.0.0` vs `127.0.0.1`, variáveis de ambiente e isolamento de containers.",
        realWorld: "Diagnosticar por que um container subiu mas não responde tráfego externo ou por que um pipeline quebrou.",
      },
    },
    {
      from: 7,
      to: 36,
      ctx: {
        purpose: "Evolui de 12-Factor e Docker multi-stage até CI/CD, Nginx, Blue-Green/Canary, Kubernetes, Prometheus e SLOs de SRE.",
        realWorld: "Automação de entrega contínua, observabilidade e alta disponibilidade em nuvem.",
      },
    },
  ],
  seguranca: [
    {
      from: 1,
      to: 6,
      ctx: {
        purpose: "Estabelece a mentalidade defensiva: Tríade CIA, validação allowlist (vs armadilha de blocklist), encoding vs hash vs cripto, 401 vs 403 e proteção contra enumeração.",
        realWorld: "Arquitetar fluxos de login, cadastro e entrada de dados sem brechas elementares de design.",
      },
    },
    {
      from: 7,
      to: 36,
      ctx: {
        purpose: "Aplica defesas práticas contra vazamento de secrets, LGPD, OWASP Top 10 (SQLi, XSS, SSRF, CSRF, IDOR), JWT, RBAC, CSP e resposta a incidentes.",
        realWorld: "Blindagem de aplicações web/APIs corporativas, auditoria de repositórios e atuação Blue Team.",
      },
    },
  ],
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
    return (
      JAVA_SPECIFIC_CONTEXT[exerciseNumber] ??
      JAVA_MODULE_CONTEXT.find((m) => exerciseNumber >= m.from && exerciseNumber <= m.to)?.ctx ??
      null
    );
  }
  if (trackSlug === "js") {
    return (
      JS_MODULE_CONTEXT.find((m) => exerciseNumber >= m.from && exerciseNumber <= m.to)?.ctx ??
      null
    );
  }
  if (trackSlug === "html-css") {
    return HTML_CSS_CONTEXT[exerciseNumber] ?? null;
  }
  if (trackSlug === "web") {
    return WEB_CONTEXT[exerciseNumber] ?? null;
  }
  const extraRanges = EXTRA_TRACK_MODULE_CONTEXT[trackSlug];
  if (extraRanges) {
    return extraRanges.find((m) => exerciseNumber >= m.from && exerciseNumber <= m.to)?.ctx ?? null;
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
    level: "Iniciante ao Avançado (Base Profunda)",
    prerequisites: "Nenhum — começa do zero absoluto, sem atropelar fundamentos",
    headline: "Construa base inabalável em Java 25: os 8 primitivos, Wrappers e pegadinhas, os 4 pilares de POO, laços, coleções e APIs modernas.",
    learnings: [
      "Os 8 tipos primitivos completos (byte, short, int, long, float, double, char, boolean), casting, overflow e Strings",
      "Wrappers vs Primitivos, Stack vs Heap, Autoboxing/Unboxing, NullPointerException, Integer Cache (-128..127) e BigDecimal",
      "Condicionais, curto-circuito, métodos e criação de classes do zero com Abstração, Encapsulamento, Herança e Polimorfismo",
      "Laços de repetição (for, while, break/continue) seguidos de Arrays, Matrizes, ArrayList, HashSet, HashMap e ArrayDeque",
      "Exceções customizadas, Enums ricos, Datas java.time, Records, Optional, Streams e Pattern Matching do Java 25",
    ],
    realWorldSummary:
      "Prepara você sem lacunas de fundamento para atuar em backends Spring Boot, sistemas financeiros e entrevistas técnicas exigentes.",
  },
  js: {
    level: "Iniciante ao Avançado (Base Profunda)",
    prerequisites: "Nenhum — começa do zero absoluto",
    headline: "Domine JavaScript moderno (Node.js) em 84 exercícios: primitivos, coerção e pegadinhas, 4 pilares de POO, coleções e async/await.",
    learnings: [
      "Os 7 tipos primitivos (number, bigint, string, boolean, undefined, null, symbol) e declaração segura com const/let",
      "Coerção implícita, auto-boxing vs new Boolean(false), typeof null, == vs ===, truthy/falsy e NaN",
      "Condicionais, curto-circuito, Nullish Coalescing (??), Optional Chaining (?.) e Closures",
      "Classes modernas e os 4 pilares de POO (Abstração, Encapsulamento real com #privado, Herança e Polimorfismo)",
      "Laços, imutabilidade, Arrays (map/filter/reduce/toSorted), Set, Map, Event Loop, Promises e async/await",
    ],
    realWorldSummary:
      "Base completa e sem vícios para construir tanto frontends em React/Next.js quanto APIs e automações em Node.js.",
  },
  "css-avancado": {
    level: "Intermediário / Avançado",
    prerequisites: "Fundamentos de HTML5 & CSS3 (Box Model, Flexbox e Grid)",
    headline: "Da revisão sólida de HTML + CSS lado a lado até shorthands multi-valor, CSS Nesting, :has(), 3D, animações 60fps e Container Queries.",
    learnings: [
      "Revisão prática de HTML semântico + CSS lado a lado: seletores, especificidade, Box Model (border-box), display, unidades (rem/em/dvh) e position",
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
    level: "Iniciante em Infra ao Intermediário",
    prerequisites: "Noções básicas de lógica e terminal",
    headline: "Comece entendendo processos, portas, exit codes e containers até chegar em Docker, CI/CD, Kubernetes e SRE.",
    learnings: [
      "Fundamentos de execução: exit codes, stdout vs stderr, pegadinha 127.0.0.1 vs 0.0.0.0 e isolamento VM vs Container",
      "Gestão de variáveis de ambiente (.env), fallback local seguro e validação fail-fast Twelve-Factor",
      "Boas práticas de Dockerfile multi-stage, cache de camadas, Docker Compose e Nginx Reverse Proxy",
      "Pipelines de CI/CD, Healthchecks (Liveness vs Readiness) e entregas Blue-Green / Canary com Rollback",
      "Manifests Kubernetes, métricas Prometheus, Graceful Shutdown (SIGTERM) e cálculo de SLO/Error Budget",
    ],
    realWorldSummary:
      "Prepara você passo a passo para empacotar, publicar, monitorar e sustentar aplicações em produção sem mistério.",
  },
  seguranca: {
    level: "Iniciante em AppSec ao Intermediário",
    prerequisites: "Noções básicas de Web/JavaScript e terminal",
    headline: "Construa mentalidade defensiva desde a Tríade CIA e Allowlists até proteção OWASP Top 10, JWT, RBAC e Forense.",
    learnings: [
      "Base de AppSec: Tríade CIA, por que allowlist vence blocklist, encoding vs hashing vs criptografia e 401 vs 403",
      "Prevenção contra enumeração de usuários, vazamento de stack trace, Secret Scanning e mascaramento LGPD (PII)",
      "Defesa prática contra SQL Injection, XSS, Path Traversal, Command Injection, SSRF, CSRF e IDOR",
      "Senhas com Salt + scrypt, timingSafeEqual, HMAC-SHA256 e validação estrita de tokens JWT",
      "Headers HTTP/CSP, CORS por allowlist, rate limiting anti-brute-force, forense de logs e resposta a incidentes",
    ],
    realWorldSummary:
      "Habilidades críticas para escrever e auditar código resistente a vulnerabilidades reais desde o primeiro commit.",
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
    level: "Especialização Backend (24 Exercícios Graduais)",
    prerequisites: "Java 25, HTTP & APIs e PostgreSQL",
    headline: "Domine a arquitetura do Spring Boot por baixo dos panos: desacoplamento, IoC/DI, DTOs, transações, concorrência, RBAC e testes.",
    learnings: [
      "Desacoplamento por interfaces, Injeção via Construtor, Container IoC e perigo de estado mutável em Beans Singleton",
      "DTOs imutáveis com Records, Status HTTP semânticos, Bean Validation e tratamento global (@ControllerAdvice / ProblemDetail)",
      "Precisão com BigDecimal, repositórios Optional, rollback @Transactional e Optimistic Locking (@Version) contra race conditions",
      "Segurança com Salt/Hash, validação JWT, RBAC anti-IDOR, paginação Page<T> e filtros dinâmicos (Specifications)",
      "Testes unitários rápidos com Fake Repository, Idempotency-Key em pagamentos, observabilidade e API Comercial completa",
    ],
    realWorldSummary: "Stack Java corporativa mais demandada do mercado, ensinada passo a passo sem caixas-pretas mágicas.",
  },
  "react-nextjs": {
    level: "Especialização Frontend (24 Exercícios Práticos)",
    prerequisites: "HTML5 & CSS3, JavaScript e Web Completo",
    headline: "Da UI declarativa (`UI = f(state)`) ao Next.js App Router: Props, imutabilidade, Hooks, pegadinhas reais e dashboards.",
    learnings: [
      "Transição do DOM imperativo para componentes declarativos puros, composição e armadilhas de `0 &&` e `key={index}`",
      "Estado reativo imutável, prevenção de stale closures (`prev => prev + 1`), estado derivado e formulários acessíveis",
      "Ciclo de vida de efeitos (`useEffect`), cleanup contra vazamentos, 4 estados assíncronos e Custom Hooks",
      "Context API, layouts aninhados no App Router, fronteira Server vs Client Components, URL searchParams e Optimistic UI",
      "Projetos completos: Data Table ordenável/paginada, Checkout Multi-Step, Kanban e Dashboard Administrativo",
    ],
    realWorldSummary: "Principal stack de mercado para interfaces web reativas, acessíveis e de alta performance.",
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
