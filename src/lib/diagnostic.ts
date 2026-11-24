import type { TrackSlug } from "./track-meta";

export interface DiagnosticQuestion {
  id: string;
  area: "etapa0" | "logica" | "web" | "git" | "sql" | "backend";
  areaLabel: string;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
}

export interface DiagnosticAreaScore {
  area: DiagnosticQuestion["area"];
  label: string;
  correct: number;
  total: number;
  pct: number;
}

export interface DiagnosticResult {
  completedAt: string;
  totalCorrect: number;
  totalQuestions: number;
  scorePct: number;
  levelLabel: string;
  summary: string;
  recommendedTrack: TrackSlug;
  exemptedTracks: TrackSlug[];
  areaScores: DiagnosticAreaScore[];
}

export const DIAGNOSTIC_STORAGE_KEY = "formacao_diagnostic_v1";

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "diag-e0-1",
    area: "etapa0",
    areaLabel: "Etapa 0 — Tecnologia & Computação",
    question: "Em um sistema de pedidos (como um app de delivery), qual camada é responsável por validar um cupom de desconto e conferir a senha do usuário?",
    options: [
      "Frontend (interface na tela do celular)",
      "Backend (servidor com regras de negócio e segurança)",
      "Apenas o cabo de rede",
      "A placa de vídeo do usuário",
    ],
    correctIndex: 1,
  },
  {
    id: "diag-e0-2",
    area: "etapa0",
    areaLabel: "Etapa 0 — Tecnologia & Computação",
    question: "Qual é a principal diferença entre Memória RAM e Armazenamento (SSD/HD)?",
    options: [
      "A RAM é volátil e rápida (perde dados sem energia); o SSD é persistente.",
      "O SSD é apagado toda vez que o computador reinicia.",
      "A RAM guarda apenas imagens e o SSD guarda apenas textos.",
      "Não há diferença prática entre eles.",
    ],
    correctIndex: 0,
  },
  {
    id: "diag-log-1",
    area: "logica",
    areaLabel: "Lógica & Fundamentos",
    question: "Uma loja dá 10% de desconto em compras A PARTIR de R$ 100. Qual condição evita erro quando a compra é exatamente R$ 100?",
    options: [
      "valor > 100",
      "valor >= 100",
      "valor < 100",
      "valor == 10",
    ],
    correctIndex: 1,
  },
  {
    id: "diag-log-2",
    area: "logica",
    areaLabel: "Lógica & Fundamentos",
    question: "Qual será a saída do trecho abaixo?",
    code: `let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}\nconsole.log(total);`,
    options: ["3", "5", "6", "123"],
    correctIndex: 2,
  },
  {
    id: "diag-web-1",
    area: "web",
    areaLabel: "Web (HTML, CSS e JS)",
    question: "Em CSS, qual propriedade ativa um container flexível para alinhar elementos em linha ou coluna?",
    options: [
      "position: flex",
      "display: flex",
      "align: flex",
      "layout: flexbox",
    ],
    correctIndex: 1,
  },
  {
    id: "diag-git-1",
    area: "git",
    areaLabel: "Git & GitHub",
    question: "Qual sequência de comandos prepara um arquivo modificado e cria um commit no repositório local?",
    options: [
      "git push → git init",
      "git add <arquivo> → git commit -m \"mensagem\"",
      "git pull → git branch",
      "git clone → git log",
    ],
    correctIndex: 1,
  },
  {
    id: "diag-sql-1",
    area: "sql",
    areaLabel: "Banco de Dados (SQL)",
    question: "Qual cláusula SQL filtra linhas ANTES de um agrupamento (GROUP BY)?",
    options: ["HAVING", "ORDER BY", "WHERE", "LIMIT"],
    correctIndex: 2,
  },
  {
    id: "diag-back-1",
    area: "backend",
    areaLabel: "HTTP, APIs & Backend",
    question: "Em uma API REST, qual código HTTP indica que o usuário está autenticado, mas NÃO tem permissão para acessar aquele recurso?",
    options: ["200 OK", "403 Forbidden", "404 Not Found", "500 Internal Server Error"],
    correctIndex: 1,
  },
  {
    id: "diag-back-2",
    area: "backend",
    areaLabel: "HTTP, APIs & Backend",
    question: "Em Java, por que não devemos comparar o conteúdo de duas Strings usando `==`?",
    options: [
      "Porque `==` compara referências de memória, enquanto `.equals()` compara o conteúdo textual.",
      "Porque Java não suporta o operador `==`.",
      "Porque `.equals()` só funciona com números inteiros.",
      "Porque `==` apaga a String da memória.",
    ],
    correctIndex: 0,
  },
  {
    id: "diag-back-3",
    area: "backend",
    areaLabel: "HTTP, APIs & Backend",
    question: "Qual prática protege consultas SQL contra ataques de SQL Injection?",
    options: [
      "Concatenar strings diretamente com `+`",
      "Usar consultas parametrizadas / Prepared Statements",
      "Desabilitar o banco de dados em produção",
      "Esconder o código HTML no navegador",
    ],
    correctIndex: 1,
  },
];

export function evaluateDiagnostic(answers: Record<string, number>): DiagnosticResult {
  const areaMap = new Map<
    DiagnosticQuestion["area"],
    { label: string; correct: number; total: number }
  >();

  let totalCorrect = 0;

  for (const q of DIAGNOSTIC_QUESTIONS) {
    const entry = areaMap.get(q.area) ?? { label: q.areaLabel, correct: 0, total: 0 };
    entry.total += 1;
    if (answers[q.id] === q.correctIndex) {
      entry.correct += 1;
      totalCorrect += 1;
    }
    areaMap.set(q.area, entry);
  }

  const areaScores: DiagnosticAreaScore[] = Array.from(areaMap.entries()).map(
    ([area, stats]) => ({
      area,
      label: stats.label,
      correct: stats.correct,
      total: stats.total,
      pct: Math.round((stats.correct / stats.total) * 100),
    })
  );

  const scorePct = Math.round((totalCorrect / DIAGNOSTIC_QUESTIONS.length) * 100);
  const byArea = Object.fromEntries(areaScores.map((s) => [s.area, s.pct])) as Record<
    DiagnosticQuestion["area"],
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
  let levelLabel = "Iniciante Absoluto";
  let summary =
    "Recomendamos começar pela Etapa 0 (Introdução à Tecnologia) para construir uma base sólida sem código antes de partir para a primeira linguagem.";

  if (scorePct >= 80) {
    recommendedTrack = "spring-boot";
    levelLabel = "Pronto para Especialização & Lab";
    summary =
      "Você já domina os fundamentos de tecnologia, lógica, Git, SQL e HTTP! Pode avançar direto para as especializações (Spring Boot / React & Next.js) e o Laboratório Profissional (/lab).";
  } else if (scorePct >= 60) {
    recommendedTrack = (byArea.git ?? 0) < 100 ? "git-github" : "http-apis";
    levelLabel = "Fundamentos em Consolidação";
    summary =
      "Boa base em lógica e tecnologia! Recomendamos reforçar as ferramentas profissionais (Git & GitHub, HTTP/APIs e Banco de Dados) antes das especializações.";
  } else if (scorePct >= 30) {
    recommendedTrack = (byArea.etapa0 ?? 0) === 100 ? "js" : "introducao";
    levelLabel = "Primeiros Passos em Código";
    summary =
      "Você já tem noções iniciais. Se quiser praticar código desde já, comece por JavaScript ou Java 25 — ou revise rapidamente a Etapa 0.";
  }

  return {
    completedAt: new Date().toISOString(),
    totalCorrect,
    totalQuestions: DIAGNOSTIC_QUESTIONS.length,
    scorePct,
    levelLabel,
    summary,
    recommendedTrack,
    exemptedTracks,
    areaScores,
  };
}

export function loadSavedDiagnostic(): DiagnosticResult | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DIAGNOSTIC_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DiagnosticResult;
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
