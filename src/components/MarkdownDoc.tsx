"use client";

import React from "react";

function formatInline(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-zinc-800/90 px-1.5 py-0.5 font-mono text-xs text-indigo-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-zinc-100">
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
      blocks.push(
        <pre
          key={`code-${i}`}
          className="my-3 overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      i++;
      continue;
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h1 key={`h1-${i}`} className="mt-2 mb-3 text-lg font-bold text-white">
          {formatInline(line.slice(2))}
        </h1>
      );
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="mt-5 mb-2 text-sm font-semibold text-indigo-300 first:mt-0"
        >
          {formatInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={`h3-${i}`} className="mt-4 mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {formatInline(line.slice(4))}
        </h3>
      );
    } else if (/^\d+\.\s/.test(line.trim())) {
      blocks.push(
        <p key={`ol-${i}`} className="ml-2 my-1 text-sm leading-relaxed text-zinc-300">
          {formatInline(line.trim())}
        </p>
      );
    } else if (line.trim().startsWith("- ")) {
      blocks.push(
        <p key={`ul-${i}`} className="ml-3 my-1 text-sm leading-relaxed text-zinc-300">
          • {formatInline(line.trim().slice(2))}
        </p>
      );
    } else if (line.trim() === "") {
      blocks.push(<div key={`sp-${i}`} className="h-2" />);
    } else {
      blocks.push(
        <p key={`p-${i}`} className="text-sm leading-relaxed text-zinc-300">
          {formatInline(line)}
        </p>
      );
    }
    i++;
  }

  return <div className="space-y-0.5">{blocks}</div>;
}
