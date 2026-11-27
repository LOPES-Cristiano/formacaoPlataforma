"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { TRACK_TOTALS } from "@/lib/gamification";
import {
  CAREER_PATHS,
  getSavedCareer,
  saveCareer,
  type CareerPathId,
} from "@/lib/careers";
import { TRACKS, type TrackSlug } from "@/lib/track-meta";
import { BenchFigure } from "@/components/iso/BenchFigure";
import { IsoTower } from "@/components/iso/IsoTower";
import {
  BOUNCY,
  BZ,
  makeScene,
  sinkTo,
  type CalloutDef,
  type Group,
  type PartDef,
  type Scene,
} from "@/components/iso/kit/scene";
import { TrackBrandIcon, getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import s from "@/components/iso/IsoHome.module.css";

/* ============================================================================
   17 ETAPAS PEDAGÓGICAS REAIS (603 EXERCÍCIOS TOTAIS VIA TRACK_TOTALS)
   ============================================================================ */

type ArchLayer = "Base" | "Frontend" | "API" | "Banco" | "Deploy";

interface RoadmapStageDef {
  slug: TrackSlug;
  shortTitle: string;
  hours: number;
  layer: ArchLayer;
  summary: string;
  skills: string[];
}

const ORDERED_STAGES: RoadmapStageDef[] = [
  {
    slug: "introducao",
    shortTitle: "Introdução à Tecnologia (Etapa 0)",
    hours: 10,
    layer: "Base",
    summary:
      "Do zero absoluto sem código: entenda hardware, memória, redes, internet, cliente-servidor e pensamento algorítmico.",
    skills: ["Computadores & RAM", "Internet & DNS", "Cliente vs Servidor", "Algoritmos", "Sem código"],
  },
  {
    slug: "git-github",
    shortTitle: "Git & GitHub Profissional",
    hours: 10,
    layer: "Base",
    summary:
      "Versionamento em equipe na prática: commits atômicos, branches, merge, resolução de conflitos, Pull Requests, stash e releases.",
    skills: ["Commits & Log", "Branches & Merge", "Conflitos", "Pull Requests", "Stash & Revert"],
  },
  {
    slug: "html-css",
    shortTitle: "Fundamentos Visuais (HTML5 & CSS3)",
    hours: 18,
    layer: "Frontend",
    summary:
      "Estruture e estilize interfaces acessíveis e responsivas com HTML5 semântico, Box Model, Flexbox, CSS Grid e variáveis.",
    skills: ["HTML5 Semântico", "Box Model", "Flexbox", "CSS Grid", "Responsividade"],
  },
  {
    slug: "css-avancado",
    shortTitle: "CSS Avançado, UI & Animações",
    hours: 16,
    layer: "Frontend",
    summary:
      "Domine shorthands multi-valor, CSS Nesting, seletor :has(), sombras realistas, transformações 3D, @keyframes e Container Queries.",
    skills: ["CSS Nesting & :has()", "Sombras em Camadas", "Transform 3D", "@container", "Motion 60fps"],
  },
  {
    slug: "js",
    shortTitle: "Lógica & JavaScript Moderno (Node.js)",
    hours: 38,
    layer: "Frontend",
    summary:
      "Dos 7 tipos primitivos e coerção até closures, POO, laços, Arrays/Map/Set (`map`, `filter`, `reduce`) e programação assíncrona.",
    skills: ["Tipos & Coerção", "Funções & Closures", "Arrays & Objetos", "POO Moderna", "Async / Await"],
  },
  {
    slug: "web",
    shortTitle: "Aplicações Web Interativas (DOM & APIs)",
    hours: 22,
    layer: "Frontend",
    summary:
      "Conecte HTML, CSS e JS manipulando o DOM, eventos, validação de formulários, `localStorage`, Fetch API e mini-apps completos.",
    skills: ["Manipulação DOM", "Eventos & Forms", "LocalStorage", "Fetch API", "SPA & Mini-Apps"],
  },
  {
    slug: "http-apis",
    shortTitle: "HTTP, REST & Contratos de API",
    hours: 10,
    layer: "API",
    summary:
      "Domine verbos HTTP, status codes, headers, paginação, autenticação Bearer/JWT, CORS, idempotência e documentação OpenAPI.",
    skills: ["GET/POST/PUT/DELETE", "Status Codes", "Headers & CORS", "Auth Bearer/JWT", "OpenAPI"],
  },
  {
    slug: "react-nextjs",
    shortTitle: "Frontend Moderno (React & Next.js)",
    hours: 28,
    layer: "Frontend",
    summary:
      "Construa interfaces escaláveis com TypeScript, componentes declarativos, imutabilidade, Hooks, Context e Next.js App Router.",
    skills: ["TypeScript & JSX", "Props & Estado", "Hooks & Context", "Server vs Client", "App Router"],
  },
  {
    slug: "java",
    shortTitle: "Engenharia Backend & POO (Java 25)",
    hours: 46,
    layer: "API",
    summary:
      "Tipagem estática forte, Stack vs Heap, Wrappers, BigDecimal, os 4 pilares de POO, coleções, Streams, Records e tratamento de exceções.",
    skills: ["JDK 25 & Memória", "4 Pilares POO", "Collections & Map", "Records & Streams", "BigDecimal"],
  },
  {
    slug: "postgresql",
    shortTitle: "PostgreSQL (SQL Avançado & JSONB)",
    hours: 26,
    layer: "Banco",
    summary:
      "Consultas analíticas modernas com CTEs (`WITH`), Window Functions, JSONB + índices GIN, Full-Text Search, MVCC e `EXPLAIN ANALYZE`.",
    skills: ["CTEs & Window Fn", "JSONB & GIN", "ON CONFLICT", "Transações MVCC", "EXPLAIN ANALYZE"],
  },
  {
    slug: "mysql",
    shortTitle: "MySQL (Modelagem Relacional & SQL)",
    hours: 24,
    layer: "Banco",
    summary:
      "Modelagem normalizada, chaves estrangeiras, `SELECT`, `JOIN`s multi-tabela, `GROUP BY`/`HAVING`, índices compostos, views e procedures.",
    skills: ["DDL & Chaves FK", "INNER/LEFT JOIN", "GROUP BY & HAVING", "Índices Compostos", "Views & Triggers"],
  },
  {
    slug: "oracle",
    shortTitle: "Oracle SQL & PL/SQL Corporativo",
    hours: 26,
    layer: "Banco",
    summary:
      "Ambientes corporativos de missão crítica: `DUAL`, `NVL`, `SYSDATE`, funções analíticas, `SEQUENCE`, `MERGE INTO`, cursores e blocos PL/SQL.",
    skills: ["DUAL & NVL", "DENSE_RANK & LISTAGG", "Sequences & MERGE", "Blocos PL/SQL", "Cursores & Packages"],
  },
  {
    slug: "spring-boot",
    shortTitle: "Backend Java & Spring Boot",
    hours: 30,
    layer: "API",
    summary:
      "Arquitetura de APIs corporativas: IoC/DI, DTOs com Records, Bean Validation, `@RestControllerAdvice`, transações ACID, RBAC/JWT e testes.",
    skills: ["IoC & Injeção DI", "REST & Records DTO", "Bean Validation", "@Transactional", "RBAC & Testes"],
  },
  {
    slug: "linux-terminal",
    shortTitle: "Linux & Terminal (Bash)",
    hours: 18,
    layer: "Deploy",
    summary:
      "Produtividade e automação no servidor: navegação, pipes, `grep`, `sed`, `awk`, permissões octais (`chmod`), processos e Shell Script.",
    skills: ["Pipes & Redireção", "grep / sed / awk", "Permissões chmod", "Processos & Logs", "Shell Script"],
  },
  {
    slug: "devops",
    shortTitle: "DevOps, Containers & Cloud",
    hours: 22,
    layer: "Deploy",
    summary:
      "Leve sistemas à produção com Docker multi-stage, Docker Compose, pipelines CI/CD, Kubernetes, observabilidade, métricas, SLOs e Canary.",
    skills: ["Docker Multi-Stage", "CI/CD Pipelines", "Kubernetes", "Logs & Métricas", "Blue-Green & Canary"],
  },
  {
    slug: "seguranca",
    shortTitle: "Segurança & AppSec (DevSecOps)",
    hours: 20,
    layer: "Deploy",
    summary:
      "Proteja código e dados em produção: LGPD, OWASP Top 10 (SQLi, XSS, CSRF, SSRF), hashing seguro, HMAC/JWT, RBAC, rate limiting e forense.",
    skills: ["OWASP Top 10", "LGPD & Secrets", "Hashing & JWT", "RBAC & CSP", "Forense & Hardening"],
  },
  {
    slug: "system-design",
    shortTitle: "System Design & Arquitetura Escalável",
    hours: 12,
    layer: "Deploy",
    summary:
      "Projete arquiteturas para milhões de usuários: estimativas de capacidade, Load Balancing, Cache-Aside, CDN, Sharding, Filas e Circuit Breaker.",
    skills: ["Load Balancing", "Cache-Aside & CDN", "Sharding & Hashing", "Filas Assíncronas", "Circuit Breaker"],
  },
];

const STAGE_BY_SLUG = new Map(ORDERED_STAGES.map((st) => [st.slug, st]));
const TRACK_META_BY_SLUG = new Map(TRACKS.map((t) => [t.slug, t]));

/* ============================================================================
   7 ROTAS DE CARREIRA (INTEGRADAS A CAREER_PATHS + INICIANTE DO ZERO)
   ============================================================================ */

type RoadmapRouteId = CareerPathId | "iniciante";

interface RoadmapRoute {
  id: RoadmapRouteId;
  shortLabel: string;
  title: string;
  subtitle: string;
  targetRole: string;
  estimatedHours: number;
  badge: string;
  benchStep: number;
  flowLabel: string;
  trackSlugs: TrackSlug[];
}

function buildRoadmapRoutes(): RoadmapRoute[] {
  const byId = new Map(CAREER_PATHS.map((c) => [c.id, c]));
  const todas = byId.get("todas")!;
  const front = byId.get("front-end")!;
  const back = byId.get("back-end")!;
  const full = byId.get("full-stack")!;
  const dados = byId.get("dados-sql")!;
  const ops = byId.get("devsecops")!;

  return [
    {
      id: "todas",
      shortLabel: "Jornada Completa",
      title: "Jornada Completa (17 Trilhas)",
      subtitle: todas.subtitle,
      targetRole: todas.targetRole,
      estimatedHours: todas.estimatedHours,
      badge: "17 trilhas · 603 ex",
      benchStep: 0,
      flowLabel: "Base → Frontend → API → Banco → Deploy",
      trackSlugs: ORDERED_STAGES.map((st) => st.slug),
    },
    {
      id: "iniciante",
      shortLabel: "Iniciante do Zero",
      title: "Iniciante do Zero Absoluto",
      subtitle:
        "Nunca programou? Comece sem código na Etapa 0, domine Git e construa suas primeiras páginas, algoritmos em JS e requisições HTTP.",
      targetRole: "Base Sólida & Primeiros Projetos",
      estimatedHours: 96,
      badge: "6 trilhas · rampa suave",
      benchStep: 1,
      flowLabel: "Etapa 0 + Git → HTML/CSS & JS → Web & HTTP",
      trackSlugs: ["introducao", "git-github", "html-css", "js", "web", "http-apis"],
    },
    {
      id: "front-end",
      shortLabel: "Frontend React & Next.js",
      title: front.title,
      subtitle: front.subtitle,
      targetRole: front.targetRole,
      estimatedHours: front.estimatedHours,
      badge: front.badge,
      benchStep: 2,
      flowLabel: "Git → HTML/CSS Avançado → JS/DOM → HTTP → React & Next.js",
      trackSlugs: front.trackSlugs,
    },
    {
      id: "back-end",
      shortLabel: "Backend Java & Spring",
      title: back.title,
      subtitle: back.subtitle,
      targetRole: back.targetRole,
      estimatedHours: back.estimatedHours,
      badge: back.badge,
      benchStep: 3,
      flowLabel: "Java 25 + Git → HTTP & PostgreSQL → Spring Boot → Cloud & Escala",
      trackSlugs: back.trackSlugs,
    },
    {
      id: "full-stack",
      shortLabel: "Full-Stack",
      title: full.title,
      subtitle: full.subtitle,
      targetRole: full.targetRole,
      estimatedHours: full.estimatedHours,
      badge: full.badge,
      benchStep: 4,
      flowLabel: "Frontend React/Next → API Spring Boot → PostgreSQL → Deploy",
      trackSlugs: full.trackSlugs,
    },
    {
      id: "dados-sql",
      shortLabel: "Dados & SQL",
      title: dados.title,
      subtitle: dados.subtitle,
      targetRole: dados.targetRole,
      estimatedHours: dados.estimatedHours,
      badge: dados.badge,
      benchStep: 5,
      flowLabel: "MySQL → PostgreSQL (JSONB/CTEs) → Oracle PL/SQL → Automação Bash",
      trackSlugs: dados.trackSlugs,
    },
    {
      id: "devsecops",
      shortLabel: "DevOps, Cloud & AppSec",
      title: "DevOps, Cloud & AppSec",
      subtitle: ops.subtitle,
      targetRole: ops.targetRole,
      estimatedHours: ops.estimatedHours,
      badge: ops.badge,
      benchStep: 6,
      flowLabel: "Linux & Bash → Automação JS → Docker/K8s/CI-CD → AppSec OWASP",
      trackSlugs: ops.trackSlugs,
    },
  ];
}

/* ============================================================================
   CENA ISOMÉTRICA DAS ARQUITETURAS DE CARREIRA (7 PASSOS: 0..6)
   Frontend -> API -> Banco -> Deploy (+ Base Zero/Git)
   ============================================================================ */

const OPS_LAMPS: Array<[number, number]> = [
  [218, 44],
  [254, 44],
  [218, 84],
  [254, 84],
];

const ROADMAP_PARTS: PartDef[] = [
  // Base / Etapa 0 & Git (frente-esquerda: x 22..76, y 132..184)
  {
    id: "base-dock",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    ariaLabel: "Base: Etapa 0 & Git",
    enter: () => ({ h: 0 }),
  },
  {
    id: "base-cart",
    kind: "slab",
    tone: "ok",
    r: 2.5,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "ZERO",
    labelSize: 7,
    spring: BOUNCY,
    ariaLabel: "Rota Iniciante do Zero",
    enter: sinkTo(BZ),
  },

  // Estação Frontend & UI (topo-esquerda: x 22..94, y 32..106)
  {
    id: "fe-body",
    kind: "slab",
    tone: "ink",
    r: 6,
    bevel: 1.0,
    ariaLabel: "Rota Frontend React & Next.js",
    enter: () => ({ h: 0 }),
  },
  {
    id: "fe-screen",
    kind: "slab",
    tone: "screen",
    r: 2.5,
    steps: 4,
    label: "UI",
    labelSize: 8.5,
    ariaLabel: "Rota Frontend React & Next.js",
    enter: sinkTo(BZ),
  },
  {
    id: "fe-ui0",
    kind: "slab",
    tone: "brand",
    r: 1.2,
    steps: 2,
    enter: () => ({ w: 0 }),
    bias: 2,
  },
  {
    id: "fe-ui1",
    kind: "slab",
    tone: "ok",
    r: 1.2,
    steps: 2,
    enter: () => ({ w: 0 }),
    bias: 2,
  },

  // Estação API & Backend (centro: x 114..180, y 42..106)
  {
    id: "api-riser",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.7,
    enter: () => ({ h: 0 }),
  },
  {
    id: "api-body",
    kind: "slab",
    tone: "brand",
    r: 5,
    steps: 4,
    bevel: 0.9,
    hatch: true,
    label: "API",
    labelSize: 9,
    dots: { cols: 3, rows: 1, gap: 12, glow: true },
    ariaLabel: "Rota Backend Java & Spring",
    enter: sinkTo(BZ),
  },
  {
    id: "api-led",
    kind: "cyl",
    tone: "ok",
    steps: 20,
    glow: true,
    enter: sinkTo(BZ),
  },

  // Estação Banco de Dados & SQL (centro-frente: x 118..176, y 126..184)
  {
    id: "db-riser",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.7,
    enter: () => ({ h: 0 }),
  },
  ...[0, 1, 2].map(
    (k): PartDef => ({
      id: `db-disk${k}`,
      kind: "cyl",
      tone: k === 2 ? "brand" : "mid",
      steps: 36,
      bevel: 0.8,
      knurl: 24,
      hatch: k === 1,
      label: k === 2 ? "SQL" : undefined,
      labelSize: 9,
      ariaLabel: "Rota Dados & SQL",
      enter: sinkTo(BZ),
    }),
  ),
  {
    id: "db-led",
    kind: "cyl",
    tone: "ok",
    steps: 20,
    glow: true,
    enter: sinkTo(BZ),
  },

  // Estação Deploy, DevOps & AppSec (direita: x 204..276, y 30..110)
  {
    id: "ops-riser",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.7,
    enter: () => ({ h: 0 }),
  },
  {
    id: "ops-rack",
    kind: "slab",
    tone: "mid",
    r: 6,
    bevel: 1.1,
    label: "OPS",
    labelSize: 8.5,
    ariaLabel: "Rota DevOps, Cloud & AppSec",
    enter: () => ({ h: 0 }),
  },
  {
    id: "ops-shield",
    kind: "slab",
    tone: "ok",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    ariaLabel: "Rota DevOps, Cloud & AppSec",
    enter: sinkTo(BZ),
  },
  ...OPS_LAMPS.map(
    (_, k): PartDef => ({
      id: `ops-lamp${k}`,
      kind: "cyl",
      tone: "base",
      steps: 22,
      bevel: 0.4,
      knurl: 12,
      glow: true,
      ariaLabel: "Rota DevOps, Cloud & AppSec",
      enter: sinkTo(BZ),
    }),
  ),
];

interface ArchRecipe {
  zero: { on: boolean; lift?: number };
  fe: { on: boolean; tall?: boolean };
  api: { on: boolean; riser: number; h: number };
  db: { on: boolean; riser: number; diskH: number };
  ops: { on: boolean; riser: number; h: number; shield: boolean };
}

function poseFromRecipe(r: ArchRecipe): Group {
  const g: Group = {};

  // Base Zero/Git
  const baseH = r.zero.on ? 8 : 4;
  g["base-dock"] = { x: 22, y: 132, w: 54, d: 52, z: BZ, h: baseH };
  if (r.zero.on) {
    g["base-cart"] = {
      x: 32,
      y: 142,
      w: 34,
      d: 32,
      z: BZ + baseH + (r.zero.lift ?? 0),
      h: 18,
    };
  } else {
    g["base-cart"] = { x: 32, y: 142, w: 34, d: 32, z: BZ + baseH, h: 6, o: 0.45 };
  }

  // Frontend
  const feH = r.fe.on ? (r.fe.tall ? 26 : 18) : 8;
  g["fe-body"] = { x: 22, y: 32, w: 72, d: 74, z: BZ, h: feH, o: r.fe.on ? 1 : 0.45 };
  g["fe-screen"] = {
    x: 30,
    y: 40,
    w: 56,
    d: 58,
    z: BZ + feH,
    h: 1.2,
    o: r.fe.on ? 1 : 0.45,
  };
  if (r.fe.on) {
    g["fe-ui0"] = { x: 36, y: 48, w: 42, d: 8, z: BZ + feH + 1.2, h: 1.6 };
    g["fe-ui1"] = { x: 36, y: 62, w: 28, d: 8, z: BZ + feH + 1.2, h: 1.6 };
  }

  // API
  g["api-riser"] = { x: 110, y: 38, w: 74, d: 72, z: BZ, h: Math.max(3, r.api.riser), o: r.api.on ? 1 : 0.4 };
  const apiZ = BZ + Math.max(3, r.api.riser);
  g["api-body"] = {
    x: 116,
    y: 44,
    w: 62,
    d: 60,
    z: apiZ,
    h: r.api.on ? r.api.h : 10,
    o: r.api.on ? 1 : 0.42,
  };
  if (r.api.on) {
    g["api-led"] = {
      x: 164,
      y: 50,
      w: 9,
      d: 9,
      z: apiZ + r.api.h,
      h: 3,
      g: 1,
    };
  }

  // Banco SQL
  const dbR = Math.max(3, r.db.riser);
  g["db-riser"] = { x: 114, y: 122, w: 66, d: 66, z: BZ, h: dbR, o: r.db.on ? 1 : 0.4 };
  const dbZ = BZ + dbR;
  const dh = r.db.on ? r.db.diskH : 6;
  const gap = r.db.on ? dh + 1.8 : 7;
  g["db-disk0"] = { x: 120, y: 128, w: 54, d: 54, z: dbZ, h: dh, o: r.db.on ? 1 : 0.42 };
  g["db-disk1"] = { x: 120, y: 128, w: 54, d: 54, z: dbZ + gap, h: dh, o: r.db.on ? 1 : 0.42 };
  g["db-disk2"] = { x: 120, y: 128, w: 54, d: 54, z: dbZ + gap * 2, h: dh, o: r.db.on ? 1 : 0.42 };
  if (r.db.on) {
    g["db-led"] = {
      x: 160,
      y: 168,
      w: 9,
      d: 9,
      z: dbZ + gap * 2 + dh,
      h: 3,
      g: 1,
    };
  }

  // Deploy / DevOps / AppSec
  const opsR = Math.max(3, r.ops.riser);
  g["ops-riser"] = { x: 200, y: 26, w: 80, d: 88, z: BZ, h: opsR, o: r.ops.on ? 1 : 0.4 };
  const opsZ = BZ + opsR;
  const opsH = r.ops.on ? r.ops.h : 12;
  g["ops-rack"] = { x: 206, y: 32, w: 68, d: 76, z: opsZ, h: opsH, o: r.ops.on ? 1 : 0.42 };
  if (r.ops.shield) {
    g["ops-shield"] = { x: 226, y: 60, w: 28, d: 18, z: opsZ + opsH, h: 9 };
  }
  OPS_LAMPS.forEach(([lx, ly], k) => {
    g[`ops-lamp${k}`] = {
      x: lx,
      y: ly,
      w: 12,
      d: 12,
      z: opsZ + opsH,
      h: 4,
      o: r.ops.on ? 1 : 0.35,
      g: r.ops.on ? 1 : 0,
    };
  });

  return g;
}

function createRoadmapScene(): Scene {
  const poses: Group[] = [
    // 0: Jornada Completa (escada arquitetural completa)
    poseFromRecipe({
      zero: { on: true, lift: 0 },
      fe: { on: true, tall: false },
      api: { on: true, riser: 8, h: 24 },
      db: { on: true, riser: 12, diskH: 11 },
      ops: { on: true, riser: 16, h: 36, shield: true },
    }),
    // 1: Iniciante do Zero
    poseFromRecipe({
      zero: { on: true, lift: 10 },
      fe: { on: true, tall: false },
      api: { on: true, riser: 5, h: 16 },
      db: { on: false, riser: 3, diskH: 6 },
      ops: { on: false, riser: 3, h: 12, shield: false },
    }),
    // 2: Frontend React & Next.js
    poseFromRecipe({
      zero: { on: true, lift: 0 },
      fe: { on: true, tall: true },
      api: { on: true, riser: 6, h: 18 },
      db: { on: false, riser: 3, diskH: 6 },
      ops: { on: false, riser: 3, h: 12, shield: false },
    }),
    // 3: Backend Java & Spring
    poseFromRecipe({
      zero: { on: true, lift: 0 },
      fe: { on: false },
      api: { on: true, riser: 10, h: 30 },
      db: { on: true, riser: 12, diskH: 12 },
      ops: { on: true, riser: 14, h: 34, shield: true },
    }),
    // 4: Full-Stack
    poseFromRecipe({
      zero: { on: true, lift: 0 },
      fe: { on: true, tall: true },
      api: { on: true, riser: 10, h: 26 },
      db: { on: true, riser: 12, diskH: 11 },
      ops: { on: true, riser: 14, h: 32, shield: false },
    }),
    // 5: Dados & SQL
    poseFromRecipe({
      zero: { on: false },
      fe: { on: false },
      api: { on: false, riser: 3, h: 10 },
      db: { on: true, riser: 14, diskH: 15 },
      ops: { on: true, riser: 8, h: 22, shield: false },
    }),
    // 6: DevOps, Cloud & AppSec
    poseFromRecipe({
      zero: { on: false },
      fe: { on: false },
      api: { on: true, riser: 6, h: 18 },
      db: { on: false, riser: 3, diskH: 6 },
      ops: { on: true, riser: 16, h: 42, shield: true },
    }),
  ];

  const callouts: CalloutDef[] = [
    // Step 0: Completa
    { id: "rm-0a", part: "fe-screen", text: "Frontend UI", tone: "brand", steps: [0], stem: 20 },
    { id: "rm-0b", part: "api-body", text: "APIs Java/JS", tone: "brand", steps: [0], stem: 22 },
    { id: "rm-0c", part: "ops-shield", text: "Cloud · AppSec · Escala", tone: "ok", steps: [0], stem: 22 },
    // Step 1: Iniciante
    { id: "rm-1a", part: "base-cart", text: "Etapa 0 + Git", tone: "ok", steps: [1], stem: 22 },
    { id: "rm-1b", part: "fe-screen", text: "HTML · CSS · JS · Web", tone: "brand", steps: [1], stem: 22 },
    // Step 2: Frontend
    { id: "rm-2a", part: "fe-screen", text: "React & Next.js", tone: "brand", steps: [2], stem: 24 },
    { id: "rm-2b", part: "api-body", text: "Consumo HTTP/REST", tone: "ok", steps: [2], stem: 20 },
    // Step 3: Backend
    { id: "rm-3a", part: "api-body", text: "Java 25 · Spring Boot", tone: "brand", steps: [3], stem: 24 },
    { id: "rm-3b", part: "db-disk2", text: "PostgreSQL ACID", tone: "ink", steps: [3], stem: 20 },
    { id: "rm-3c", part: "ops-shield", text: "Docker · OWASP · Escala", tone: "ok", steps: [3], stem: 20 },
    // Step 4: Full-Stack
    { id: "rm-4a", part: "fe-screen", text: "React & Next.js", tone: "brand", steps: [4], stem: 20 },
    { id: "rm-4b", part: "api-body", text: "Spring + Postgres", tone: "brand", steps: [4], stem: 22 },
    { id: "rm-4c", part: "ops-rack", text: "Deploy & System Design", tone: "ok", steps: [4], stem: 22 },
    // Step 5: Dados & SQL
    { id: "rm-5a", part: "db-disk2", text: "MySQL · Postgres · Oracle", tone: "brand", steps: [5], stem: 24 },
    { id: "rm-5b", part: "ops-rack", text: "Automação Linux/Bash", tone: "ok", steps: [5], stem: 20 },
    // Step 6: DevSecOps
    { id: "rm-6a", part: "ops-shield", text: "Docker · K8s · OWASP", tone: "ok", steps: [6], stem: 24 },
    { id: "rm-6b", part: "api-body", text: "Automação JS & Linux", tone: "brand", steps: [6], stem: 20 },
  ];

  return makeScene({
    parts: ROADMAP_PARTS,
    poses,
    wires: [
      {
        id: "w-zero-fe",
        points: [
          [49, 132, BZ + 0.6],
          [49, 106, BZ + 0.6],
        ],
        steps: [0, 1, 2, 4],
        tone: "ok",
      },
      {
        id: "w-fe-api",
        points: [
          [94, 72, BZ + 0.6],
          [116, 72, BZ + 0.6],
        ],
        steps: [0, 1, 2, 4],
        tone: "brand",
      },
      {
        id: "w-api-db",
        points: [
          [147, 104, BZ + 0.6],
          [147, 128, BZ + 0.6],
        ],
        steps: [0, 3, 4, 5],
        tone: "brand",
      },
      {
        id: "w-api-ops",
        points: [
          [178, 72, BZ + 0.6],
          [206, 72, BZ + 0.6],
        ],
        steps: [0, 3, 4, 6],
        tone: "ok",
      },
      {
        id: "w-db-ops",
        points: [
          [174, 154, BZ + 0.6],
          [192, 154, BZ + 0.6],
          [192, 92, BZ + 0.6],
          [206, 92, BZ + 0.6],
        ],
        steps: [0, 4, 5],
        tone: "ok",
      },
    ],
    callouts,
  });
}

function plain(text: string): string {
  return text.replace(/`/g, "");
}

const PART_TO_ROUTE: Record<string, RoadmapRouteId> = {
  "base-dock": "iniciante",
  "base-cart": "iniciante",
  "fe-body": "front-end",
  "fe-screen": "front-end",
  "api-body": "back-end",
  "db-disk0": "dados-sql",
  "db-disk1": "dados-sql",
  "db-disk2": "dados-sql",
  "ops-rack": "devsecops",
  "ops-shield": "devsecops",
  "ops-lamp0": "devsecops",
  "ops-lamp1": "devsecops",
  "ops-lamp2": "devsecops",
  "ops-lamp3": "devsecops",
};

export default function RoadmapPage() {
  const { getTrackCompletedCount } = usePlatform();

  const routes = useMemo(() => buildRoadmapRoutes(), []);
  const scene = useMemo(() => createRoadmapScene(), []);

  const [selectedRouteId, setSelectedRouteId] = useState<RoadmapRouteId>("todas");

  useEffect(() => {
    const saved = getSavedCareer();
    if (saved) setSelectedRouteId(saved);
  }, []);

  function handleSelectRoute(id: RoadmapRouteId) {
    setSelectedRouteId(id);
    if (id !== "iniciante") {
      saveCareer(id);
    }
  }

  const activeRoute = useMemo(
    () => routes.find((r) => r.id === selectedRouteId) ?? routes[0]!,
    [routes, selectedRouteId],
  );

  // Totais globais da formação (17 trilhas · 603 exercícios)
  const globalTotalTracks = ORDERED_STAGES.length;
  const globalTotalExercises = useMemo(
    () => Object.values(TRACK_TOTALS).reduce((acc, n) => acc + n, 0),
    [],
  );

  // Etapas exibidas para a carreira ativa, preservando a sequência da rota
  const activeStages = useMemo(() => {
    return activeRoute.trackSlugs
      .map((slug, idx) => {
        const meta = STAGE_BY_SLUG.get(slug);
        const trackMeta = TRACK_META_BY_SLUG.get(slug);
        if (!meta) return null;
        const total = TRACK_TOTALS[slug] ?? 0;
        const done = getTrackCompletedCount(slug);
        const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
        const isDone = total > 0 && done >= total;
        const isStarted = done > 0 && !isDone;
        return {
          ...meta,
          stepNumber: idx + 1,
          total,
          done,
          pct,
          isDone,
          isStarted,
          prerequisites: trackMeta?.prerequisites ?? [],
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [activeRoute.trackSlugs, getTrackCompletedCount]);

  // Próxima etapa recomendada na carreira escolhida
  const recommendedIdx = useMemo(() => {
    const started = activeStages.findIndex((st) => st.isStarted);
    if (started >= 0) return started;
    const nextPending = activeStages.findIndex((st) => !st.isDone);
    return nextPending >= 0 ? nextPending : 0;
  }, [activeStages]);

  const recommendedStage = activeStages[recommendedIdx] ?? activeStages[0]!;

  const routeStats = useMemo(() => {
    const totalEx = activeStages.reduce((acc, st) => acc + st.total, 0);
    const doneEx = activeStages.reduce((acc, st) => acc + Math.min(st.done, st.total), 0);
    const doneTracks = activeStages.filter((st) => st.isDone).length;
    const pct = totalEx > 0 ? Math.min(100, Math.round((doneEx / totalEx) * 100)) : 0;
    const lit = Math.round((pct / 100) * 12);
    return { totalEx, doneEx, doneTracks, pct, lit };
  }, [activeStages]);

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col space-y-12 px-4 py-6 pb-24 sm:px-6 md:pb-14 lg:px-8 lg:py-8">
        {/* ===================================================================
            WORKBENCH ISOMÉTRICO DE CARREIRAS & ARQUITETURAS
            =================================================================== */}
        <section className="space-y-5">
          {/* Cabeçalho + Seletor das 7 Rotas */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-2.5">
              <span className={s.pillBrand}>
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Mapa de Estudos &amp; Carreiras
                  <span className="hidden sm:inline">
                    {" "}· {globalTotalTracks} trilhas · {globalTotalExercises} exercícios
                  </span>
                </span>
              </span>
              <h1 className="text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Escolha sua carreira e veja a{" "}
                <span style={{ color: "var(--iso-brand-left)" }}>arquitetura se conectar</span>.
              </h1>
              <p className={`${s.muted} max-w-2xl text-sm leading-relaxed sm:text-base`}>
                Selecione uma rota abaixo para iluminar na bancada os módulos que você vai construir — do Frontend às APIs, Bancos SQL e Deploy em nuvem.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link href="/diagnostico" className={`${s.btn} w-full sm:w-auto`}>
                <Target className="h-4 w-4" aria-hidden="true" />
                <span>Não sei meu nível</span>
              </Link>
            </div>
          </div>

          {/* Barra de Rotas de Carreira */}
          <div
            role="group"
            aria-label="Escolher rota de carreira"
            className={`${s.card} no-scrollbar flex items-center gap-2 overflow-x-auto p-2.5 sm:flex-wrap sm:overflow-visible`}
          >
            {routes.map((route) => {
              const active = route.id === activeRoute.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectRoute(route.id)}
                  className={`${s.opt} ${active ? s.optOn : ""} inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-3.5 py-2 text-xs cursor-pointer`}
                >
                  <span className="font-bold">{route.shortLabel}</span>
                  <span className={`${s.mono} ${s.muted} text-[10px]`}>
                    {route.trackSlugs.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Palco 3D + Inspetor da Carreira */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Bancada Isométrica */}
            <div className={`${s.stage} flex flex-col justify-between overflow-hidden lg:col-span-7`}>
              <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-3`}>
                <div className="flex items-center gap-2">
                  <span className={s.pill}>Arquitetura da Rota</span>
                  <span className={`${s.mono} ${s.muted} hidden text-xs sm:inline`}>
                    {activeRoute.flowLabel}
                  </span>
                </div>
                <span className={s.pillBrand}>{activeRoute.badge}</span>
              </div>

              <div className="relative flex flex-1 items-center justify-center px-2 py-4">
                <BenchFigure
                  scene={scene}
                  step={activeRoute.benchStep}
                  tilt
                  label={`Bancada de arquitetura para ${activeRoute.title}: ${activeRoute.flowLabel}`}
                  onPartClick={(partId) => {
                    const targetRoute = PART_TO_ROUTE[partId];
                    if (targetRoute) handleSelectRoute(targetRoute);
                  }}
                />
              </div>

              <div className={`flex flex-wrap items-center justify-between gap-2 border-t ${s.line} px-4 py-2.5 text-xs ${s.muted}`}>
                <span className={s.mono}>Frontend → API → Banco → Deploy</span>
                <span>Clique nos blocos 3D para explorar cada especialidade</span>
              </div>
            </div>

            {/* Inspetor da Carreira */}
            <aside
              key={activeRoute.id}
              className={`${s.card} ${s.fadeIn} flex flex-col justify-between gap-5 p-5 sm:p-6 lg:col-span-5`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={s.pillBrand}>
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeRoute.targetRole}
                  </span>
                  <span className={s.pill}>
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    ~{activeRoute.estimatedHours}h estimadas
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-2xl font-extrabold tracking-tight">{activeRoute.title}</h2>
                  <p className={`${s.muted} text-sm leading-relaxed`}>{activeRoute.subtitle}</p>
                </div>

                {/* Métricas Reais do Aluno na Carreira */}
                <dl className={`${s.stage} grid grid-cols-3 gap-px overflow-hidden`}>
                  <div className="min-w-0 px-2.5 py-2 sm:px-3 sm:py-2.5">
                    <dt className={`${s.mono} ${s.muted} truncate text-[9.5px] font-bold uppercase tracking-[0.06em] sm:text-[10px] sm:tracking-[0.1em]`}>
                      Carga
                    </dt>
                    <dd className={`${s.mono} mt-0.5 text-base font-extrabold tabular-nums sm:text-lg`}>
                      ~{activeRoute.estimatedHours}h
                    </dd>
                  </div>
                  <div className="min-w-0 px-2.5 py-2 sm:px-3 sm:py-2.5">
                    <dt className={`${s.mono} ${s.muted} truncate text-[9.5px] font-bold uppercase tracking-[0.06em] sm:text-[10px] sm:tracking-[0.1em]`}>
                      Exercícios
                    </dt>
                    <dd
                      className={`${s.mono} mt-0.5 text-base font-extrabold tabular-nums sm:text-lg`}
                      style={{ color: "var(--iso-brand-left)" }}
                    >
                      {routeStats.doneEx}/{routeStats.totalEx}
                    </dd>
                  </div>
                  <div className="min-w-0 px-2.5 py-2 sm:px-3 sm:py-2.5">
                    <dt className={`${s.mono} ${s.muted} truncate text-[9.5px] font-bold uppercase tracking-[0.06em] sm:text-[10px] sm:tracking-[0.1em]`}>
                      Etapas OK
                    </dt>
                    <dd className={`${s.mono} mt-0.5 text-base font-extrabold tabular-nums sm:text-lg`}>
                      {routeStats.doneTracks}/{activeStages.length}
                    </dd>
                  </div>
                </dl>

                {/* Barra de 12 segmentos do progresso na carreira */}
                <div
                  className="space-y-1.5"
                  style={{ ["--acc" as string]: "var(--iso-brand-left)" }}
                >
                  <div className={`${s.mono} flex items-center justify-between text-xs`}>
                    <span className={s.muted}>Seu progresso nesta carreira</span>
                    <span className="font-bold tabular-nums">{routeStats.pct}%</span>
                  </div>
                  <div className={s.meter} aria-hidden="true">
                    {Array.from({ length: 12 }).map((_, k) => (
                      <span key={k} data-on={k < routeStats.lit ? "" : undefined} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Próxima Etapa Recomendada */}
              {recommendedStage && (
                <div className={`${s.note} space-y-3 p-4`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                      style={{ color: "var(--iso-brand-left)" }}
                    >
                      <Sparkles className="mr-1 inline h-3 w-3" aria-hidden="true" />
                      Próxima etapa recomendada
                    </span>
                    <span className={`${s.mono} ${s.muted} text-[11px]`}>
                      Etapa {String(recommendedStage.stepNumber).padStart(2, "0")} · {recommendedStage.done}/
                      {recommendedStage.total}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <TrackBrandIcon slug={recommendedStage.slug} className="h-6 w-6 shrink-0" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold">{recommendedStage.shortTitle}</p>
                      <p className={`${s.muted} text-xs`}>
                        Camada {recommendedStage.layer} · ~{recommendedStage.hours}h práticas
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      href={`/trilha/${recommendedStage.slug}`}
                      className={`${s.btnBrand} flex-1 text-xs sm:text-sm`}
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      {recommendedStage.isDone
                        ? "Revisar etapa"
                        : recommendedStage.isStarted
                        ? "Continuar etapa"
                        : "Começar por aqui"}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>

        {/* ===================================================================
            GRADE DE ETAPAS COM ISOTOWER, TRACKBRANDICON, METER 12 & TAGS
            =================================================================== */}
        <section className="space-y-6" aria-labelledby="etapas-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1.5">
              <span className={s.pill}>Sequência Passo a Passo</span>
              <h2 id="etapas-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {activeRoute.id === "todas"
                  ? `Todas as ${activeStages.length} etapas da formação`
                  : `${activeStages.length} etapas de ${activeRoute.shortLabel}`}
              </h2>
              <p className={`${s.muted} max-w-2xl text-sm`}>
                Cada torre isométrica empilha e acende camadas conforme você conclui os exercícios práticos da trilha.
              </p>
            </div>

            {activeRoute.id !== "todas" && (
              <button
                type="button"
                onClick={() => handleSelectRoute("todas")}
                className={`${s.btn} text-xs cursor-pointer`}
              >
                Ver todas as 17 trilhas ({globalTotalExercises} ex)
              </button>
            )}
          </div>

          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {activeStages.map((stage, idx) => {
              const brand = getTrackBrandTheme(stage.slug);
              const isCurrent = idx === recommendedIdx && !stage.isDone;
              const lit = Math.round((stage.pct / 100) * 12);

              return (
                <li key={stage.slug} className="flex">
                  <article
                    className={`${s.trackCard} flex w-full min-w-0 flex-col justify-between gap-4 p-5`}
                    style={{
                      ["--acc" as string]: brand.accent,
                      borderColor: isCurrent
                        ? "color-mix(in oklab, var(--brand) 55%, var(--iso-line))"
                        : undefined,
                    }}
                  >
                    <div className="space-y-3.5">
                      {/* Topo: Ícone + Badges + IsoTower */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={isCurrent ? s.pillBrand : s.pill}>
                              Etapa {String(stage.stepNumber).padStart(2, "0")}
                            </span>
                            <span className={s.pill}>{stage.layer}</span>
                            {stage.isDone && (
                              <span
                                className={s.pill}
                                style={{
                                  color: "var(--iso-ok-left)",
                                  borderColor:
                                    "color-mix(in oklab, var(--iso-ok-left) 40%, transparent)",
                                }}
                              >
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                Concluída
                              </span>
                            )}
                            {isCurrent && (
                              <span className={s.pillBrand}>
                                {stage.isStarted ? "Em andamento" : "Recomendada"}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-3 pt-1">
                            <span className={s.techTile} aria-hidden="true">
                              <TrackBrandIcon slug={stage.slug} className="h-6 w-6" />
                            </span>
                            <div className="min-w-0">
                              <p className={`${s.mono} ${s.muted} text-[11px]`}>
                                ~{stage.hours}h · {stage.total} exercícios
                              </p>
                              <h3 className="text-base font-extrabold leading-snug tracking-tight">
                                {stage.shortTitle}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <IsoTower done={stage.done} total={stage.total} size="sm" className={s.glyph} />
                      </div>

                      <p className={`${s.muted} text-[13px] leading-relaxed`}>
                        {plain(stage.summary)}
                      </p>

                      {/* Tags técnicas */}
                      <ul className="flex flex-wrap gap-1.5">
                        {stage.skills.map((sk) => (
                          <li key={sk} className={s.tag}>
                            {sk}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Rodapé: Meter 12 segmentos + CTA */}
                    <div className={`space-y-3 border-t ${s.line} pt-3.5`}>
                      <div className="space-y-1.5">
                        <div className={s.meter} aria-hidden="true">
                          {Array.from({ length: 12 }).map((_, k) => (
                            <span key={k} data-on={k < lit ? "" : undefined} />
                          ))}
                        </div>
                        <div className={`${s.mono} ${s.muted} flex items-center justify-between text-[11px]`}>
                          <span className="tabular-nums">
                            {stage.done}/{stage.total} concluídos
                          </span>
                          <span className="font-bold tabular-nums" style={{ color: "var(--iso-text)" }}>
                            {stage.pct}%
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`/trilha/${stage.slug}`}
                        className={`${isCurrent ? s.btnBrand : s.btn} w-full text-xs sm:text-sm`}
                      >
                        {isCurrent && <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>
                          {stage.isDone
                            ? "Revisar trilha"
                            : stage.isStarted
                            ? "Continuar trilha"
                            : "Abrir trilha"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ===================================================================
            ETAPA FINAL: MERCADO DE TRABALHO, PORTFÓLIO & LAB PRO
            =================================================================== */}
        <section className={`${s.card} p-6 sm:p-8`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3.5 lg:col-span-7">
              <span className={s.pillBrand}>
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                Etapa Final · Rotina de Engenharia & Mercado (~16h)
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                De exercícios isolados a tickets reais, portfólio e entrevistas.
              </h2>
              <p className={`${s.muted} text-sm leading-relaxed sm:text-base`}>
                Combine domínio técnico com engenharia de produto: resolução de chamados em bases existentes no Lab Pro, leitura de documentação, Scrum/Kanban, uso consciente de IA e certificados verificáveis em <code>/dev</code>.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/lab" className={s.btnBrand}>
                  Abrir Laboratório Profissional
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/cola" className={s.btn}>
                  Consultar Cola Dev
                </Link>
              </div>
            </div>

            <ul className="flex flex-wrap gap-2 lg:col-span-5" style={{ ["--acc" as string]: "var(--brand)" }}>
              {[
                "Tickets Reais (Lab Pro)",
                "Scrum & Kanban",
                "Code Review & PRs",
                "Requisitos & Regra de Negócio",
                "Leitura de Documentação",
                "Uso Consciente de IA",
                "GitHub Profissional",
                "Portfólio Público (/dev)",
                "Entrevistas Técnicas",
              ].map((topic) => (
                <li key={topic} className={s.tag}>
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
