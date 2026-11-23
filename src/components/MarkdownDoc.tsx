"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

function CodeSnippetBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  return (
    <div className="group relative my-3 overflow-hidden rounded-xl border border-border bg-surface-muted/80 dark:bg-zinc-950">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copiar trecho de código"
        className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-muted-foreground opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:text-foreground transition cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-success" />
            <span>Copiado</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" />
            <span>Copiar</span>
          </>
        )}
      </button>
      <pre className="overflow-x-auto p-3.5 pr-16 font-mono text-xs leading-relaxed text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function formatInline(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded-md border border-brand-border/60 bg-brand-soft px-1.5 py-0.5 font-mono text-xs font-medium text-brand-soft-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function MarkdownDoc({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(<CodeSnippetBlock key={`code-${i}`} code={codeLines.join("\n")} />);
      i++;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h1
          key={`h1-${i}`}
          className="mt-1 mb-3 text-base sm:text-lg font-bold tracking-tight text-foreground"
        >
          {formatInline(line.slice(2))}
        </h1>
      );
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="mt-5 mb-2 flex items-center gap-2 text-sm font-semibold text-brand first:mt-0"
        >
          {formatInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-4 mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          {formatInline(line.slice(4))}
        </h3>
      );
    } else if (/^\d+\.\s/.test(line.trim())) {
      const match = line.trim().match(/^(\d+)\.\s+(.*)$/);
      blocks.push(
        <div key={`ol-${i}`} className="my-1.5 flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-bold text-brand-soft-foreground">
            {match?.[1]}
          </span>
          <span className="flex-1">{formatInline(match?.[2] ?? line.trim())}</span>
        </div>
      );
    } else if (line.trim().startsWith("- ")) {
      blocks.push(
        <div key={`ul-${i}`} className="my-1 flex items-start gap-2 pl-1 text-sm leading-relaxed text-foreground/90">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
          <span className="flex-1">{formatInline(line.trim().slice(2))}</span>
        </div>
      );
    } else if (line.trim() === "") {
      blocks.push(<div key={`sp-${i}`} className="h-1.5" />);
    } else {
      blocks.push(
        <p key={`p-${i}`} className="text-sm leading-relaxed text-muted-foreground">
          {formatInline(line)}
        </p>
      );
    }
    i++;
  }

  return <div className="space-y-0.5">{blocks}</div>;
}
