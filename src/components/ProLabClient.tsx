"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Columns2,
  Copy,
  FileCode2,
  FlaskConical,
  Lightbulb,
  ListTodo,
  Loader2,
  Maximize2,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";
import { Drawer, SplitPane, toast, useTheme } from "lopes-ui";
import {
  PRO_LAB_DRAFTS_STORAGE_KEY,
  PRO_LAB_STORAGE_KEY,
  PRO_LAB_TICKETS,
  type ProLabTicket,
  type TicketPriority,
  type TicketType,
} from "@/lib/pro-lab-tickets";
import { BenchFigure } from "@/components/iso/BenchFigure";
import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type CalloutTone,
  type Group,
  type PartDef,
  type Scene,
} from "@/components/iso/kit/scene";
import s from "@/components/iso/IsoHome.module.css";

/* ------------------------------------------------------------------ */
/* Metadados visuais dos tickets                                       */
/* ------------------------------------------------------------------ */

const TYPE_ACCENTS: Record<TicketType, { color: string; calloutTone: CalloutTone }> = {
  Bugfix: { color: "#d2453d", calloutTone: "danger" },
  Security: { color: "#d2453d", calloutTone: "danger" },
  Refactoring: { color: "var(--iso-warn-left)", calloutTone: "warn" },
  Performance: { color: "var(--iso-brand-left)", calloutTone: "brand" },
  Feature: { color: "var(--iso-brand-left)", calloutTone: "brand" },
  Testing: { color: "var(--iso-ok-left)", calloutTone: "ok" },
};

const PRIORITY_COLORS: Record<TicketPriority, string> = {
  "P0 Crítico": "#d2453d",
  "P1 Alta": "var(--iso-warn-left)",
  "P2 Média": "var(--iso-brand-left)",
};

const FILTER_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "todos", label: "Todos" },
  { value: "Bugfix", label: "Bugfix" },
  { value: "Security", label: "Security" },
  { value: "Performance", label: "Performance" },
  { value: "Feature", label: "Feature" },
];

const PIPELINE_STEPS = [
  { tag: "Ticket", fullLabel: "Backlog Ticket" },
  { tag: "Código", fullLabel: "Console de Código" },
  { tag: "Testes", fullLabel: "Suíte de Testes" },
  { tag: "Deploy", fullLabel: "Deploy Aprovado" },
] as const;

type SpecTab = "spec" | "tests";
type MobileView = "spec" | "editor";

interface TestRunOutput {
  passed: boolean;
  log: string;
  durationMs: number;
}

/* ------------------------------------------------------------------ */
/* Bancada Isométrica de Engenharia (Fluxo de Produção em 4 Passos)    */
/* 0: Backlog Ticket -> 1: Console -> 2: Testes CI -> 3: Deploy OK     */
/* ------------------------------------------------------------------ */

const LAB_PARTS: PartDef[] = [
  // Estágio 0: Quadro de Backlog + Ticket ativo
  {
    id: "tray",
    kind: "slab",
    tone: "base",
    r: 3,
    bevel: 0.8,
    ariaLabel: "Backlog da Sprint",
    enter: () => ({ h: 0 }),
  },
  ...[0, 1, 2].map(
    (k): PartDef => ({
      id: `q${k}`,
      kind: "slab",
      tone: "mid",
      r: 1.6,
      steps: 3,
      bevel: 0.5,
      ariaLabel: "Ticket na fila",
      enter: sinkTo(BZ),
    }),
  ),
  {
    id: "ticket-card",
    kind: "slab",
    tone: "brand",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "PR",
    labelSize: 8,
    ariaLabel: "Ticket selecionado",
    enter: (p) => ({ z: p.z + 36 }),
  },

  // Estágio 1: Console de Código
  {
    id: "console",
    kind: "slab",
    tone: "ink",
    r: 7,
    bevel: 1.1,
    ariaLabel: "Console de código",
    enter: () => ({ h: 0 }),
  },
  {
    id: "screen",
    kind: "slab",
    tone: "screen",
    r: 3,
    steps: 4,
    label: "IDE",
    labelSize: 8,
    ariaLabel: "Editor do ticket",
    enter: sinkTo(BZ),
  },
  {
    id: "slot",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    enter: sinkTo(BZ),
  },
  ...[46, 30, 52, 36].map(
    (_, k): PartDef => ({
      id: `ln${k}`,
      kind: "slab",
      tone: k === 3 ? "ok" : k % 2 ? "mid" : "brand",
      r: 0.8,
      steps: 2,
      bias: 2,
      enter: () => ({ w: 0 }),
    }),
  ),
  {
    id: "cursor",
    kind: "slab",
    tone: "ok",
    r: 0.5,
    steps: 2,
    blink: true,
    bias: 2,
    enter: () => ({ w: 0 }),
  },

  // Estágio 2: Suíte de Testes Automatizados (CI)
  {
    id: "tester",
    kind: "slab",
    tone: "mid",
    r: 6,
    bevel: 1.1,
    label: "CI",
    labelSize: 9,
    dots: { cols: 4, rows: 1, gap: 11, glow: true },
    ariaLabel: "Suíte de testes automatizados",
    enter: () => ({ h: 0 }),
  },
  ...[0, 1, 2, 3].map(
    (k): PartDef => ({
      id: `lamp${k}`,
      kind: "cyl",
      tone: "ok",
      steps: 24,
      bevel: 0.5,
      knurl: 14,
      glow: true,
      ariaLabel: "Indicador de teste automatizado",
      enter: sinkTo(BZ),
    }),
  ),

  // Estágio 3: Deploy Aprovado + XP
  {
    id: "prod-srv",
    kind: "slab",
    tone: "ok",
    r: 5,
    steps: 4,
    bevel: 1,
    hatch: true,
    label: "DEPLOY",
    labelSize: 7.5,
    ariaLabel: "Deploy em produção aprovado",
    enter: () => ({ h: 0 }),
  },
  ...[0, 1, 2].map(
    (k): PartDef => ({
      id: `coin${k}`,
      kind: "cyl",
      tone: k === 2 ? "ok" : "brand",
      steps: 36,
      bevel: 0.7,
      knurl: 24,
      hatch: k === 1,
      label: k === 2 ? "XP" : undefined,
      labelSize: 9.5,
      spring: BOUNCY,
      ariaLabel: "XP da demanda",
      enter: (p) => ({ z: p.z + 64 }),
    }),
  ),
];

function labBacklogPose(): Group {
  return {
    tray: { x: 24, y: 40, w: 96, d: 88, z: BZ, h: 7 },
    q0: { x: 34, y: 52, w: 14, d: 30, z: BZ + 7, h: 24, delay: 40 },
    q1: { x: 56, y: 52, w: 14, d: 30, z: BZ + 7, h: 24, delay: 70 },
    q2: { x: 78, y: 52, w: 14, d: 30, z: BZ + 7, h: 24, delay: 100 },
    "ticket-card": { x: 56, y: 90, w: 18, d: 32, z: BZ + 34, h: 26, delay: 200 },
    console: { x: 148, y: 38, w: 120, d: 96, z: BZ, h: 22, delay: 80 },
    screen: { x: 158, y: 48, w: 74, d: 76, z: BZ + 22, h: 1.2, delay: 140 },
    slot: { x: 240, y: 52, w: 20, d: 42, z: BZ + 22, h: 3, delay: 140 },
  };
}

function labCodePose(): Group {
  const lineWidths = [46, 30, 52, 36];
  const g: Group = {
    tray: { x: 20, y: 44, w: 72, d: 76, z: BZ, h: 6 },
    q0: { x: 28, y: 56, w: 12, d: 26, z: BZ + 6, h: 20 },
    q1: { x: 46, y: 56, w: 12, d: 26, z: BZ + 6, h: 20 },
    q2: { x: 64, y: 56, w: 12, d: 26, z: BZ + 6, h: 20 },
    console: { x: 118, y: 34, w: 148, d: 108, z: BZ, h: 24 },
    screen: { x: 128, y: 44, w: 96, d: 88, z: BZ + 24, h: 1.4, delay: 60 },
    slot: { x: 234, y: 50, w: 22, d: 46, z: BZ + 24, h: 3, delay: 60 },
    "ticket-card": { x: 238, y: 58, w: 14, d: 30, z: BZ + 27, h: 18, delay: 180 },
  };
  lineWidths.forEach((w, k) => {
    g[`ln${k}`] = {
      x: 136,
      y: 56 + k * 16,
      w,
      d: 5,
      z: BZ + 25.4,
      h: 0.9,
      delay: 240 + k * 90,
    };
  });
  g.cursor = {
    x: 136 + lineWidths[3]! + 4,
    y: 56 + 3 * 16,
    w: 3.5,
    d: 5,
    z: BZ + 25.4,
    h: 0.9,
    delay: 620,
  };
  return g;
}

function labTestsPose(): Group {
  const lampOffsets: Array<[number, number]> = [
    [20, 20],
    [58, 20],
    [20, 58],
    [58, 58],
  ];
  const g: Group = {
    console: { x: 26, y: 40, w: 112, d: 92, z: BZ, h: 20 },
    screen: { x: 35, y: 49, w: 68, d: 74, z: BZ + 20, h: 1.2 },
    slot: { x: 110, y: 54, w: 18, d: 38, z: BZ + 20, h: 2.5 },
    "ticket-card": { x: 113, y: 60, w: 12, d: 26, z: BZ + 22.5, h: 14 },
    ln0: { x: 42, y: 58, w: 42, d: 4.5, z: BZ + 21.2, h: 0.8 },
    ln1: { x: 42, y: 72, w: 28, d: 4.5, z: BZ + 21.2, h: 0.8 },
    ln2: { x: 42, y: 86, w: 48, d: 4.5, z: BZ + 21.2, h: 0.8 },
    ln3: { x: 42, y: 100, w: 34, d: 4.5, z: BZ + 21.2, h: 0.8 },
    tester: { x: 178, y: 44, w: 78, d: 78, z: BZ, h: 50, delay: 80 },
  };
  lampOffsets.forEach(([ox, oy], k) => {
    g[`lamp${k}`] = {
      x: 178 + ox - 8,
      y: 44 + oy - 8,
      w: 16,
      d: 16,
      z: BZ + 50,
      h: 5,
      g: 1,
      delays: { g: 300 + k * 140 },
    };
  });
  return g;
}

function labDeployPose(): Group {
  const lampOffsets: Array<[number, number]> = [
    [18, 18],
    [52, 18],
    [18, 52],
    [52, 52],
  ];
  const g: Group = {
    tester: { x: 26, y: 48, w: 70, d: 70, z: BZ, h: 44 },
    "prod-srv": { x: 130, y: 44, w: 86, d: 78, z: BZ, h: 42, delay: 120 },
  };
  lampOffsets.forEach(([ox, oy], k) => {
    g[`lamp${k}`] = {
      x: 26 + ox - 7,
      y: 48 + oy - 7,
      w: 14,
      d: 14,
      z: BZ + 44,
      h: 4,
      g: 1,
    };
  });
  for (let k = 0; k < 3; k++) {
    g[`coin${k}`] = {
      x: 234,
      y: 62,
      w: 40,
      d: 40,
      z: BZ + k * 7,
      h: 6.2,
      delay: 260 + k * 120,
    };
  }
  return g;
}

const LAB_PART_TO_STEP: Record<string, number> = {
  tray: 0,
  q0: 0,
  q1: 0,
  q2: 0,
  "ticket-card": 0,
  console: 1,
  screen: 1,
  slot: 1,
  tester: 2,
  lamp0: 2,
  lamp1: 2,
  lamp2: 2,
  lamp3: 2,
  "prod-srv": 3,
  coin0: 3,
  coin1: 3,
  coin2: 3,
};

function createLabPipelineScene(
  ticket: ProLabTicket,
  testFailed: boolean,
): Scene {
  const typeTone = TYPE_ACCENTS[ticket.type].calloutTone;
  return makeScene({
    parts: LAB_PARTS,
    fit: LIVE_FIT,
    height: 340,
    headroom: 40,
    poses: [labBacklogPose(), labCodePose(), labTestsPose(), labDeployPose()],
    wires: [
      {
        id: "w-ci",
        points: [
          [138, 86, BZ + 0.6],
          [178, 86, BZ + 0.6],
        ],
        steps: [2],
        tone: "brand",
      },
      {
        id: "w-cd",
        points: [
          [96, 83, BZ + 0.6],
          [130, 83, BZ + 0.6],
        ],
        steps: [3],
        tone: "ok",
      },
    ],
    callouts: [
      {
        id: "c-ticket",
        part: "ticket-card",
        text: `${ticket.code} · ${ticket.type}`,
        tone: typeTone,
        steps: [0],
        stem: 20,
      },
      {
        id: "c-code",
        part: "screen",
        text: ticket.fileName,
        tone: "brand",
        steps: [1],
        stem: 22,
      },
      {
        id: "c-tests",
        part: "tester",
        text: testFailed
          ? "falha na suíte · revise"
          : `${ticket.testCases.length} cenários CI`,
        tone: testFailed ? "danger" : "ok",
        steps: [2],
        stem: 24,
      },
      {
        id: "c-deploy",
        part: "prod-srv",
        text: `PR aprovado · +${ticket.xp} XP`,
        tone: "ok",
        steps: [3],
        stem: 22,
      },
    ],
  });
}

/* ------------------------------------------------------------------ */
/* Componente Principal ProLabClient                                   */
/* ------------------------------------------------------------------ */

export function ProLabClient() {
  const { theme, mode } = useTheme();
  const baseId = useId();

  const [filterType, setFilterType] = useState<string>("todos");
  const [selectedId, setSelectedId] = useState(PRO_LAB_TICKETS[0].id);
  const [codeByTicket, setCodeByTicket] = useState<Record<string, string>>({});
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showHarness, setShowHarness] = useState(false);
  const [specTab, setSpecTab] = useState<SpecTab>("spec");
  const [mobileView, setMobileView] = useState<MobileView>("spec");
  const [focusEditor, setFocusEditor] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liveStatus, setLiveStatus] = useState("");
  const [isDesktop, setIsDesktop] = useState(true);
  const [output, setOutput] = useState<TestRunOutput | null>(null);
  const [pipelineStep, setPipelineStep] = useState<number>(0);

  const runTestsRef = useRef<() => void>(() => {});
  const specTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    try {
      const rawSolved = window.localStorage.getItem(PRO_LAB_STORAGE_KEY);
      const parsedSolved = rawSolved ? (JSON.parse(rawSolved) as string[]) : [];
      if (rawSolved) setSolvedIds(parsedSolved);

      const rawDrafts = window.localStorage.getItem(PRO_LAB_DRAFTS_STORAGE_KEY);
      const parsedDrafts = rawDrafts
        ? (JSON.parse(rawDrafts) as Record<string, string>)
        : {};
      if (rawDrafts) setCodeByTicket(parsedDrafts);

      const first = PRO_LAB_TICKETS[0];
      if (first) {
        if (parsedSolved.includes(first.id)) {
          setPipelineStep(3);
        } else if (
          parsedDrafts[first.id] &&
          parsedDrafts[first.id]!.trim() !== first.starterCode.trim()
        ) {
          setPipelineStep(1);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const filteredTickets = useMemo(() => {
    if (filterType === "todos") return PRO_LAB_TICKETS;
    return PRO_LAB_TICKETS.filter((t) => t.type === filterType);
  }, [filterType]);

  const ticket: ProLabTicket =
    PRO_LAB_TICKETS.find((t) => t.id === selectedId) ?? PRO_LAB_TICKETS[0];

  const currentCode = codeByTicket[ticket.id] ?? ticket.starterCode;
  const isModified = currentCode.trim() !== ticket.starterCode.trim();
  const isSolved = solvedIds.includes(ticket.id);
  const overallPct = Math.round((solvedIds.length / PRO_LAB_TICKETS.length) * 100);
  const overallLit = Math.round((solvedIds.length / PRO_LAB_TICKETS.length) * 12);

  const earnedXp = useMemo(
    () =>
      PRO_LAB_TICKETS.filter((t) => solvedIds.includes(t.id)).reduce(
        (sum, t) => sum + t.xp,
        0,
      ),
    [solvedIds],
  );
  const totalXp = useMemo(
    () => PRO_LAB_TICKETS.reduce((sum, t) => sum + t.xp, 0),
    [],
  );
  const isDarkTheme = (theme ?? mode) === "dark";

  const labScene = useMemo(
    () => createLabPipelineScene(ticket, Boolean(output && !output.passed)),
    [ticket, output],
  );

  const nextTicket = useMemo(() => {
    const currentIdx = PRO_LAB_TICKETS.findIndex((t) => t.id === ticket.id);
    const unsolvedAfter = PRO_LAB_TICKETS.slice(currentIdx + 1).find(
      (t) => !solvedIds.includes(t.id),
    );
    if (unsolvedAfter) return unsolvedAfter;
    const anyUnsolved = PRO_LAB_TICKETS.find(
      (t) => t.id !== ticket.id && !solvedIds.includes(t.id),
    );
    if (anyUnsolved) return anyUnsolved;
    return PRO_LAB_TICKETS[(currentIdx + 1) % PRO_LAB_TICKETS.length];
  }, [ticket.id, solvedIds]);

  const saveDraft = useCallback(
    (ticketId: string, nextCode: string) => {
      setCodeByTicket((prev) => {
        const updated = { ...prev, [ticketId]: nextCode };
        try {
          window.localStorage.setItem(
            PRO_LAB_DRAFTS_STORAGE_KEY,
            JSON.stringify(updated),
          );
        } catch {
          // ignore storage errors
        }
        return updated;
      });
      if (nextCode.trim() !== ticket.starterCode.trim()) {
        setPipelineStep((prev) => (prev === 0 ? 1 : prev));
      }
    },
    [ticket.starterCode],
  );

  function handleSelectTicket(id: string) {
    setSelectedId(id);
    setOutput(null);
    setShowHint(false);
    setShowHarness(false);
    setSpecTab("spec");
    setDrawerOpen(false);
    const picked = PRO_LAB_TICKETS.find((t) => t.id === id);
    if (picked) {
      setLiveStatus(`Ticket ${picked.code} selecionado: ${picked.title}`);
      if (solvedIds.includes(id)) {
        setPipelineStep(3);
      } else {
        const draft = codeByTicket[id];
        setPipelineStep(draft && draft.trim() !== picked.starterCode.trim() ? 1 : 0);
      }
    }
  }

  function handleResetCode() {
    saveDraft(ticket.id, ticket.starterCode);
    setOutput(null);
    setPipelineStep(isSolved ? 3 : 0);
    setLiveStatus("Código restaurado para o estado inicial do ticket.");
  }

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setLiveStatus("Código copiado para a área de transferência.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setLiveStatus("Não foi possível copiar o código.");
    }
  }

  const handleRunTests = useCallback(async () => {
    setRunning(true);
    setOutput(null);
    setPipelineStep(2);
    const startedAt = performance.now();
    try {
      const fullCode = `${currentCode}\n\n${ticket.testHarness}`;
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: ticket.language,
          code: fullCode,
          mode: "run",
        }),
      });
      const data = (await res.json()) as {
        stdout?: string;
        stderr?: string;
        error?: string;
        code?: number;
      };

      const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
      const stdout = data.stdout ?? "";
      const stderr = data.stderr ?? data.error ?? "";
      const passed = data.code === 0 && stdout.includes(ticket.expectedMarker);

      setOutput({
        passed,
        durationMs,
        log: passed
          ? "Todos os critérios de aceite foram validados pelos testes automatizados."
          : stderr || stdout || "Os testes falharam. Revise os critérios de aceite.",
      });

      setPipelineStep(passed ? 3 : 2);

      setLiveStatus(
        passed
          ? `Todos os testes passaram para o ticket ${ticket.code}.`
          : `Os testes falharam para o ticket ${ticket.code}.`,
      );

      if (passed && !solvedIds.includes(ticket.id)) {
        const next = [...solvedIds, ticket.id];
        setSolvedIds(next);
        try {
          window.localStorage.setItem(PRO_LAB_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        toast.success(`Demanda ${ticket.code} aprovada!`, {
          description: `+${ticket.xp} XP de referência no Laboratório Profissional`,
        });
      }
    } catch {
      setOutput({
        passed: false,
        durationMs: Math.max(1, Math.round(performance.now() - startedAt)),
        log: "Erro ao comunicar com o executor de testes. Tente novamente.",
      });
      setPipelineStep(2);
      setLiveStatus("Erro ao comunicar com o executor de testes.");
    } finally {
      setRunning(false);
    }
  }, [currentCode, solvedIds, ticket]);

  useEffect(() => {
    runTestsRef.current = () => {
      void handleRunTests();
    };
  }, [handleRunTests]);

  const handleEditorMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runTestsRef.current();
    });
  };

  function handleSpecTabKeyDown(e: KeyboardEvent, idx: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIdx = idx === 0 ? 1 : 0;
      setSpecTab(nextIdx === 0 ? "spec" : "tests");
      specTabRefs.current[nextIdx]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setSpecTab("spec");
      specTabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setSpecTab("tests");
      specTabRefs.current[1]?.focus();
    }
  }

  /* -------------------------------------------------------------------------
     PAINEL ESQUERDO: ESPECIFICAÇÃO DO TICKET & CASOS DE TESTE
     ------------------------------------------------------------------------- */
  const specPaneContent = (
    <div
      className="flex h-full flex-col overflow-hidden"
      style={{ background: "var(--iso-paper)" }}
    >
      {/* Cabeçalho do Ticket */}
      <div className={`border-b ${s.line} px-5 py-4 space-y-3 shrink-0`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`${s.mono} text-sm font-extrabold`}
              style={{ color: "var(--iso-brand-left)" }}
            >
              {ticket.code}
            </span>
            <span
              className={s.pill}
              style={{ color: TYPE_ACCENTS[ticket.type].color }}
            >
              {ticket.type}
            </span>
            <span
              className={s.pill}
              style={{ color: PRIORITY_COLORS[ticket.priority] }}
            >
              {ticket.priority}
            </span>
          </div>

          {isSolved ? (
            <span
              className={s.pill}
              style={{
                color: "var(--iso-ok-left)",
                borderColor:
                  "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                background:
                  "color-mix(in oklab, var(--iso-ok-left) 10%, var(--iso-paper))",
              }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Aprovado
            </span>
          ) : (
            <span
              className={`${s.mono} ${s.muted} inline-flex items-center gap-1 text-xs tabular-nums`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              ~{ticket.estimatedMin} min
            </span>
          )}
        </div>

        <h2 className="text-base font-extrabold leading-snug tracking-tight sm:text-lg">
          {ticket.title}
        </h2>

        <div className={`flex flex-wrap items-center gap-2 text-xs ${s.muted}`}>
          <span className={`${s.tag} uppercase`}>{ticket.language}</span>
          <span>·</span>
          <span>{ticket.difficulty}</span>
          <span>·</span>
          <span className={`${s.mono} font-bold`} style={{ color: "var(--iso-text)" }}>
            +{ticket.xp} XP
          </span>
        </div>
      </div>

      {/* Abas da Especificação (WAI-ARIA Tabs) */}
      <div
        role="tablist"
        aria-label="Detalhes da demanda"
        className={`no-scrollbar flex items-center gap-1 overflow-x-auto border-b ${s.line} px-3 py-1.5 shrink-0`}
        style={{ background: "var(--iso-stage)" }}
      >
        {(
          [
            { id: "spec", label: "Especificação", icon: ListTodo },
            {
              id: "tests",
              label: `Casos de Teste (${ticket.testCases.length})`,
              icon: FlaskConical,
            },
          ] as const
        ).map((tab, idx) => {
          const selected = specTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                specTabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setSpecTab(tab.id)}
              onKeyDown={(e) => handleSpecTabKeyDown(e, idx)}
              className={`${s.topnavItem} ${selected ? s.topnavOn : ""} shrink-0 whitespace-nowrap cursor-pointer`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Conteúdo das Abas */}
      <div className="flex-1 overflow-y-auto thin-scrollbar">
        {/* Painel 1: Especificação */}
        <div
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-spec`}
          hidden={specTab !== "spec"}
          tabIndex={specTab === "spec" ? 0 : undefined}
        >
          <div className="space-y-5 p-5">
            <div className="space-y-1.5">
              <h3
                className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
              >
                Contexto de negócio
              </h3>
              <p className="text-sm leading-relaxed">{ticket.context}</p>
            </div>

            <div className={`${s.item} space-y-3`}>
              <div className="flex items-center justify-between gap-2">
                <h3
                  className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                >
                  Critérios de aceite
                </h3>
                <span className={`${s.mono} ${s.muted} text-[11px] font-bold tabular-nums`}>
                  {isSolved || output?.passed
                    ? `${ticket.acceptanceCriteria.length}/${ticket.acceptanceCriteria.length} ok`
                    : `${ticket.acceptanceCriteria.length} requisitos`}
                </span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-[13px]">
                {ticket.acceptanceCriteria.map((criterion, idx) => {
                  const met = isSolved || Boolean(output?.passed);
                  return (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 transition-colors"
                        style={{
                          color: met ? "var(--iso-ok-left)" : "var(--iso-text-muted)",
                          opacity: met ? 1 : 0.5,
                        }}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{criterion}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Dica do Tech Lead */}
            <div className={`rounded-xl border ${s.line} overflow-hidden`}>
              <button
                type="button"
                aria-expanded={showHint}
                onClick={() => setShowHint((v) => !v)}
                className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold transition hover:opacity-85 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Lightbulb
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--iso-warn-left)" }}
                    aria-hidden="true"
                  />
                  <span>Dica do Tech Lead</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 ${s.muted} transition-transform ${
                    showHint ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {showHint && (
                <div className={`border-t ${s.line} ${s.note} !rounded-none px-4 py-3 text-xs leading-relaxed sm:text-[13px]`}>
                  {ticket.hint}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Painel 2: Casos de Teste */}
        <div
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-tests`}
          hidden={specTab !== "tests"}
          tabIndex={specTab === "tests" ? 0 : undefined}
        >
          <div className="space-y-4 p-5">
            <p className={`text-xs leading-relaxed ${s.muted}`}>
              Ao clicar em <strong style={{ color: "var(--iso-text)" }}>Rodar Testes</strong> (ou{" "}
              <kbd className={s.kbd}>Ctrl+Enter</kbd>), sua implementação é validada
              automaticamente contra os cenários abaixo:
            </p>

            <ul className="space-y-2">
              {ticket.testCases.map((tc, idx) => (
                <li key={idx} className={`${s.item} flex items-start gap-2.5 text-xs`}>
                  <span
                    className={`${s.mono} mt-0.5 shrink-0 text-[10.5px] font-bold`}
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    T{idx + 1}
                  </span>
                  <span className="leading-relaxed">{tc}</span>
                </li>
              ))}
            </ul>

            <div className={`rounded-xl border ${s.line} overflow-hidden`}>
              <button
                type="button"
                aria-expanded={showHarness}
                onClick={() => setShowHarness((v) => !v)}
                className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-xs font-semibold transition hover:opacity-85 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <FileCode2
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--iso-brand-left)" }}
                    aria-hidden="true"
                  />
                  <span>Inspecionar código dos testes</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 ${s.muted} transition-transform ${
                    showHarness ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {showHarness && (
                <pre
                  className={`${s.code} ${s.mono} !rounded-none !border-x-0 !border-b-0`}
                  style={{ maxHeight: "220px" }}
                >
                  <code>{ticket.testHarness.trim()}</code>
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  /* -------------------------------------------------------------------------
     PAINEL DIREITO: EDITOR MONACO + CONSOLE DE TESTES INTEGRADO
     ------------------------------------------------------------------------- */
  const editorPaneContent = (
    <div
      className="flex h-full flex-col overflow-hidden"
      style={{ background: "var(--iso-paper)" }}
    >
      {/* Toolbar do Editor */}
      <div
        role="toolbar"
        aria-label="Ações do editor de código"
        className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-3.5 py-2 shrink-0`}
        style={{ background: "var(--iso-stage)" }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Code2
            className="h-4 w-4 shrink-0"
            style={{ color: "var(--iso-brand-left)" }}
            aria-hidden="true"
          />
          <span className={`${s.mono} truncate text-xs font-bold`}>
            {ticket.fileName}
          </span>
          {isModified && (
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: "var(--iso-warn-left)" }}
              title="Alterações salvas localmente"
              aria-label="Arquivo modificado"
            />
          )}
        </div>

        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Controles de execução"
        >
          <button
            type="button"
            onClick={() => void handleCopyCode()}
            className={`${s.btn} !px-2.5 !py-1.5 !text-xs cursor-pointer`}
          >
            {copied ? (
              <Check
                className="h-3.5 w-3.5"
                style={{ color: "var(--iso-ok-left)" }}
                aria-hidden="true"
              />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? "Copiado" : "Copiar"}</span>
          </button>

          <button
            type="button"
            disabled={!isModified}
            onClick={handleResetCode}
            className={`${s.btn} !px-2.5 !py-1.5 !text-xs cursor-pointer`}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resetar</span>
          </button>

          <button
            type="button"
            disabled={running}
            onClick={() => void handleRunTests()}
            className={`${s.btnBrand} !px-3 !py-1.5 !text-xs cursor-pointer`}
          >
            {running ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{running ? "Validando..." : "Rodar Testes"}</span>
          </button>
        </div>
      </div>

      {/* Editor Monaco */}
      <div className="min-h-[340px] w-full flex-1">
        <Editor
          height="100%"
          language={ticket.language === "java" ? "java" : "javascript"}
          theme={isDarkTheme ? "vs-dark" : "vs"}
          value={currentCode}
          onMount={handleEditorMount}
          onChange={(val) => saveDraft(ticket.id, val ?? "")}
          options={{
            minimap: { enabled: false },
            fontSize: 13.5,
            lineHeight: 22,
            scrollBeyondLastLine: false,
            padding: { top: 14, bottom: 14 },
            tabSize: 2,
            automaticLayout: true,
            renderLineHighlight: "line",
          }}
        />
      </div>

      {/* Console Integrado de Testes */}
      <div
        className={`border-t ${s.line} px-4 py-3 shrink-0`}
        style={{ background: "var(--iso-stage)" }}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <div
            className={`${s.mono} ${s.muted} flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.12em]`}
          >
            <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Saída dos Testes</span>
          </div>
          {output ? (
            <span className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
              {output.durationMs}ms
            </span>
          ) : (
            <span className={`hidden text-[11px] sm:inline ${s.muted}`}>
              Atalho: <kbd className={s.kbd}>Ctrl+Enter</kbd>
            </span>
          )}
        </div>

        {!output ? (
          <p className={`text-xs ${s.muted}`}>
            Edite o código acima e clique em{" "}
            <strong style={{ color: "var(--iso-text)" }}>Rodar Testes</strong> para validar
            os critérios de aceite na bancada.
          </p>
        ) : output.passed ? (
          <div className={`${s.good} flex-col justify-between gap-3 sm:flex-row sm:items-center`}>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-xs font-bold">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>PR Aprovado · Todos os testes passaram (+{ticket.xp} XP)</span>
              </div>
              <p className="text-xs" style={{ color: "var(--iso-text)" }}>
                {output.log}
              </p>
            </div>
            {nextTicket && nextTicket.id !== ticket.id && (
              <button
                type="button"
                onClick={() => handleSelectTicket(nextTicket.id)}
                className={`${s.btnBrand} shrink-0 !px-3 !py-1.5 !text-xs cursor-pointer`}
              >
                <span>Próximo: {nextTicket.code}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        ) : (
          <div className={`${s.bad} flex-col gap-2`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold">
                <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Testes falharam</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSpecTab("spec");
                  setShowHint(true);
                  if (!isDesktop) setMobileView("spec");
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold underline hover:opacity-80 cursor-pointer"
              >
                <Lightbulb className="h-3 w-3" aria-hidden="true" />
                Ver dica do Tech Lead
              </button>
            </div>
            <pre
              className={`${s.mono} max-h-28 overflow-y-auto whitespace-pre-wrap text-[12px] thin-scrollbar`}
              style={{ color: "var(--iso-text)" }}
            >
              {output.log}
            </pre>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <p role="status" aria-live="polite" className="sr-only">
        {liveStatus}
      </p>

      {/* ---------------- CABEÇALHO DE ENGENHARIA + BANCADA DE PRODUÇÃO ---------------- */}
      <section className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.95fr)] lg:items-stretch">
        {/* Esquerda: Sprint HUD, Filtros e Seletor de Tickets */}
        <div
          className={`${s.card} flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5`}
          style={{
            ["--acc" as string]:
              overallPct === 100 ? "var(--iso-ok-left)" : "var(--iso-brand-left)",
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={s.pillBrand}>
                  <Briefcase className="h-3 w-3" aria-hidden="true" />
                  Lab Pro · Sprint Ativa
                </span>
                <span className={s.pill}>
                  {solvedIds.length}/{PRO_LAB_TICKETS.length} entregues
                </span>
                <span className={s.pill}>
                  <Sparkles
                    className="h-3 w-3"
                    style={{ color: "var(--iso-warn-left)" }}
                    aria-hidden="true"
                  />
                  {earnedXp}/{totalXp} XP
                </span>
              </div>

              <h1 className="text-xl font-black tracking-tight sm:text-2xl">
                Laboratório Profissional
              </h1>
              <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                Demandas simuladas de produção com critérios de aceite e suíte automatizada de
                validação.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className={`${s.btn} !px-3 !py-1.5 !text-xs cursor-pointer`}
              >
                <ListTodo className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Backlog ({PRO_LAB_TICKETS.length})</span>
              </button>

              {isDesktop && (
                <button
                  type="button"
                  aria-pressed={focusEditor}
                  onClick={() => setFocusEditor((v) => !v)}
                  className={`${s.btn} !px-3 !py-1.5 !text-xs cursor-pointer`}
                >
                  {focusEditor ? (
                    <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{focusEditor ? "Dividir tela" : "Foco no código"}</span>
                </button>
              )}
            </div>
          </div>

          {/* Medidor de progresso da Sprint */}
          <div className="space-y-1.5">
            <div className={s.meter} aria-hidden="true">
              {Array.from({ length: 12 }).map((_, k) => (
                <span key={k} data-on={k < overallLit ? "" : undefined} />
              ))}
            </div>
            <div className={`${s.mono} ${s.muted} flex items-center justify-between text-[10.5px]`}>
              <span>Progresso da sprint</span>
              <span className="font-bold tabular-nums" style={{ color: "var(--iso-text)" }}>
                {overallPct}% concluído
              </span>
            </div>
          </div>

          {/* Filtro por tipo + Seletor rápido de tickets */}
          <div className={`space-y-2.5 border-t ${s.line} pt-3`}>
            <div
              className="no-scrollbar flex items-center gap-1 overflow-x-auto"
              role="group"
              aria-label="Filtrar tickets por categoria"
            >
              {FILTER_OPTIONS.map((opt) => {
                const count =
                  opt.value === "todos"
                    ? PRO_LAB_TICKETS.length
                    : PRO_LAB_TICKETS.filter((t) => t.type === opt.value).length;
                const active = filterType === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilterType(opt.value)}
                    className={`${s.topnavItem} ${
                      active ? s.topnavOn : ""
                    } shrink-0 whitespace-nowrap !py-1 cursor-pointer`}
                  >
                    <span>{opt.label}</span>
                    <span className={`${s.mono} text-[10px] opacity-75`}>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {filteredTickets.map((t) => {
                const active = t.id === ticket.id;
                const done = solvedIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTicket(t.id)}
                    className={`${s.opt} ${
                      active ? s.optOn : ""
                    } shrink-0 inline-flex items-center gap-1.5 !py-1.5 !px-2.5 cursor-pointer`}
                  >
                    <span
                      className={`${s.mono} text-[11px] font-bold`}
                      style={active ? { color: "var(--iso-brand-left)" } : undefined}
                    >
                      {t.code}
                    </span>
                    <span className="max-w-[165px] truncate text-xs">{t.title}</span>
                    {done && (
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--iso-ok-left)" }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Direita: Bancada Isométrica Compacta de Engenharia */}
        <div className={`${s.stage} flex min-w-0 flex-col justify-between overflow-hidden`}>
          <div
            className={`flex items-center justify-between gap-2 border-b ${s.line} px-3.5 py-2`}
          >
            <span className={s.pill}>Pipeline de Produção</span>
            <span className={`${s.mono} ${s.muted} truncate text-[11px]`}>
              {PIPELINE_STEPS[pipelineStep]?.fullLabel}
            </span>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-3 py-1.5">
            <div className="w-full max-w-[255px]">
              <BenchFigure
                scene={labScene}
                step={pipelineStep}
                tilt
                label={`Fluxo de engenharia: ${PIPELINE_STEPS[pipelineStep]?.fullLabel}`}
                onPartClick={(partId) => {
                  const next = LAB_PART_TO_STEP[partId];
                  if (next !== undefined) setPipelineStep(next);
                }}
              />
            </div>
          </div>

          <ol
            className={`grid grid-cols-4 gap-1.5 border-t ${s.line} px-3.5 py-2`}
            aria-label="Etapas do fluxo de engenharia"
          >
            {PIPELINE_STEPS.map((st, idx) => {
              const active = idx === pipelineStep;
              const passedStep = idx < pipelineStep || (idx === 3 && isSolved);
              return (
                <li key={st.tag}>
                  <button
                    type="button"
                    onClick={() => setPipelineStep(idx)}
                    aria-current={active ? "step" : undefined}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className={s.step}>
                      <div
                        className={s.stepFill}
                        style={{
                          transform: active || passedStep ? "scaleX(1)" : "scaleX(0)",
                          background:
                            isSolved && idx === 3
                              ? "var(--iso-ok-left)"
                              : undefined,
                        }}
                      />
                    </div>
                    <span
                      className={`${s.mono} mt-1 block truncate text-[10px] font-bold uppercase tracking-[0.08em] ${
                        active ? "" : s.muted
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} {st.tag}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---------------- SELETOR MOBILE (ESPECIFICAÇÃO VS CÓDIGO) ---------------- */}
      {!isDesktop && (
        <div
          role="tablist"
          aria-label="Alternar entre especificação e editor"
          className={`${s.card} grid grid-cols-2 gap-1 p-1`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "spec"}
            onClick={() => setMobileView("spec")}
            className={`${s.topnavItem} ${
              mobileView === "spec" ? s.topnavOn : ""
            } justify-center !py-2 cursor-pointer`}
          >
            Especificação
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "editor"}
            onClick={() => setMobileView("editor")}
            className={`${s.topnavItem} ${
              mobileView === "editor" ? s.topnavOn : ""
            } justify-center !py-2 cursor-pointer`}
          >
            Código & Testes
          </button>
        </div>
      )}

      {/* ---------------- WORKBENCH PRINCIPAL (SPLITPANE) ---------------- */}
      <div
        className={`${s.card} overflow-hidden lg:h-[calc(100dvh-21rem)] lg:min-h-[540px]`}
      >
        {isDesktop ? (
          focusEditor ? (
            editorPaneContent
          ) : (
            <SplitPane
              direction="horizontal"
              defaultSplit={42}
              minFirst={28}
              maxFirst={60}
              withHandle
              collapsible
              showCollapseButtons
              storageKey="formacao_pro_lab_split_v2"
              className="h-full"
              first={specPaneContent}
              second={editorPaneContent}
            />
          )
        ) : mobileView === "spec" ? (
          specPaneContent
        ) : (
          editorPaneContent
        )}
      </div>

      {/* ---------------- DRAWER DO BACKLOG COMPLETO ---------------- */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        size="sm"
        title="Backlog da Sprint"
        description={`${solvedIds.length} de ${PRO_LAB_TICKETS.length} demandas entregues (${earnedXp} XP)`}
      >
        <div
          className={`${s.root} space-y-2.5`}
          style={{ minHeight: "auto", background: "transparent" }}
        >
          {PRO_LAB_TICKETS.map((t) => {
            const active = t.id === ticket.id;
            const done = solvedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTicket(t.id)}
                className={`${s.opt} ${
                  active ? s.optOn : ""
                } w-full !rounded-xl !p-3.5 text-left cursor-pointer`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`${s.mono} text-xs font-extrabold`}
                      style={{ color: "var(--iso-brand-left)" }}
                    >
                      {t.code}
                    </span>
                    <span
                      className={s.pill}
                      style={{ color: TYPE_ACCENTS[t.type].color }}
                    >
                      {t.type}
                    </span>
                    <span className={`${s.tag} uppercase`}>{t.language}</span>
                  </div>
                  {done && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--iso-ok-left)" }}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="text-sm font-bold leading-snug">{t.title}</p>
                <div
                  className={`${s.mono} ${s.muted} mt-2 flex items-center justify-between text-[11px]`}
                >
                  <span>
                    {t.difficulty} · ~{t.estimatedMin} min
                  </span>
                  <span className="font-bold" style={{ color: "var(--iso-text)" }}>
                    +{t.xp} XP
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </Drawer>
    </div>
  );
}
