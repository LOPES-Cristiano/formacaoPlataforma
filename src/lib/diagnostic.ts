import type { TrackSlug } from "./track-meta";

export type DiagnosticArea = "etapa0" | "logica" | "web" | "git" | "sql" | "backend";

export type DiagnosticGoal = "zero" | "frontend" | "backend" | "fullstack";

export const DIAGNOSTIC_SKIPPED = -1;

export interface DiagnosticQuestion {
  id: string;
  area: DiagnosticArea;
  areaLabel: string;
  areaShortLabel: string;
  difficulty: "Essencial" | "Intermediário" | "Avançado";
  relatedTrack: TrackSlug;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DiagnosticAreaScore {
  area: DiagnosticArea;
  label: string;
  shortLabel: string;
  relatedTrack: TrackSlug;
  correct: number;
  skipped: number;
  total: number;
  pct: number;
}

export interface DiagnosticResult {
  completedAt: string;
  totalCorrect: number;
  totalSkipped: number;
  totalQuestions: number;
  scorePct: number;
  levelLabel: string;
  summary: string;
  goal?: DiagnosticGoal;
  recommendedTrack: TrackSlug;
  nextTracks: TrackSlug[];
  exemptedTracks: TrackSlug[];
  areaScores: DiagnosticAreaScore[];
  answers?: Record<string, number>;
}

export const DIAGNOSTIC_STORAGE_KEY = "formacao_diagnostic_v1";

export const DIAGNOSTIC_GOALS: Array<{
  id: DiagnosticGoal;
  title: string;
  description: string;
  badge: string;
}> = [
  {
    id: "zero",
    title: "Começar do zero",
    description: "Quero entender a base da computação e dar meus primeiros passos em código sem pressa.",
    badge: "Base sólida",
  },
  {
    id: "frontend",
    title: "Foco em Frontend",
    description: "Quero criar interfaces modernas com HTML, CSS, JavaScript, React e Next.js.",
    badge: "UI & Web",
  },
  {
    id: "backend",
    title: "Foco em Backend",
    description: "Quero construir APIs, regras de negócio, bancos de dados e sistemas com Java & Spring.",
    badge: "APIs & Dados",
  },
  {
    id: "fullstack",
    title: "Formação Fullstack",
    description: "Quero dominar do frontend ao backend, passando por Git, SQL e arquitetura.",
    badge: "Completo",
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "diag-e0-1",
    area: "etapa0",
    areaLabel: "Etapa 0 — Tecnologia & Computação",
    areaShortLabel: "Computação",
    difficulty: "Essencial",
    relatedTrack: "introducao",
    question:
      "Em um sistema de pedidos (como um app de delivery), qual camada é responsável por validar um cupom de desconto e conferir a senha do usuário?",
    options: [
      "Frontend (interface na tela do celular)",
      "Backend (servidor com regras de negócio e segurança)",
      "Apenas o cabo de rede",
      "A placa de vídeo do usuário",
    ],
    correctIndex: 1,
    explanation:
      "Validações de segurança, autenticação e regras de negócio ficam no Backend, pois o Frontend roda no dispositivo do usuário e pode ser inspecionado ou alterado.",
  },
  {
    id: "diag-e0-2",
    area: "etapa0",
    areaLabel: "Etapa 0 — Tecnologia & Computação",
    areaShortLabel: "Computação",
    difficulty: "Essencial",
    relatedTrack: "introducao",
    question: "Qual é a principal diferença entre Memória RAM e Armazenamento (SSD/HD)?",
    options: [
      "A RAM é volátil e rápida (perde dados sem energia); o SSD é persistente.",
      "O SSD é apagado toda vez que o computador reinicia.",
      "A RAM guarda apenas imagens e o SSD guarda apenas textos.",
      "Não há diferença prática entre eles.",
    ],
    correctIndex: 0,
    explanation:
      "A RAM mantém dados temporários em alta velocidade enquanto o programa executa; o SSD/HD preserva arquivos e bancos mesmo com o computador desligado.",
  },
  {
    id: "diag-log-1",
    area: "logica",
    areaLabel: "Lógica & Fundamentos",
    areaShortLabel: "Lógica",
    difficulty: "Essencial",
    relatedTrack: "js",
    question:
      "Uma loja dá 10% de desconto em compras A PARTIR de R$ 100. Qual condição evita erro quando a compra é exatamente R$ 100?",
    options: ["valor > 100", "valor >= 100", "valor < 100", "valor == 10"],
    correctIndex: 1,
    explanation:
      "O operador >= (maior ou igual) inclui o valor limite R$ 100. Usar apenas > excluiria compras exatamente de R$ 100 (bug clássico de fronteira).",
  },
  {
    id: "diag-log-2",
    area: "logica",
    areaLabel: "Lógica & Fundamentos",
    areaShortLabel: "Lógica",
    difficulty: "Essencial",
    relatedTrack: "js",
    question: "Qual será a saída exibida no console pelo trecho de código abaixo?",
    code: `let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}\nconsole.log(total);`,
    options: ["3", "5", "6", "123"],
    correctIndex: 2,
    explanation:
      "O laço soma 1 + 2 + 3 passo a passo na variável acumuladora total, resultando em 6.",
  },
  {
    id: "diag-web-1",
    area: "web",
    areaLabel: "Web (HTML, CSS e JS)",
    areaShortLabel: "Web & CSS",
    difficulty: "Essencial",
    relatedTrack: "html-css",
    question:
      "Em CSS, qual propriedade ativa um container flexível para alinhar elementos em linha ou coluna?",
    options: [
      "position: flex",
      "display: flex",
      "align: flex",
      "layout: flexbox",
    ],
    correctIndex: 1,
    explanation:
      "display: flex transforma o elemento em um flex container, permitindo distribuir e alinhar seus filhos com flex-direction, justify-content e align-items.",
  },
  {
    id: "diag-git-1",
    area: "git",
    areaLabel: "Git & GitHub",
    areaShortLabel: "Git",
    difficulty: "Intermediário",
    relatedTrack: "git-github",
    question:
      "Qual sequência de comandos prepara um arquivo modificado e cria um commit no repositório local?",
    options: [
      "git push → git init",
      "git add <arquivo> → git commit -m \"mensagem\"",
      "git pull → git branch",
      "git clone → git log",
    ],
    correctIndex: 1,
    explanation:
      "git add move as alterações para a área de staging e git commit registra o snapshot no histórico local com uma mensagem descritiva.",
  },
  {
    id: "diag-sql-1",
    area: "sql",
    areaLabel: "Banco de Dados (SQL)",
    areaShortLabel: "SQL",
    difficulty: "Intermediário",
    relatedTrack: "postgresql",
    question: "Qual cláusula SQL filtra linhas ANTES de um agrupamento (GROUP BY)?",
    options: ["HAVING", "ORDER BY", "WHERE", "LIMIT"],
    correctIndex: 2,
    explanation:
      "WHERE filtra registros individuais antes do agrupamento; HAVING filtra grupos já agregados depois do GROUP BY.",
  },
  {
    id: "diag-back-1",
    area: "backend",
    areaLabel: "HTTP, APIs & Backend",
    areaShortLabel: "APIs & Back",
    difficulty: "Intermediário",
    relatedTrack: "http-apis",
    question:
      "Em uma API REST, qual código HTTP indica que o usuário está autenticado, mas NÃO tem permissão para acessar aquele recurso?",
    options: [
      "200 OK",
      "403 Forbidden",
      "404 Not Found",
      "500 Internal Server Error",
    ],
    correctIndex: 1,
    explanation:
      "401 indica falta de autenticação; 403 Forbidden indica que o servidor sabe quem é o usuário, mas nega autorização para aquela ação.",
  },
  {
    id: "diag-back-2",
    area: "backend",
    areaLabel: "HTTP, APIs & Backend",
    areaShortLabel: "APIs & Back",
    difficulty: "Avançado",
    relatedTrack: "java",
    question: "Em Java, por que não devemos comparar o conteúdo de duas Strings usando `==`?",
    options: [
      "Porque `==` compara referências de memória, enquanto `.equals()` compara o conteúdo textual.",
      "Porque Java não suporta o operador `==`.",
      "Porque `.equals()` só funciona com números inteiros.",
      "Porque `==` apaga a String da memória.",
    ],
    correctIndex: 0,
    explanation:
      "Em Java, Strings são objetos. O operador == compara se ambas apontam para o mesmo endereço na memória, enquanto .equals() compara os caracteres.",
  },
  {
    id: "diag-back-3",
    area: "backend",
    areaLabel: "HTTP, APIs & Backend",
    areaShortLabel: "APIs & Back",
    difficulty: "Avançado",
    relatedTrack: "seguranca",
    question: "Qual prática protege consultas SQL contra ataques de SQL Injection?",
    options: [
      "Concatenar strings diretamente com `+`",
      "Usar consultas parametrizadas / Prepared Statements",
      "Desabilitar o banco de dados em produção",
      "Esconder o código HTML no navegador",
    ],
    correctIndex: 1,
    explanation:
      "Prepared Statements separam a estrutura da query dos dados do usuário, impedindo que entradas maliciosas alterem o comando SQL.",
  },
];

export function evaluateDiagnostic(
  answers: Record<string, number>,
  goal?: DiagnosticGoal
): DiagnosticResult {
  const areaMap = new Map<
    DiagnosticArea,
    {
      label: string;
      shortLabel: string;
      relatedTrack: TrackSlug;
      correct: number;
      skipped: number;
      total: number;
    }
  >();

  let totalCorrect = 0;
  let totalSkipped = 0;

  for (const q of DIAGNOSTIC_QUESTIONS) {
    const entry = areaMap.get(q.area) ?? {
      label: q.areaLabel,
      shortLabel: q.areaShortLabel,
      relatedTrack: q.relatedTrack,
      correct: 0,
      skipped: 0,
      total: 0,
    };
    entry.total += 1;
    const ans = answers[q.id];
    if (ans === undefined || ans === DIAGNOSTIC_SKIPPED) {
      entry.skipped += 1;
      totalSkipped += 1;
    } else if (ans === q.correctIndex) {
      entry.correct += 1;
      totalCorrect += 1;
    }
    areaMap.set(q.area, entry);
  }

  const areaScores: DiagnosticAreaScore[] = Array.from(areaMap.entries()).map(
    ([area, stats]) => ({
      area,
      label: stats.label,
      shortLabel: stats.shortLabel,
      relatedTrack: stats.relatedTrack,
      correct: stats.correct,
      skipped: stats.skipped,
      total: stats.total,
      pct: Math.round((stats.correct / stats.total) * 100),
    })
  );

  const scorePct = Math.round((totalCorrect / DIAGNOSTIC_QUESTIONS.length) * 100);
  const byArea = Object.fromEntries(areaScores.map((s) => [s.area, s.pct])) as Record<
    DiagnosticArea,
    number
  >;

  const exemptedTracks: TrackSlug[] = [];
  if ((byArea.etapa0 ?? 0) === 100 && (byArea.logica ?? 0) >= 50) {
    exemptedTracks.push("introducao");
  }
  if ((byArea.web ?? 0) === 100 && scorePct >= 60) {
    exemptedTracks.push("html-css");
  }
  if ((byArea.git ?? 0) === 100 && scorePct >= 70) {
    exemptedTracks.push("git-github");
  }

  let recommendedTrack: TrackSlug = "introducao";
  let nextTracks: TrackSlug[] = ["js", "html-css", "git-github"];
  let levelLabel = "Iniciante Absoluto";
  let summary =
    "Recomendamos começar pela Etapa 0 (Introdução à Tecnologia) para construir uma base sólida sem código antes de partir para a primeira linguagem.";

  if (scorePct >= 80) {
    levelLabel = "Pronto para Especialização & Lab";
    if (goal === "frontend") {
      recommendedTrack = "react-nextjs";
      nextTracks = ["css-avancado", "http-apis", "system-design"];
      summary =
        "Excelente base técnica! Como seu foco é Frontend, você pode avançar direto para React & Next.js e praticar tickets reais no Laboratório Profissional.";
    } else {
      recommendedTrack = "spring-boot";
      nextTracks = ["postgresql", "seguranca", "system-design"];
      summary =
        "Você já domina os fundamentos de tecnologia, lógica, Git, SQL e HTTP! Pode avançar direto para as especializações (Spring Boot / React & Next.js) e o Laboratório Profissional.";
    }
  } else if (scorePct >= 60) {
    levelLabel = "Fundamentos em Consolidação";
    if (goal === "frontend") {
      recommendedTrack = (byArea.web ?? 0) < 100 ? "html-css" : "web";
      nextTracks = ["react-nextjs", "git-github", "http-apis"];
      summary =
        "Boa base em lógica e tecnologia! Para acelerar no Frontend, consolide DOM/Web moderno e Git antes de entrar em React & Next.js.";
    } else {
      recommendedTrack = (byArea.git ?? 0) < 100 ? "git-github" : "http-apis";
      nextTracks = ["postgresql", "java", "spring-boot"];
      summary =
        "Boa base em lógica e tecnologia! Recomendamos reforçar as ferramentas profissionais (Git & GitHub, HTTP/APIs e Banco de Dados) antes das especializações.";
    }
  } else if (scorePct >= 30) {
    levelLabel = "Primeiros Passos em Código";
    if (goal === "backend") {
      recommendedTrack = (byArea.etapa0 ?? 0) === 100 ? "java" : "introducao";
      nextTracks = ["git-github", "postgresql", "http-apis"];
      summary =
        "Você já tem boas noções iniciais! Para trilhar Backend com segurança, comece pela lógica em Java 25 (ou revise rápido a Etapa 0) e avance para SQL e APIs.";
    } else if (goal === "frontend") {
      recommendedTrack = (byArea.etapa0 ?? 0) === 100 ? "html-css" : "introducao";
      nextTracks = ["js", "web", "git-github"];
      summary =
        "Você já tem noções iniciais. Comece construindo páginas com HTML5 & CSS3 e JavaScript para ganhar ritmo rápido em projetos visuais.";
    } else {
      recommendedTrack = (byArea.etapa0 ?? 0) === 100 ? "js" : "introducao";
      nextTracks = ["html-css", "git-github", "http-apis"];
      summary =
        "Você já tem noções iniciais. Se quiser praticar código desde já, comece por JavaScript ou Java 25 — ou revise rapidamente a Etapa 0.";
    }
  }

  return {
    completedAt: new Date().toISOString(),
    totalCorrect,
    totalSkipped,
    totalQuestions: DIAGNOSTIC_QUESTIONS.length,
    scorePct,
    levelLabel,
    summary,
    goal,
    recommendedTrack,
    nextTracks,
    exemptedTracks,
    areaScores,
    answers,
  };
}

export function loadSavedDiagnostic(): DiagnosticResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DIAGNOSTIC_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DiagnosticResult;
    if (!parsed || !Array.isArray(parsed.areaScores)) return null;
    return {
      ...parsed,
      totalSkipped: parsed.totalSkipped ?? 0,
      nextTracks: parsed.nextTracks ?? ["git-github", "http-apis"],
      areaScores: parsed.areaScores.map((a) => {
        const q = DIAGNOSTIC_QUESTIONS.find((item) => item.area === a.area);
        return {
          ...a,
          shortLabel: a.shortLabel ?? q?.areaShortLabel ?? a.label,
          relatedTrack: a.relatedTrack ?? q?.relatedTrack ?? "introducao",
          skipped: a.skipped ?? 0,
        };
      }),
    };
  } catch {
    return null;
  }
}

export function saveDiagnosticResult(result: DiagnosticResult): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DIAGNOSTIC_STORAGE_KEY, JSON.stringify(result));
  } catch {
    // ignore storage errors
  }
}
