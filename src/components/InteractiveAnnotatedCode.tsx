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
import s from "@/components/iso/IsoHome.module.css";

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
    [lines.length, resolvedAnnotations],
  );

  const [selectedLine, setSelectedLine] = useState<number | null>(
    () => annotatedLineNumbers[0] ?? null,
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
    <div
      className={s.root}
      style={{ minHeight: "auto", flex: "none", background: "transparent" }}
    >
      <div className={`${s.card} overflow-hidden`}>
        {/* Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-3.5 py-2.5`}
          style={{
            background: "color-mix(in oklab, var(--iso-stage) 55%, var(--iso-paper))",
          }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px]"
              style={{
                background: "color-mix(in oklab, var(--brand) 12%, var(--iso-paper))",
                border: "1px solid color-mix(in oklab, var(--brand) 32%, var(--iso-line))",
                color: "var(--iso-brand-left)",
              }}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="truncate text-xs font-bold tracking-tight">
              {title ?? "Código Comentado Linha a Linha"}
            </span>
            {language && (
              <span
                className={s.pill}
                style={{ padding: "0.14rem 0.5rem", fontSize: "10px" }}
              >
                {language}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {annotatedLineNumbers.length > 0 && (
              <span className={`${s.pillBrand} hidden sm:inline-flex`}>
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {annotatedLineNumbers.length}{" "}
                {annotatedLineNumbers.length === 1 ? "linha explicada" : "linhas explicadas"}
              </span>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className={`${s.btn} cursor-pointer`}
              style={{
                padding: "0.28rem 0.6rem",
                fontSize: "11.5px",
                borderRadius: "8px",
                gap: "0.35rem",
              }}
            >
              {copied ? (
                <>
                  <Check
                    className="h-3 w-3"
                    style={{ color: "var(--iso-ok-left)" }}
                    aria-hidden="true"
                  />
                  <span style={{ color: "var(--iso-ok-left)" }}>Copiado</span>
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
        <div
          className={`${s.stage} ${s.mono} overflow-x-auto py-2 text-xs leading-relaxed`}
          style={{ border: 0, borderRadius: 0 }}
        >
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
                    className="group flex w-full items-start gap-3 border-l-2 px-3.5 py-1 text-left transition cursor-pointer"
                    style={
                      isActive
                        ? {
                            borderLeftColor: "var(--iso-brand-left)",
                            background:
                              "color-mix(in oklab, var(--brand) 12%, var(--iso-paper))",
                            color: "var(--iso-text)",
                          }
                        : {
                            borderLeftColor: "transparent",
                          }
                    }
                  >
                    <span
                      className={`${s.muted} w-7 shrink-0 select-none text-right text-[11px] tabular-nums`}
                    >
                      {lineNum}
                    </span>
                    <code className="flex-1 whitespace-pre">{line || " "}</code>
                    <span
                      className={s.pillBrand}
                      style={
                        isActive
                          ? {
                              padding: "0.1rem 0.48rem",
                              fontSize: "10px",
                              background: "var(--brand)",
                              borderColor: "var(--brand)",
                              color: "var(--brand-foreground, #fff)",
                            }
                          : {
                              padding: "0.1rem 0.48rem",
                              fontSize: "10px",
                            }
                      }
                    >
                      #{stepNum}
                    </span>
                  </button>
                );
              }

              return (
                <div
                  key={lineNum}
                  className="flex w-full items-start gap-3 border-l-2 border-transparent px-3.5 py-0.5 opacity-85"
                >
                  <span
                    className={`${s.muted} w-7 shrink-0 select-none text-right text-[11px] tabular-nums opacity-75`}
                  >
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
          <div className={`border-t ${s.line} p-3.5 space-y-2.5`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`${s.pillBrand} tabular-nums`}>
                  <MessageSquareText className="h-3 w-3" aria-hidden="true" />
                  Linha {activeLine}
                </span>
                <span
                  className={`${s.mono} ${s.muted} text-[11px] font-semibold tabular-nums`}
                >
                  Explicação {activeStepIndex + 1} de {annotatedLineNumbers.length}
                </span>
              </div>

              {annotatedLineNumbers.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className={`${s.btn} cursor-pointer`}
                    style={{
                      padding: "0.3rem 0.65rem",
                      fontSize: "11.5px",
                      borderRadius: "8px",
                      gap: "0.25rem",
                    }}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Anterior</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={`${s.btnBrand} cursor-pointer`}
                    style={{
                      padding: "0.3rem 0.7rem",
                      fontSize: "11.5px",
                      borderRadius: "8px",
                      gap: "0.25rem",
                    }}
                  >
                    <span>Próxima linha</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            <div key={activeLine} className={`${s.note} ${s.fadeIn} px-3.5 py-2.5`}>
              <p className="text-xs sm:text-[13.5px] leading-relaxed">
                {resolvedAnnotations[activeLine]}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
