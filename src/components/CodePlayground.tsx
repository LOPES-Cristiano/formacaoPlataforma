"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Editor, { type OnMount } from "@monaco-editor/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Bug,
  Check,
  CheckCircle2,
  ChevronFirst,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  FastForward,
  FolderTree,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Save,
  SplitSquareHorizontal,
  Square,
  Terminal,
  X,
} from "lucide-react";
import { Badge, Button, Confirm, Kbd, KbdGroup, SplitPane, toast, useTheme } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { runBashScript } from "@/lib/bash-simulator";
import { translateSandboxError } from "@/lib/error-translator";
import type { DebugResult, DebugStep } from "@/lib/java-debugger";
import { FileExplorerTree, type WorkspaceFile } from "@/components/FileExplorerTree";
import {
  registerMonacoLanguageEnhancements,
  syncWorkspaceMonacoModels,
} from "@/lib/monaco-completions";

interface CodePlaygroundProps {
  language: "java" | "javascript" | "html" | "bash";
  starterCode: string;
  starterCss?: string;
  starterJs?: string;
  fixtures?: Record<string, string>;
  expectedOutput?: string;
  nextExerciseHref?: string | null;
  trilhaSlug?: string;
  exercicioSlug?: string;
  exercicioTitulo?: string;
}

type WebTab = "html" | "css" | "js";

const QUICK_SYMBOLS_CODE = ["{", "}", "(", ")", ";", "=", '"', "'", "[", "]", "=>", "|"];
const QUICK_SYMBOLS_WEB = ["<", ">", "/", "=", '"', ":", ";", "{", "}", ".", "#", "-"];
const FONT_SIZE_KEY = "formacao_editor_fontsize_v1";
const MULTI_FILE_PREFIX = "FORMACAO_FILES_V1:";

function getEntryFilePath(
  language: "java" | "javascript" | "html" | "bash",
  starterCode: string
): string {
  if (language === "java") {
    const match = starterCode.match(/public\s+class\s+(\w+)/);
    return `${match?.[1] ?? "Main"}.java`;
  }
  if (language === "html") return "index.html";
  if (language === "bash") return "script.sh";
  return "index.js";
}

function buildInitialWorkspaceFiles(
  language: "java" | "javascript" | "html" | "bash",
  starterCode: string,
  starterCss?: string,
  starterJs?: string,
  fixtures?: Record<string, string>
): WorkspaceFile[] {
  const entryPath = getEntryFilePath(language, starterCode);
  const list: WorkspaceFile[] = [{ path: entryPath, content: starterCode, isEntry: true }];

  if (language === "html") {
    if (starterCss !== undefined) {
      list.push({ path: "style.css", content: starterCss });
    }
    if (starterJs !== undefined) {
      list.push({ path: "script.js", content: starterJs });
    }
  }

  if (fixtures) {
    for (const key of Object.keys(fixtures).sort()) {
      if (key === "__modes__") continue;
      list.push({ path: key, content: fixtures[key] ?? "", readOnly: true });
    }
  }

  return list;
}

function buildNewFileTemplate(filePath: string): string {
  const parts = filePath.split("/").filter(Boolean);
  const fileName = parts[parts.length - 1] ?? filePath;
  const folderParts = parts.slice(0, -1);

  if (fileName.endsWith(".java")) {
    const rawName = fileName.replace(/\.java$/i, "").replace(/[^a-zA-Z0-9_]/g, "");
    const className = rawName ? rawName[0].toUpperCase() + rawName.slice(1) : "NovaClasse";
    const pkgLine = folderParts.length > 0 ? `package ${folderParts.join(".")};\n\n` : "";
    return `${pkgLine}public class ${className} {\n    \n}\n`;
  }
  if (fileName.endsWith(".js") || fileName.endsWith(".mjs")) {
    return `// ${fileName}\n`;
  }
  if (fileName.endsWith(".css")) {
    return `/* ${fileName} */\n`;
  }
  if (fileName.endsWith(".html")) {
    return `<!-- ${fileName} -->\n`;
  }
  if (fileName.endsWith(".sh")) {
    return `#!/bin/bash\n`;
  }
  return "";
}

function getMonacoLanguageForPath(
  filePath: string,
  fallbackLanguage: "java" | "javascript" | "html" | "bash"
): string {
  const lower = filePath.toLowerCase();
  if (lower.endsWith(".java")) return "java";
  if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "javascript";
  if (lower.endsWith(".ts")) return "typescript";
  if (lower.endsWith(".html")) return "html";
  if (lower.endsWith(".css")) return "css";
  if (lower.endsWith(".json")) return "json";
  if (lower.endsWith(".yml") || lower.endsWith(".yaml")) return "yaml";
  if (lower.endsWith(".sh")) return "shell";
  if (fallbackLanguage === "bash") return "shell";
  return fallbackLanguage;
}

function buildWebSrcDoc(html: string, css: string, js: string): string {
  const safeCss = css.replace(/<\/style/gi, "<\\/style");
  const safeJs = js.replace(/<\/script/gi, "<\\/script");
  const styleTag = safeCss.trim()
    ? `<style data-source="style.css">\n${safeCss}\n</style>`
    : "";
  const scriptTag = safeJs.trim()
    ? `<script data-source="script.js">\n${safeJs}\n</script>`
    : "";

  let cssReplaced = false;
  let doc = html.replace(
    /<link\b[^>]*\bhref\s*=\s*["'](?:\.\/)?style\.css["'][^>]*\/?>/gi,
    () => {
      if (cssReplaced) return "";
      cssReplaced = true;
      return styleTag;
    }
  );

  if (!cssReplaced && styleTag) {
    if (/<\/head>/i.test(doc)) {
      doc = doc.replace(/<\/head>/i, `${styleTag}\n</head>`);
    } else {
      doc = `${styleTag}\n${doc}`;
    }
  }

  let jsReplaced = false;
  doc = doc.replace(
    /<script\b[^>]*\bsrc\s*=\s*["'](?:\.\/)?script\.js["'][^>]*>\s*<\/script>/gi,
    () => {
      if (jsReplaced) return "";
      jsReplaced = true;
      return scriptTag;
    }
  );

  if (!jsReplaced && scriptTag) {
    if (/<\/body>/i.test(doc)) {
      doc = doc.replace(/<\/body>/i, `${scriptTag}\n</body>`);
    } else {
      doc = `${doc}\n${scriptTag}`;
    }
  }

  return doc;
}

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

function formatExecutionError(raw: string, language?: string): string {
  const cleaned = raw
    .replace(/\/tmp\/sandbox-[^/]+\//g, "")
    .replace(/[A-Za-z]:\\[^\s:]+\\formacao-exec-[^\\]+\\/g, "")
    .trim();

  const friendly = translateSandboxError(cleaned, language);
  if (friendly) {
    return `${cleaned}\n\n💡 ${friendly.title}: ${friendly.explanation}\n👉 Como corrigir: ${friendly.tip}`;
  }

  return cleaned;
}

export function CodePlayground({
  language,
  starterCode,
  starterCss,
  starterJs,
  fixtures,
  expectedOutput,
  nextExerciseHref,
  trilhaSlug,
  exercicioSlug,
  exercicioTitulo,
}: CodePlaygroundProps) {
  const { theme } = useTheme();
  const { getExerciseProgress, recordCodeExecution, saveExerciseProgress } = usePlatform();

  const isWeb = language === "html";
  const isBash = language === "bash";
  const isJava = language === "java";
  const hasCssTab = isWeb && starterCss !== undefined;
  const hasJsTab = isWeb && starterJs !== undefined;

  const entryFilePath = useMemo(
    () => getEntryFilePath(language, starterCode),
    [language, starterCode]
  );

  const defaultExtension = useMemo(() => {
    if (isJava) return ".java";
    if (isBash) return ".sh";
    if (isWeb) return ".html";
    return ".js";
  }, [isBash, isJava, isWeb]);

  const initialFiles = useMemo(
    () => buildInitialWorkspaceFiles(language, starterCode, starterCss, starterJs, fixtures),
    [fixtures, language, starterCode, starterCss, starterJs]
  );

  const [files, setFiles] = useState<WorkspaceFile[]>(initialFiles);
  const [folders, setFolders] = useState<string[]>([]);
  const [activePath, setActivePath] = useState<string>(entryFilePath);
  const [openTabs, setOpenTabs] = useState<string[]>(() =>
    initialFiles.filter((f) => !f.readOnly).map((f) => f.path)
  );
  const [explorerOpen, setExplorerOpen] = useState(false);

  const [output, setOutput] = useState("");
  const [hasError, setHasError] = useState(false);
  const [execDurationMs, setExecDurationMs] = useState<number | null>(null);
  const [showCompare, setShowCompare] = useState(false);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mobileView, setMobileView] = useState<"editor" | "output">("editor");
  const [isDesktop, setIsDesktop] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeFile = useMemo(
    () => files.find((f) => f.path === activePath) ?? files[0],
    [activePath, files]
  );
  const entryFileObj = useMemo(
    () => files.find((f) => f.isEntry) ?? files[0],
    [files]
  );
  const code = entryFileObj?.content ?? starterCode;
  const cssCode = files.find((f) => f.path === "style.css")?.content ?? "";
  const jsCode = files.find((f) => f.path === "script.js")?.content ?? "";
  const isReadOnlyActive = Boolean(activeFile?.readOnly);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const [fontSize, setFontSize] = useState(14);
  const [draftSavedAt, setDraftSavedAt] = useState<string | null>(null);
  const [hydratedKey, setHydratedKey] = useState<string | null>(null);

  // Estado do Modo Debug (Java JDI Time-Travel)
  const [breakpoints, setBreakpoints] = useState<number[]>([]);
  const [debugSteps, setDebugSteps] = useState<DebugStep[] | null>(null);
  const [debugIdx, setDebugIdx] = useState(0);
  const [debugging, setDebugging] = useState(false);
  const [debugTruncated, setDebugTruncated] = useState(false);
  const [debugAutoPlaying, setDebugAutoPlaying] = useState(false);

  const runRef = useRef<() => void>(() => {});
  const filesRef = useRef<WorkspaceFile[]>(files);
  const editorInstanceRef = useRef<Parameters<OnMount>[0] | null>(null);
  const monacoInstanceRef = useRef<Parameters<OnMount>[1] | null>(null);
  const decorationsRef = useRef<string[]>([]);

  useEffect(() => {
    filesRef.current = files;
    if (monacoInstanceRef.current) {
      syncWorkspaceMonacoModels(monacoInstanceRef.current, files, activePath);
    }
  }, [activePath, files]);

  const exerciseKey = trilhaSlug && exercicioSlug ? `${trilhaSlug}:${exercicioSlug}` : null;
  const draftStorageKey = exerciseKey ? `formacao_draft_v1_${exerciseKey}` : null;
  const savedProgress =
    trilhaSlug && exercicioSlug ? getExerciseProgress(trilhaSlug, exercicioSlug) : undefined;

  // Hidrata preferência de fonte do editor
  useEffect(() => {
    try {
      const savedSize = Number(window.localStorage.getItem(FONT_SIZE_KEY));
      if (savedSize >= 12 && savedSize <= 22) {
        setFontSize(savedSize);
      }
    } catch {
      // ignore
    }
  }, []);

  function changeFontSize(delta: number) {
    setFontSize((prev) => {
      const next = Math.max(12, Math.min(22, prev + delta));
      try {
        window.localStorage.setItem(FONT_SIZE_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  // Hidrata rascunho local ou código enviado anteriormente
  useEffect(() => {
    const defaultTabs = initialFiles.filter((f) => !f.readOnly).map((f) => f.path);

    if (!exerciseKey) {
      setFiles(initialFiles);
      setFolders([]);
      setActivePath(entryFilePath);
      setOpenTabs(defaultTabs);
      return;
    }
    if (hydratedKey === exerciseKey) return;

    let rawSource = savedProgress?.codigo_enviado ?? null;
    if (!rawSource && draftStorageKey) {
      try {
        rawSource = window.localStorage.getItem(draftStorageKey);
      } catch {
        rawSource = null;
      }
    }

    if (rawSource) {
      if (rawSource.startsWith(MULTI_FILE_PREFIX)) {
        try {
          const parsed = JSON.parse(rawSource.slice(MULTI_FILE_PREFIX.length)) as {
            files?: { path: string; content: string }[];
            folders?: string[];
          };
          if (Array.isArray(parsed.files) && parsed.files.length > 0) {
            const readOnlyFixtures = initialFiles.filter((f) => f.readOnly);
            const restoredFiles: WorkspaceFile[] = parsed.files.map((pf) => ({
              path: pf.path,
              content: pf.content,
              isEntry: pf.path === entryFilePath,
            }));
            if (!restoredFiles.some((f) => f.path === entryFilePath)) {
              restoredFiles.unshift({
                path: entryFilePath,
                content: starterCode,
                isEntry: true,
              });
            }
            setFiles([...restoredFiles, ...readOnlyFixtures]);
            setFolders(Array.isArray(parsed.folders) ? parsed.folders : []);
            setActivePath(entryFilePath);
            setOpenTabs(restoredFiles.map((f) => f.path));
            setHydratedKey(exerciseKey);
            return;
          }
        } catch {
          // fallback para formato simples
        }
      }

      if (isWeb && rawSource.includes("<!-- FORMACAO_CSS -->")) {
        const [savedHtml, rest] = rawSource.split("<!-- FORMACAO_CSS -->");
        const [savedCssPart, savedJsPart] = (rest ?? "").split("<!-- FORMACAO_JS -->");
        setFiles(
          initialFiles.map((f) => {
            if (f.path === entryFilePath) return { ...f, content: savedHtml ?? starterCode };
            if (f.path === "style.css" && savedCssPart !== undefined) {
              return { ...f, content: savedCssPart };
            }
            if (f.path === "script.js" && savedJsPart !== undefined) {
              return { ...f, content: savedJsPart };
            }
            return f;
          })
        );
      } else {
        setFiles(
          initialFiles.map((f) => (f.path === entryFilePath ? { ...f, content: rawSource! } : f))
        );
      }
      setFolders([]);
      setActivePath(entryFilePath);
      setOpenTabs(defaultTabs);
      setHydratedKey(exerciseKey);
    } else {
      setFiles(initialFiles);
      setFolders([]);
      setActivePath(entryFilePath);
      setOpenTabs(defaultTabs);
      setHydratedKey(exerciseKey);
    }
  }, [
    draftStorageKey,
    entryFilePath,
    exerciseKey,
    hydratedKey,
    initialFiles,
    isWeb,
    savedProgress?.codigo_enviado,
    starterCode,
  ]);

  const editableFiles = useMemo(() => files.filter((f) => !f.readOnly), [files]);

  const hasExtraWorkspaceFiles = useMemo(() => {
    if (folders.length > 0) return true;
    const basePaths = new Set(initialFiles.filter((f) => !f.readOnly).map((f) => f.path));
    return editableFiles.some((f) => !basePaths.has(f.path));
  }, [editableFiles, folders.length, initialFiles]);

  const serializedSubmission = useMemo(() => {
    if (hasExtraWorkspaceFiles) {
      return `${MULTI_FILE_PREFIX}${JSON.stringify({
        files: editableFiles.map((f) => ({ path: f.path, content: f.content })),
        folders,
      })}`;
    }
    if (!isWeb) return code;
    if (!hasCssTab && !hasJsTab) return code;
    return `${code}<!-- FORMACAO_CSS -->${cssCode}<!-- FORMACAO_JS -->${jsCode}`;
  }, [code, cssCode, editableFiles, folders, hasCssTab, hasExtraWorkspaceFiles, hasJsTab, isWeb, jsCode]);

  // Auto-save contínuo de rascunho local (debounced 650ms)
  useEffect(() => {
    if (!draftStorageKey) return;
    const isUnchanged =
      !hasExtraWorkspaceFiles &&
      code === starterCode &&
      cssCode === (starterCss ?? "") &&
      jsCode === (starterJs ?? "");
    if (isUnchanged) return;

    const timer = setTimeout(() => {
      try {
        window.localStorage.setItem(draftStorageKey, serializedSubmission);
        setDraftSavedAt(
          new Date().toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } catch {
        // ignore
      }
    }, 650);

    return () => clearTimeout(timer);
  }, [
    code,
    cssCode,
    draftStorageKey,
    hasExtraWorkspaceFiles,
    jsCode,
    serializedSubmission,
    starterCode,
    starterCss,
    starterJs,
  ]);

  const handleRun = useCallback(async () => {
    if (isWeb) {
      setMobileView("output");
      if (trilhaSlug && exercicioSlug) {
        recordCodeExecution(trilhaSlug, exercicioSlug, serializedSubmission);
      }
      toast.info("Preview atualizado!");
      return;
    }

    if (isBash) {
      setRunning(true);
      setHasError(false);
      setMobileView("output");
      const t0 = performance.now();
      try {
        const mergedFixtures: Record<string, string> = { ...(fixtures ?? {}) };
        for (const f of editableFiles) {
          if (!f.isEntry) {
            mergedFixtures[f.path] = f.content;
          }
        }
        const data = runBashScript(code, mergedFixtures);
        setExecDurationMs(Math.max(1, Math.round(performance.now() - t0)));
        if (data.code !== 0 && data.stderr) {
          setHasError(true);
          setOutput([data.stdout, data.stderr].filter(Boolean).join("\n").trim());
        } else {
          setHasError(Boolean(data.stderr));
          const cleanOut = data.stderr
            ? `${data.stdout}\n${data.stderr}`.trim()
            : data.stdout || "(Sem saída no terminal)";
          setOutput(cleanOut);
          if (trilhaSlug && exercicioSlug) {
            recordCodeExecution(trilhaSlug, exercicioSlug, serializedSubmission);
          }
        }
      } catch (err) {
        setHasError(true);
        setOutput(err instanceof Error ? err.message : "Erro ao executar script Bash.");
      } finally {
        setRunning(false);
      }
      return;
    }

    setRunning(true);
    setHasError(false);
    setExecDurationMs(null);
    setMobileView("output");
    setOutput("Compilando e executando no Sandbox...");
    const t0 = performance.now();

    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language,
          code,
          entryFile: entryFilePath,
          files: editableFiles.map((f) => ({ path: f.path, content: f.content })),
        }),
      });
      const data = await res.json();
      setExecDurationMs(Math.round(performance.now() - t0));

      if (data.error) {
        setHasError(true);
        setOutput(formatExecutionError(`Erro: ${data.error}`));
      } else if (data.code && data.code !== 0) {
        setHasError(true);
        const rawErr = [data.stdout, data.stderr].filter(Boolean).join("\n") || "Erro na execução.";
        setOutput(formatExecutionError(rawErr));
      } else {
        setHasError(Boolean(data.stderr));
        const cleanOut = data.stderr
          ? `${data.stdout}\n${data.stderr}`.trim()
          : data.stdout || "(Sem saída no console)";
        setOutput(cleanOut);
        if (trilhaSlug && exercicioSlug) {
          recordCodeExecution(trilhaSlug, exercicioSlug, serializedSubmission);
        }
      }
    } catch {
      setHasError(true);
      setOutput("Erro ao conectar com o servidor de execução.");
    } finally {
      setRunning(false);
    }
  }, [
    code,
    editableFiles,
    entryFilePath,
    exercicioSlug,
    fixtures,
    isBash,
    isWeb,
    language,
    recordCodeExecution,
    serializedSubmission,
    trilhaSlug,
  ]);

  useEffect(() => {
    runRef.current = handleRun;
  }, [handleRun]);

  // Atalho global Ctrl+Enter fora do editor e Esc para sair da tela cheia
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runRef.current();
      } else if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorInstanceRef.current = editor;
    monacoInstanceRef.current = monaco;
    registerMonacoLanguageEnhancements(monaco, () => filesRef.current);
    syncWorkspaceMonacoModels(monaco, filesRef.current, activePath);
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runRef.current();
    });
    editor.onMouseDown((e) => {
      if (language !== "java") return;
      const lineNum = e.target.position?.lineNumber;
      if (!lineNum) return;
      if (
        e.target.type === monaco.editor.MouseTargetType.GUTTER_GLYPH_MARGIN ||
        e.target.type === monaco.editor.MouseTargetType.GUTTER_LINE_NUMBERS
      ) {
        setBreakpoints((prev) =>
          prev.includes(lineNum) ? prev.filter((l) => l !== lineNum) : [...prev, lineNum]
        );
      }
    });
  };

  const activeDebugStep = debugSteps ? debugSteps[debugIdx] ?? null : null;
  const prevDebugStep = debugSteps && debugIdx > 0 ? debugSteps[debugIdx - 1] : null;

  // Sincroniza decorações de breakpoints e linha ativa no Monaco Editor
  useEffect(() => {
    const editor = editorInstanceRef.current;
    const monaco = monacoInstanceRef.current;
    if (!editor || !monaco || !isJava) return;

    const nextDecorations: Parameters<typeof editor.deltaDecorations>[1] = [];

    for (const bpLine of breakpoints) {
      nextDecorations.push({
        range: new monaco.Range(bpLine, 1, bpLine, 1),
        options: {
          isWholeLine: false,
          glyphMarginClassName: "monaco-debug-breakpoint",
          glyphMarginHoverMessage: { value: `Breakpoint na linha ${bpLine} (clique para remover)` },
        },
      });
    }

    if (activeDebugStep && activeDebugStep.line > 0) {
      nextDecorations.push({
        range: new monaco.Range(activeDebugStep.line, 1, activeDebugStep.line, 1),
        options: {
          isWholeLine: true,
          className: "monaco-debug-current-line",
          glyphMarginClassName: "monaco-debug-current-glyph",
        },
      });
      editor.revealLineInCenterIfOutsideViewport(activeDebugStep.line);
    }

    decorationsRef.current = editor.deltaDecorations(decorationsRef.current, nextDecorations);
  }, [activeDebugStep, breakpoints, isJava]);

  // Atualiza a saída do console conforme o passo atual do debug
  useEffect(() => {
    if (!activeDebugStep) return;
    setOutput(activeDebugStep.stdout || "(Nenhuma saída impressa até esta linha)");
  }, [activeDebugStep]);

  async function handleDebug() {
    if (!isJava) return;
    setDebugging(true);
    setHasError(false);
    setDebugSteps(null);
    setDebugTruncated(false);
    setExecDurationMs(null);
    setMobileView("output");
    setOutput("Iniciando sessão de Debug (JDK JDI)...");
    const t0 = performance.now();

    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: "java",
          code,
          mode: "debug",
          entryFile: entryFilePath,
          files: editableFiles.map((f) => ({ path: f.path, content: f.content })),
        }),
      });
      const data = (await res.json()) as DebugResult;
      setExecDurationMs(Math.round(performance.now() - t0));

      if (data.error) {
        setHasError(true);
        setOutput(formatExecutionError(`Erro: ${data.error}`));
      } else if (!data.steps || data.steps.length === 0) {
        setHasError(Boolean(data.code && data.code !== 0));
        const raw = [data.stdout, data.stderr].filter(Boolean).join("\n") || "Nenhum passo capturado.";
        setOutput(formatExecutionError(raw));
      } else {
        setDebugSteps(data.steps);
        setDebugTruncated(Boolean(data.truncated));
        const firstBpIdx =
          breakpoints.length > 0
            ? data.steps.findIndex((s) => breakpoints.includes(s.line))
            : -1;
        setDebugIdx(firstBpIdx >= 0 ? firstBpIdx : 0);
        if (trilhaSlug && exercicioSlug) {
          recordCodeExecution(trilhaSlug, exercicioSlug, code);
        }
        toast.info("Modo Debug iniciado!", {
          description: `${data.steps.length} passos capturados. Use os controles para avançar ou voltar.`,
        });
      }
    } catch {
      setHasError(true);
      setOutput("Erro ao iniciar o modo Debug.");
    } finally {
      setDebugging(false);
    }
  }

  function handleContinueToBreakpoint() {
    if (!debugSteps) return;
    const nextBp = debugSteps.findIndex(
      (s, i) => i > debugIdx && breakpoints.includes(s.line)
    );
    if (nextBp !== -1) {
      setDebugIdx(nextBp);
    } else {
      setDebugIdx(debugSteps.length - 1);
    }
  }

  function handleStopDebug() {
    setDebugAutoPlaying(false);
    if (debugSteps && debugSteps.length > 0) {
      const finalOut = debugSteps[debugSteps.length - 1]?.stdout ?? "";
      setOutput(finalOut || "(Sem saída no console)");
    }
    setDebugSteps(null);
    setDebugIdx(0);
    setDebugTruncated(false);
  }

  // Auto-Play do Modo Debug (avança 1 passo a cada 700ms)
  useEffect(() => {
    if (!debugAutoPlaying || !debugSteps) return;
    if (debugIdx >= debugSteps.length - 1) {
      setDebugAutoPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setDebugIdx((prev) => {
        const next = Math.min(debugSteps.length - 1, prev + 1);
        if (next >= debugSteps.length - 1) setDebugAutoPlaying(false);
        return next;
      });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [debugAutoPlaying, debugIdx, debugSteps]);

  // Atalhos de teclado do Modo Debug: F10 (próximo), Shift+F10 (voltar), F5 (breakpoint), Esc (sair)
  useEffect(() => {
    if (!debugSteps) return;
    function onDebugKey(e: KeyboardEvent) {
      if (e.key === "F10") {
        e.preventDefault();
        setDebugAutoPlaying(false);
        if (e.shiftKey) {
          setDebugIdx((i) => Math.max(0, i - 1));
        } else {
          setDebugIdx((i) => Math.min(debugSteps!.length - 1, i + 1));
        }
      } else if (e.key === "F5") {
        e.preventDefault();
        setDebugAutoPlaying(false);
        const nextBp = debugSteps!.findIndex(
          (s, i) => i > debugIdx && breakpoints.includes(s.line)
        );
        setDebugIdx(nextBp !== -1 ? nextBp : debugSteps!.length - 1);
      } else if (e.key === "Escape" && !isFullscreen) {
        e.preventDefault();
        setDebugAutoPlaying(false);
        setDebugSteps(null);
      }
    }
    window.addEventListener("keydown", onDebugKey);
    return () => window.removeEventListener("keydown", onDebugKey);
  }, [breakpoints, debugIdx, debugSteps, isFullscreen]);

  async function handleSaveSolution() {
    if (!trilhaSlug || !exercicioSlug) {
      toast.success("Código pronto no Playground!");
      return;
    }
    setSaving(true);
    try {
      await saveExerciseProgress({
        trilhaSlug,
        exercicioSlug,
        exercicioTitulo,
        codigoEnviado: serializedSubmission,
        concluir: true,
      });
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setFiles(initialFiles);
    setFolders([]);
    setActivePath(entryFilePath);
    setOpenTabs(initialFiles.filter((f) => !f.readOnly).map((f) => f.path));
    setOutput("");
    setHasError(false);
    setExecDurationMs(null);
    setDraftSavedAt(null);
    if (draftStorageKey) {
      try {
        window.localStorage.removeItem(draftStorageKey);
      } catch {
        // ignore
      }
    }
    toast.info("Código restaurado para o modelo original.");
  }

  function handleSelectFile(filePath: string) {
    setActivePath(filePath);
    setOpenTabs((prev) => (prev.includes(filePath) ? prev : [...prev, filePath]));
    setMobileView("editor");
  }

  function handleCreateFile(filePath: string) {
    if (files.some((f) => f.path === filePath)) {
      handleSelectFile(filePath);
      return;
    }
    const parts = filePath.split("/").filter(Boolean);
    if (parts.length > 1) {
      const folderAcc: string[] = [];
      let acc = "";
      for (const p of parts.slice(0, -1)) {
        acc = acc ? `${acc}/${p}` : p;
        folderAcc.push(acc);
      }
      setFolders((prev) => Array.from(new Set([...prev, ...folderAcc])));
    }
    const newFile: WorkspaceFile = {
      path: filePath,
      content: buildNewFileTemplate(filePath),
    };
    setFiles((prev) => [...prev, newFile]);
    setOpenTabs((prev) => [...prev, filePath]);
    setActivePath(filePath);
    setExplorerOpen(true);
    setMobileView("editor");
  }

  function handleCreateFolder(folderPath: string) {
    setFolders((prev) => (prev.includes(folderPath) ? prev : [...prev, folderPath]));
    setExplorerOpen(true);
  }

  function handleDeleteFile(filePath: string) {
    const target = files.find((f) => f.path === filePath);
    if (!target || target.isEntry || target.readOnly) return;

    const nextFiles = files.filter((f) => f.path !== filePath);
    const nextTabs = openTabs.filter((t) => t !== filePath);
    setFiles(nextFiles);
    setOpenTabs(nextTabs.length > 0 ? nextTabs : [entryFilePath]);
    if (activePath === filePath) {
      setActivePath(nextTabs[nextTabs.length - 1] ?? entryFilePath);
    }
  }

  function handleDeleteFolder(folderPath: string) {
    setFolders((prev) => prev.filter((f) => f !== folderPath && !f.startsWith(`${folderPath}/`)));
  }

  function handleCloseTab(filePath: string) {
    if (openTabs.length <= 1) return;
    const nextTabs = openTabs.filter((t) => t !== filePath);
    setOpenTabs(nextTabs);
    if (activePath === filePath) {
      setActivePath(nextTabs[nextTabs.length - 1] ?? entryFilePath);
    }
  }

  function insertSymbol(sym: string) {
    const editor = editorInstanceRef.current;
    if (editor && !isReadOnlyActive) {
      const selection = editor.getSelection();
      if (selection) {
        editor.executeEdits("quick-symbol", [
          {
            range: selection,
            text: sym,
            forceMoveMarkers: true,
          },
        ]);
        editor.focus();
        return;
      }
    }
    if (isReadOnlyActive) return;
    setFiles((prev) =>
      prev.map((f) => (f.path === activePath ? { ...f, content: `${f.content}${sym}` } : f))
    );
  }

  const activeEditorLanguage = useMemo(
    () => getMonacoLanguageForPath(activePath, language),
    [activePath, language]
  );

  const activeEditorValue = activeFile?.content ?? "";

  function handleEditorChange(val: string | undefined) {
    if (isReadOnlyActive) return;
    if (debugSteps) setDebugSteps(null);
    const safe = val ?? "";
    setFiles((prev) => prev.map((f) => (f.path === activePath ? { ...f, content: safe } : f)));
  }

  const extraWebCss = useMemo(
    () =>
      editableFiles
        .filter((f) => f.path.endsWith(".css") && f.path !== "style.css")
        .map((f) => f.content)
        .join("\n"),
    [editableFiles]
  );

  const extraWebJs = useMemo(
    () =>
      editableFiles
        .filter((f) => f.path.endsWith(".js") && f.path !== "script.js")
        .map((f) => f.content)
        .join("\n"),
    [editableFiles]
  );

  const [webSrcDoc, setWebSrcDoc] = useState(() =>
    isWeb ? buildWebSrcDoc(starterCode, starterCss ?? "", starterJs ?? "") : ""
  );

  useEffect(() => {
    if (!isWeb) return;
    const timer = window.setTimeout(() => {
      const combinedCss = [cssCode, extraWebCss].filter(Boolean).join("\n");
      const combinedJs = [jsCode, extraWebJs].filter(Boolean).join("\n");
      setWebSrcDoc(buildWebSrcDoc(code, combinedCss, combinedJs));
    }, 240);
    return () => window.clearTimeout(timer);
  }, [code, cssCode, extraWebCss, extraWebJs, isWeb, jsCode]);

  const quickSymbols =
    isWeb && !activePath.endsWith(".js") ? QUICK_SYMBOLS_WEB : QUICK_SYMBOLS_CODE;

  const outputMatchesExpected = useMemo(() => {
    if (!expectedOutput || !output || hasError || running) return null;
    if (output.startsWith("Compilando")) return null;
    return normalizeOutput(output) === normalizeOutput(expectedOutput);
  }, [expectedOutput, hasError, output, running]);

  const isCompleted = savedProgress?.situacao === "concluido";

  return (
    <div
      className={`flex flex-col overflow-hidden border border-border bg-card shadow-[var(--shadow-card)] ${
        isFullscreen
          ? "fixed inset-0 z-50 h-dvh w-dvw rounded-none"
          : "flex-1 h-full min-h-0 lg:min-h-[460px] rounded-md"
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-2.5 sm:px-3 py-1.5 sm:py-2 shrink-0">
        <div className="no-scrollbar flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setExplorerOpen((v) => !v)}
            aria-expanded={explorerOpen}
            title="Mostrar/ocultar árvore de arquivos temporários"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
              explorerOpen
                ? "border-brand-border bg-brand-soft text-brand-soft-foreground font-semibold"
                : "border-border bg-surface text-foreground hover:bg-surface-hover"
            }`}
          >
            <FolderTree className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>Arquivos</span>
            <span className="rounded bg-surface-muted px-1.5 py-0.2 font-mono text-[10px] text-muted-foreground tabular-nums">
              {files.length}
            </span>
          </button>

          <Badge variant="neutral" className="hidden lg:inline-flex px-2.5 py-1 text-[11px] uppercase font-mono">
            <Code2 className="mr-1 h-3 w-3 inline" aria-hidden="true" />
            {language === "java"
              ? "Java 25"
              : language === "javascript"
                ? "Node.js"
                : language === "html"
                  ? "HTML / CSS / JS"
                  : "Bash / Linux"}
          </Badge>

          <div className="inline-flex items-center gap-0.5 rounded-lg bg-surface p-0.5 border border-border lg:hidden">
            <button
              type="button"
              onClick={() => setMobileView("editor")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                mobileView === "editor"
                  ? "bg-brand text-brand-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Código</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (isWeb) {
                  const combinedCss = [cssCode, extraWebCss].filter(Boolean).join("\n");
                  const combinedJs = [jsCode, extraWebJs].filter(Boolean).join("\n");
                  setWebSrcDoc(buildWebSrcDoc(code, combinedCss, combinedJs));
                }
                setMobileView("output");
              }}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                mobileView === "output"
                  ? "bg-brand text-brand-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isWeb ? (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isWeb ? "Preview" : "Console"}</span>
            </button>
          </div>

          {/* Font Size Controls */}
          <div className="hidden sm:inline-flex items-center rounded-lg border border-border bg-surface px-1 py-0.5">
            <button
              type="button"
              onClick={() => changeFontSize(-1)}
              aria-label="Diminuir fonte do editor"
              className="p-1 text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-1.5 font-mono text-[10px] text-muted-foreground tabular-nums">
              {fontSize}px
            </span>
            <button
              type="button"
              onClick={() => changeFontSize(1)}
              aria-label="Aumentar fonte do editor"
              className="p-1 text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          {draftSavedAt && (
            <span className="hidden xl:inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Check className="h-3 w-3 text-success" aria-hidden="true" />
              Salvo {draftSavedAt}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Confirmação antes de resetar código */}
          <Confirm
            mode="popover"
            tone="warning"
            title="Restaurar código inicial?"
            description="Suas alterações neste exercício serão descartadas."
            confirmLabel="Restaurar"
            cancelLabel="Cancelar"
            onConfirm={handleReset}
          >
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            >
              <span className="hidden sm:inline">Resetar</span>
            </Button>
          </Confirm>

          {isJava && (
            <Button
              variant={debugSteps ? "primary" : "outline"}
              size="sm"
              loading={debugging}
              loadingText="Debug..."
              leftIcon={<Bug className="h-3.5 w-3.5" />}
              onClick={handleDebug}
              tooltip="Executar passo a passo (clique nos números de linha para Breakpoints)"
            >
              <span className="hidden sm:inline">Debugar</span>
            </Button>
          )}

          {!isWeb && (
            <Button
              variant="brand"
              size="sm"
              loading={running}
              loadingText="Rodando..."
              leftIcon={<Play className="h-3.5 w-3.5" />}
              onClick={handleRun}
              tooltip="Atalho: Ctrl + Enter"
            >
              <span>Executar</span>
              <span className="hidden lg:inline-flex ml-1">
                <KbdGroup>
                  <Kbd size="xs" variant="ghost">
                    Mod
                  </Kbd>
                  <Kbd size="xs" variant="ghost">
                    ↵
                  </Kbd>
                </KbdGroup>
              </span>
            </Button>
          )}

          {trilhaSlug && exercicioSlug && (
            <Button
              variant={isCompleted ? "outline" : "success"}
              size="sm"
              loading={saving}
              leftIcon={
                isCompleted ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )
              }
              onClick={handleSaveSolution}
            >
              {isCompleted ? "Salvo" : "Concluir"}
            </Button>
          )}

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={isFullscreen ? "Sair da tela cheia" : "Expandir editor em tela cheia"}
            title={isFullscreen ? "Sair da tela cheia (Esc)" : "Tela cheia"}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover transition cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Quick-Insert Symbols Bar (only when editing code) */}
      {mobileView === "editor" && !isReadOnlyActive && (
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-border bg-surface px-2.5 py-1.5 lg:hidden shrink-0">
          {quickSymbols.map((sym) => (
            <button
              key={sym}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insertSymbol(sym)}
              className="shrink-0 min-h-7 min-w-8 rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs font-medium text-foreground active:bg-brand active:text-brand-foreground cursor-pointer"
            >
              {sym}
            </button>
          ))}
        </div>
      )}

      {/* Java Debug Control Bar (Animated + Auto-Play + Timeline Scrubber) */}
      <AnimatePresence initial={false}>
        {isJava && debugSteps && activeDebugStep && (
          <motion.div
            key="java-debug-bar"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-b border-brand-border bg-brand-soft/45 shrink-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <Badge variant="primary" className="px-2 py-0.5 text-[10px] font-mono shrink-0">
                  <Bug className="mr-1 inline h-3 w-3" />
                  Linha {activeDebugStep.line}
                </Badge>
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums truncate">
                  Passo {debugIdx + 1}/{debugSteps.length}
                  {activeDebugStep.method !== "main" ? ` · ${activeDebugStep.method}()` : ""}
                </span>
                {debugTruncated && (
                  <span className="text-[10px] text-warning-soft-foreground shrink-0">
                    (limite 200)
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {/* Timeline Scrubber */}
                {debugSteps.length > 1 && (
                  <input
                    type="range"
                    min={0}
                    max={debugSteps.length - 1}
                    value={debugIdx}
                    onChange={(e) => {
                      setDebugAutoPlaying(false);
                      setDebugIdx(Number(e.target.value));
                    }}
                    aria-label="Linha do tempo da execução"
                    title="Arraste para viajar entre os passos"
                    className="hidden xl:block w-28 accent-[var(--brand)] cursor-pointer"
                  />
                )}

                <button
                  type="button"
                  onClick={() => {
                    setDebugAutoPlaying(false);
                    setDebugIdx(0);
                  }}
                  disabled={debugIdx === 0}
                  title="Voltar ao início"
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-surface px-2 text-[11px] font-medium text-foreground hover:bg-surface-hover disabled:opacity-40 transition cursor-pointer"
                >
                  <ChevronFirst className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDebugAutoPlaying(false);
                    setDebugIdx((i) => Math.max(0, i - 1));
                  }}
                  disabled={debugIdx === 0}
                  title="Voltar 1 passo (Shift + F10)"
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-surface px-2 text-[11px] font-medium text-foreground hover:bg-surface-hover disabled:opacity-40 transition cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Voltar</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (debugIdx >= debugSteps.length - 1) {
                      setDebugIdx(0);
                      setDebugAutoPlaying(true);
                    } else {
                      setDebugAutoPlaying((v) => !v);
                    }
                  }}
                  title={debugAutoPlaying ? "Pausar reprodução automática" : "Reproduzir passo a passo"}
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-surface px-2 text-[11px] font-medium text-foreground hover:bg-surface-hover transition cursor-pointer"
                >
                  {debugAutoPlaying ? (
                    <Pause className="h-3.5 w-3.5 text-brand" />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-brand" />
                  )}
                  <span className="hidden lg:inline">{debugAutoPlaying ? "Pausar" : "Auto"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDebugAutoPlaying(false);
                    setDebugIdx((i) => Math.min(debugSteps.length - 1, i + 1));
                  }}
                  disabled={debugIdx >= debugSteps.length - 1}
                  title="Próximo passo (F10)"
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-brand-border bg-brand text-brand-foreground px-2.5 text-[11px] font-semibold hover:bg-brand-hover disabled:opacity-40 transition cursor-pointer"
                >
                  <span>Próximo</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDebugAutoPlaying(false);
                    handleContinueToBreakpoint();
                  }}
                  disabled={debugIdx >= debugSteps.length - 1}
                  title="Avançar até o próximo breakpoint (F5)"
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-surface px-2 text-[11px] font-medium text-foreground hover:bg-surface-hover disabled:opacity-40 transition cursor-pointer"
                >
                  <FastForward className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Breakpoint</span>
                </button>
                <button
                  type="button"
                  onClick={handleStopDebug}
                  title="Encerrar modo Debug (Esc)"
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-danger-border bg-danger-soft px-2 text-[11px] font-medium text-danger-soft-foreground hover:opacity-90 transition cursor-pointer"
                >
                  <Square className="h-3 w-3 fill-current" />
                  <span className="hidden sm:inline">Sair</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Split Area: Editor (Esquerda) + Console / Preview (Direita) */}
      {(() => {
        const editorPane = (
          <div className="flex w-full flex-1 min-h-0 lg:h-full lg:min-h-[360px] overflow-hidden">
            {explorerOpen && (
              <FileExplorerTree
                files={files}
                folders={folders}
                activePath={activePath}
                defaultExtension={defaultExtension}
                onSelectFile={handleSelectFile}
                onCreateFile={handleCreateFile}
                onCreateFolder={handleCreateFolder}
                onDeleteFile={handleDeleteFile}
                onDeleteFolder={handleDeleteFolder}
              />
            )}

            <div className="flex flex-1 min-w-0 flex-col">
              {/* Open File Tabs Bar */}
              <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-border bg-surface-muted/30 px-2 py-1 shrink-0">
                {openTabs.map((tabPath) => {
                  const isTabActive = tabPath === activePath;
                  const tabFile = files.find((f) => f.path === tabPath);
                  const shortName = tabPath.split("/").pop() ?? tabPath;
                  const canClose = openTabs.length > 1;
                  return (
                    <div
                      key={tabPath}
                      className={`group inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-mono transition ${
                        isTabActive
                          ? "border-brand-border bg-surface text-foreground font-semibold shadow-2xs"
                          : "border-transparent text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePath(tabPath)}
                        title={tabPath}
                        className="cursor-pointer truncate max-w-[140px]"
                      >
                        {shortName}
                        {tabFile?.readOnly ? " (ro)" : ""}
                      </button>
                      {canClose && (
                        <button
                          type="button"
                          onClick={() => handleCloseTab(tabPath)}
                          aria-label={`Fechar aba ${shortName}`}
                          className="rounded p-0.5 text-muted-foreground/70 hover:bg-surface-muted hover:text-foreground cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setExplorerOpen(true)}
                  title="Abrir explorador para criar novo arquivo"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-hover hover:text-foreground transition cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex-1 min-h-0">
                <div className="absolute inset-0">
                  <Editor
                    height="100%"
                    path={`file:///${activePath.replace(/^\/+/, "")}`}
                    language={activeEditorLanguage}
                    theme={theme === "dark" ? "vs-dark" : "light"}
                    value={activeEditorValue}
                    onChange={handleEditorChange}
                    onMount={handleEditorMount}
                    options={{
                      minimap: { enabled: false },
                      glyphMargin: isDesktop ? isJava : isJava && Boolean(debugSteps),
                      fontSize: isDesktop ? fontSize : Math.min(fontSize, 13),
                      readOnly: isReadOnlyActive,
                      lineNumbersMinChars: isDesktop ? 3 : 2,
                      lineDecorationsWidth: isDesktop ? 10 : 4,
                      folding: isDesktop,
                      overviewRulerLanes: isDesktop ? 2 : 0,
                      overviewRulerBorder: isDesktop,
                      quickSuggestions: { other: true, comments: false, strings: true },
                      suggestOnTriggerCharacters: true,
                      acceptSuggestionOnEnter: "on",
                      tabCompletion: "on",
                      snippetSuggestions: "top",
                      parameterHints: { enabled: true },
                      autoClosingBrackets: "always",
                      autoClosingQuotes: "always",
                      formatOnPaste: true,
                      suggest: {
                        showKeywords: true,
                        showSnippets: true,
                        showClasses: true,
                        showFunctions: true,
                        showMethods: true,
                        showVariables: true,
                      },
                      scrollbar: {
                        verticalScrollbarSize: isDesktop ? 10 : 6,
                        horizontalScrollbarSize: isDesktop ? 10 : 6,
                      },
                      padding: { top: isDesktop ? 12 : 8, bottom: 16 },
                      scrollBeyondLastLine: false,
                      wordWrap: "on",
                      automaticLayout: true,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        );

        const outputPane = (
          <div className="flex flex-1 lg:h-full flex-col border-t lg:border-t-0 border-border bg-surface-muted/60 min-h-0">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 shrink-0">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                {isWeb ? (
                  <>
                    <Eye className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    <span>Preview ao Vivo</span>
                  </>
                ) : (
                  <>
                    <Terminal className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    <span>Saída do Console</span>
                  </>
                )}
                {execDurationMs !== null && !isWeb && (
                  <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground border border-border">
                    {execDurationMs}ms
                  </span>
                )}
                {outputMatchesExpected === true && (
                  <Badge variant="success" className="px-2 py-0.5 text-[10px]">
                    Saída Exata ✓
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-2">
                {expectedOutput && !isWeb && output && !running && (
                  <button
                    type="button"
                    onClick={() => setShowCompare((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
                  >
                    <SplitSquareHorizontal className="h-3 w-3" aria-hidden="true" />
                    <span>{showCompare ? "Ver só console" : "Comparar esperado"}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setMobileView("editor")}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-semibold text-foreground hover:bg-surface-hover cursor-pointer lg:hidden"
                >
                  <Code2 className="h-3 w-3 text-brand" aria-hidden="true" />
                  <span>Voltar ao Código</span>
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 border-t border-border p-2.5 sm:p-3 bg-surface dark:bg-[#1e1e1e] flex flex-col gap-2">
                <AnimatePresence initial={false}>
                  {activeDebugStep && (
                    <motion.div
                      key="debug-vars-panel"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="rounded-lg border border-border bg-surface-muted/70 p-2.5 shrink-0 max-h-48 overflow-auto"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-brand">
                          Variáveis na Memória (Linha {activeDebugStep.line})
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {activeDebugStep.vars.length}{" "}
                          {activeDebugStep.vars.length === 1 ? "variável" : "variáveis"}
                        </span>
                      </div>
                      {activeDebugStep.vars.length === 0 ? (
                        <p className="text-[11px] text-muted-foreground font-mono">
                          (Nenhuma variável local declarada neste escopo ainda)
                        </p>
                      ) : (
                        <div className="space-y-1">
                          {activeDebugStep.vars.map((v) => {
                            const prevVal = prevDebugStep?.vars.find((pv) => pv.name === v.name)?.value;
                            const changed = prevDebugStep !== null && prevVal !== v.value;
                            return (
                              <motion.div
                                key={`${v.name}:${v.value}`}
                                initial={changed ? { scale: 0.98, opacity: 0.65 } : false}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                                className={`flex items-baseline justify-between gap-2 rounded px-2 py-1 font-mono text-xs transition ${
                                  changed
                                    ? "bg-brand-soft/75 border border-brand-border/70"
                                    : "bg-surface/60 border border-transparent"
                                }`}
                              >
                                <div className="flex items-baseline gap-1.5 min-w-0">
                                  <span className="font-semibold text-foreground">{v.name}</span>
                                  <span className="text-[10px] text-muted-foreground">{v.type}</span>
                                </div>
                                <span
                                  className="truncate text-brand-soft-foreground font-medium"
                                  title={v.value}
                                >
                                  {v.value}
                                </span>
                              </motion.div>
                            );
                          })}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {outputMatchesExpected === true && trilhaSlug && exercicioSlug && (
                    <motion.div
                      key="exact-output-banner"
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ type: "spring", stiffness: 380, damping: 26 }}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-success-border bg-success-soft px-3 py-1.5 text-xs text-success-soft-foreground shrink-0"
                    >
                      <span className="font-medium">
                        Excelente! A saída corresponde exatamente ao exemplo esperado.
                      </span>
                      <div className="flex items-center gap-2">
                        {!isCompleted && (
                          <button
                            type="button"
                            onClick={handleSaveSolution}
                            className="font-bold underline cursor-pointer"
                          >
                            Salvar +25 XP
                          </button>
                        )}
                        {nextExerciseHref && (
                          <Link
                            href={nextExerciseHref}
                            className="inline-flex items-center gap-1 font-bold underline"
                          >
                            Próximo
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex-1 min-h-0 overflow-auto">
                  {isWeb ? (
                    <iframe
                      title="Preview do Exercício Web"
                      sandbox="allow-scripts"
                      srcDoc={webSrcDoc}
                      className="h-full w-full rounded-lg border border-border bg-white"
                    />
                  ) : showCompare && expectedOutput ? (
                    <div className="grid h-full grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="rounded-lg border border-border bg-surface-muted/50 p-2.5 overflow-auto">
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          Sua Saída
                        </p>
                        <pre
                          className={`font-mono text-xs whitespace-pre-wrap ${
                            hasError ? "text-danger" : "text-foreground"
                          }`}
                        >
                          {output || "(Vazio)"}
                        </pre>
                      </div>
                      <div className="rounded-lg border border-brand-border/60 bg-brand-soft/20 p-2.5 overflow-auto">
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-brand">
                          Exemplo Esperado
                        </p>
                        <pre className="font-mono text-xs whitespace-pre-wrap text-foreground">
                          {expectedOutput}
                        </pre>
                      </div>
                    </div>
                  ) : (
                    <pre
                      className={`font-mono text-xs leading-relaxed whitespace-pre-wrap ${
                        hasError ? "text-danger" : "text-foreground"
                      }`}
                    >
                      {output ||
                        "Pressione Ctrl+Enter ou clique em 'Executar' para testar seu código no Sandbox."}
                    </pre>
                  )}
                </div>
              </div>
          </div>
        );

        if (isDesktop) {
          return (
            <SplitPane
              direction="horizontal"
              defaultSplit={60}
              minFirst={25}
              maxFirst={82}
              withHandle
              storageKey="formacao_playground_split_v1"
              className="flex-1 min-h-0"
              first={editorPane}
              second={outputPane}
            />
          );
        }

        return (
          <div className="flex flex-1 min-h-0 flex-col">
            {mobileView === "editor" ? editorPane : outputPane}
          </div>
        );
      })()}
    </div>
  );
}
