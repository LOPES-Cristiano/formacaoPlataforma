"use client";

import { useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { Badge } from "lopes-ui";

export interface InteractiveAnnotatedCodeProps {
  code: string;
  language?: string;
  title?: string;
  annotations?: Record<number, string>;
}

const HASH_COMMENT_LANGUAGES = new Set([
  "bash",
  "sh",
  "shell",
  "zsh",
  "python",
  "py",
  "yaml",
  "yml",
  "dockerfile",
  "docker",
  "ini",
  "toml",
  "env",
]);

function extractInlineComment(line: string, language?: string): string | null {
  const trimmed = line.trim();
  if (!trimmed) return null;

  // HTML comment: <!-- ... -->
  const htmlMatch = trimmed.match(/<!--\s*(.+?)\s*-->/);
  if (htmlMatch?.[1]) {
    return htmlMatch[1].trim();
  }

  // Block comment on a single line: /* ... */
  const blockMatch = trimmed.match(/\/\*\*?\s*(.+?)\s*\*\//);
  if (blockMatch?.[1]) {
    const cleaned = blockMatch[1].replace(/^\*\s*/, "").trim();
    if (cleaned) return cleaned;
  }

  // Double-slash comment: // ... (avoiding URLs like https:// or http://)
  const slashIdx = findDoubleSlashComment(line);
  if (slashIdx !== -1) {
    const comment = line.slice(slashIdx + 2).trim();
    if (comment) return comment;
  }

  // Hash comment: # ... (for shell/python/yaml/etc., or full-line # comment with space)
  const lang = (language ?? "").toLowerCase();
  const allowHash = HASH_COMMENT_LANGUAGES.has(lang);
  if (allowHash || (trimmed.startsWith("# ") && !trimmed.startsWith("#!"))) {
    const hashIdx = findHashComment(line, allowHash);
    if (hashIdx !== -1) {
      const comment = line.slice(hashIdx + 1).trim();
      if (comment && !comment.startsWith("!")) return comment;
    }
  }

  return null;
}

function findDoubleSlashComment(line: string): number {
  let inSingle = false;
  let inDouble = false;
  let inBacktick = false;

  for (let i = 0; i < line.length - 1; i++) {
    const ch = line[i];
    const prev = i > 0 ? line[i - 1] : "";

    if (ch === "'" && !inDouble && !inBacktick && prev !== "\\") {
      inSingle = !inSingle;
      continue;
    }
    if (ch === '"' && !inSingle && !inBacktick && prev !== "\\") {
      inDouble = !inDouble;
      continue;
    }
    if (ch === "`" && !inSingle && !inDouble && prev !== "\\") {
      inBacktick = !inBacktick;
      continue;
    }

    if (!inSingle && !inDouble && !inBacktick && ch === "/" && line[i + 1] === "/") {
      // Avoid matching http:// or https:// even outside quotes
      if (prev === ":") continue;
      return i;
    }
  }
  return -1;
}

function findHashComment(line: string, allowInline: boolean): number {
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const prev = i > 0 ? line[i - 1] : "";

    if (ch === "'" && !inDouble && prev !== "\\") {
      inSingle = !inSingle;
      continue;
    }
    if (ch === '"' && !inSingle && prev !== "\\") {
      inDouble = !inDouble;
      continue;
    }

    if (!inSingle && !inDouble && ch === "#") {
      // Skip shebang #!/...
      if (i === 0 && line[i + 1] === "!") return -1;
      const before = line.slice(0, i).trim();
      if (before.length === 0) return i;
      if (allowInline && /\s/.test(prev) && line[i + 1] === " ") return i;
    }
  }
  return -1;
}

export function InteractiveAnnotatedCode({
  code,
  language,
  title,
  annotations,
}: InteractiveAnnotatedCodeProps) {
  const lines = useMemo(() => code.replace(/\r\n/g, "\n").split("\n"), [code]);

  const resolvedAnnotations = useMemo<Record<number, string>>(() => {
    const map: Record<number, string> = {};

    lines.forEach((line, idx) => {
      const lineNumber = idx + 1;
      const extracted = extractInlineComment(line, language);
      if (extracted) {
        map[lineNumber] = extracted;
      }
    });

    if (annotations) {
      for (const [key, value] of Object.entries(annotations)) {
        const lineNum = Number(key);
        if (Number.isFinite(lineNum) && value.trim()) {
          map[lineNum] = value.trim();
        }
      }
    }

    return map;
  }, [annotations, language, lines]);

  const annotatedLineNumbers = useMemo(
    () =>
      Object.keys(resolvedAnnotations)
        .map(Number)
        .filter((n) => n >= 1 && n <= lines.length)
        .sort((a, b) => a - b),
    [lines.length, resolvedAnnotations]
  );

  const [selectedLine, setSelectedLine] = useState<number | null>(
    () => annotatedLineNumbers[0] ?? null
  );
  const [copied, setCopied] = useState(false);

  const activeLine =
    selectedLine !== null && resolvedAnnotations[selectedLine]
      ? selectedLine
      : (annotatedLineNumbers[0] ?? null);

  const activeStepIndex =
    activeLine !== null ? annotatedLineNumbers.indexOf(activeLine) : -1;

  function handlePrev() {
    if (annotatedLineNumbers.length === 0) return;
    const prevIdx =
      activeStepIndex <= 0 ? annotatedLineNumbers.length - 1 : activeStepIndex - 1;
    setSelectedLine(annotatedLineNumbers[prevIdx]);
  }

  function handleNext() {
    if (annotatedLineNumbers.length === 0) return;
    const nextIdx =
      activeStepIndex < 0 || activeStepIndex >= annotatedLineNumbers.length - 1
        ? 0
        : activeStepIndex + 1;
    setSelectedLine(annotatedLineNumbers[nextIdx]);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-[var(--shadow-card)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand border border-brand-border/60">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="truncate text-xs font-semibold text-foreground">
            {title ?? "Código Comentado Linha a Linha"}
          </span>
          {language && (
            <Badge variant="neutral" className="px-2 py-0.5 text-[10px] uppercase">
              {language}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          {annotatedLineNumbers.length > 0 && (
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-brand-soft/60 px-2 py-0.5 text-[10px] font-semibold text-brand">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {annotatedLineNumbers.length}{" "}
              {annotatedLineNumbers.length === 1 ? "linha explicada" : "linhas explicadas"}
            </span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground hover:bg-surface-hover transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-success" aria-hidden="true" />
                <span className="text-success">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div className="overflow-x-auto bg-background/60 py-2 font-mono text-xs leading-relaxed">
        <div role="list" aria-label="Linhas de código">
          {lines.map((line, idx) => {
            const lineNum = idx + 1;
            const hasNote = Boolean(resolvedAnnotations[lineNum]);
            const isActive = activeLine === lineNum;
            const stepNum = hasNote ? annotatedLineNumbers.indexOf(lineNum) + 1 : null;

            if (hasNote) {
              return (
                <button
                  key={lineNum}
                  type="button"
                  onClick={() => setSelectedLine(lineNum)}
                  aria-pressed={isActive}
                  className={`group flex w-full items-start gap-3 px-3.5 py-1 text-left transition cursor-pointer border-l-2 ${
                    isActive
                      ? "border-brand bg-brand-soft/40 text-foreground"
                      : "border-transparent hover:border-brand/50 hover:bg-surface-hover/60 text-foreground/90"
                  }`}
                >
                  <span className="w-7 shrink-0 select-none text-right tabular-nums text-[11px] text-muted-foreground/75">
                    {lineNum}
                  </span>
                  <code className="flex-1 whitespace-pre">{line || " "}</code>
                  <span
                    className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-sans font-semibold transition ${
                      isActive
                        ? "bg-brand text-white"
                        : "bg-brand-soft text-brand border border-brand-border/60 group-hover:bg-brand group-hover:text-white"
                    }`}
                  >
                    <span>#{stepNum}</span>
                  </span>
                </button>
              );
            }

            return (
              <div
                key={lineNum}
                className="flex w-full items-start gap-3 border-l-2 border-transparent px-3.5 py-0.5 text-foreground/80"
              >
                <span className="w-7 shrink-0 select-none text-right tabular-nums text-[11px] text-muted-foreground/55">
                  {lineNum}
                </span>
                <code className="flex-1 whitespace-pre">{line || " "}</code>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Explanation Callout + Stepper */}
      {activeLine !== null && resolvedAnnotations[activeLine] && (
        <div className="border-t border-brand-border/60 bg-brand-soft/25 px-4 py-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-brand px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                <MessageSquareText className="h-3 w-3" aria-hidden="true" />
                Linha {activeLine}
              </span>
              <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                Explicação {activeStepIndex + 1} de {annotatedLineNumbers.length}
              </span>
            </div>

            {annotatedLineNumbers.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-surface-hover transition cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-brand hover:text-white transition cursor-pointer"
                >
                  Próxima linha
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-foreground">
            {resolvedAnnotations[activeLine]}
          </p>
        </div>
      )}
    </div>
  );
}
