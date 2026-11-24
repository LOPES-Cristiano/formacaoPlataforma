"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FileJson,
  FilePlus,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  Lock,
  Trash2,
} from "lucide-react";

export interface WorkspaceFile {
  path: string;
  content: string;
  readOnly?: boolean;
  isEntry?: boolean;
}

interface TreeNode {
  name: string;
  path: string;
  type: "folder" | "file";
  file?: WorkspaceFile;
  children: TreeNode[];
}

interface FileExplorerTreeProps {
  files: WorkspaceFile[];
  folders: string[];
  activePath: string;
  defaultExtension: string;
  onSelectFile: (path: string) => void;
  onCreateFile: (path: string) => void;
  onCreateFolder: (path: string) => void;
  onDeleteFile: (path: string) => void;
  onDeleteFolder: (path: string) => void;
}

function getFileIcon(fileName: string) {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".java")) {
    return <FileCode2 className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />;
  }
  if (lower.endsWith(".js") || lower.endsWith(".mjs") || lower.endsWith(".ts")) {
    return <FileCode2 className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />;
  }
  if (lower.endsWith(".html")) {
    return <FileCode2 className="h-3.5 w-3.5 shrink-0 text-rose-500" aria-hidden="true" />;
  }
  if (lower.endsWith(".css")) {
    return <FileCode2 className="h-3.5 w-3.5 shrink-0 text-sky-500" aria-hidden="true" />;
  }
  if (lower.endsWith(".json")) {
    return <FileJson className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />;
  }
  if (lower.endsWith(".sh")) {
    return <FileCode2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />;
  }
  return <FileText className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />;
}

function buildTree(files: WorkspaceFile[], folders: string[]): TreeNode[] {
  const root: TreeNode[] = [];

  function ensureFolder(folderPath: string): TreeNode {
    const parts = folderPath.split("/").filter(Boolean);
    let currentList = root;
    let acc = "";
    let node!: TreeNode;

    for (const part of parts) {
      acc = acc ? `${acc}/${part}` : part;
      let existing = currentList.find((n) => n.type === "folder" && n.name === part);
      if (!existing) {
        existing = { name: part, path: acc, type: "folder", children: [] };
        currentList.push(existing);
      }
      node = existing;
      currentList = existing.children;
    }
    return node;
  }

  for (const folderPath of folders) {
    if (folderPath.trim()) ensureFolder(folderPath.trim());
  }

  for (const file of files) {
    const parts = file.path.split("/").filter(Boolean);
    if (parts.length === 0) continue;
    const fileName = parts[parts.length - 1];
    let targetList = root;
    if (parts.length > 1) {
      const parentFolder = ensureFolder(parts.slice(0, -1).join("/"));
      targetList = parentFolder.children;
    }
    targetList.push({
      name: fileName,
      path: file.path,
      type: "file",
      file,
      children: [],
    });
  }

  function sortNodes(nodes: TreeNode[]): TreeNode[] {
    nodes.sort((a, b) => {
      if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
      if (a.file?.isEntry && !b.file?.isEntry) return -1;
      if (!a.file?.isEntry && b.file?.isEntry) return 1;
      return a.name.localeCompare(b.name);
    });
    for (const n of nodes) {
      if (n.type === "folder") sortNodes(n.children);
    }
    return nodes;
  }

  return sortNodes(root);
}

export function FileExplorerTree({
  files,
  folders,
  activePath,
  defaultExtension,
  onSelectFile,
  onCreateFile,
  onCreateFolder,
  onDeleteFile,
  onDeleteFolder,
}: FileExplorerTreeProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [creating, setCreating] = useState<{
    mode: "file" | "folder";
    parentPath: string;
    value: string;
  } | null>(null);

  const tree = useMemo(() => buildTree(files, folders), [files, folders]);

  function toggleFolder(folderPath: string) {
    setExpanded((prev) => ({ ...prev, [folderPath]: prev[folderPath] === false }));
  }

  function startCreate(mode: "file" | "folder", parentPath = "") {
    if (parentPath) {
      setExpanded((prev) => ({ ...prev, [parentPath]: true }));
    }
    setCreating({ mode, parentPath, value: "" });
  }

  function submitCreate() {
    if (!creating) return;
    const raw = creating.value.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
    if (!raw || raw.includes("..")) {
      setCreating(null);
      return;
    }

    const fullPath = creating.parentPath ? `${creating.parentPath}/${raw}` : raw;

    if (creating.mode === "folder") {
      onCreateFolder(fullPath);
      setExpanded((prev) => ({ ...prev, [fullPath]: true }));
    } else {
      const hasExt = /\.[a-z0-9]+$/i.test(fullPath.split("/").pop() ?? "");
      const finalPath = hasExt ? fullPath : `${fullPath}${defaultExtension}`;
      onCreateFile(finalPath);
    }
    setCreating(null);
  }

  function renderNodes(nodes: TreeNode[], depth: number) {
    return nodes.map((node) => {
      const paddingLeft = 8 + depth * 12;

      if (node.type === "folder") {
        const isOpen = expanded[node.path] !== false;
        const hasReadOnly = node.children.some((c) => c.file?.readOnly);

        return (
          <div key={`dir:${node.path}`}>
            <div
              style={{ paddingLeft }}
              className="group flex items-center justify-between gap-1 rounded-md pr-1.5 py-1 text-xs text-foreground/90 hover:bg-surface-hover cursor-pointer select-none"
              onClick={() => toggleFolder(node.path)}
            >
              <div className="flex min-w-0 items-center gap-1.5">
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                )}
                {isOpen ? (
                  <FolderOpen className="h-3.5 w-3.5 shrink-0 text-brand" />
                ) : (
                  <Folder className="h-3.5 w-3.5 shrink-0 text-brand" />
                )}
                <span className="truncate font-medium">{node.name}</span>
              </div>

              <div
                className="flex shrink-0 items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  title={`Novo arquivo em ${node.name}`}
                  onClick={() => startCreate("file", node.path)}
                  className="rounded p-0.5 text-muted-foreground hover:bg-surface hover:text-foreground cursor-pointer"
                >
                  <FilePlus className="h-3 w-3" />
                </button>
                {node.children.length === 0 && !hasReadOnly && (
                  <button
                    type="button"
                    title={`Remover pasta ${node.name}`}
                    onClick={() => onDeleteFolder(node.path)}
                    className="rounded p-0.5 text-muted-foreground hover:bg-danger-soft hover:text-danger cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {isOpen && (
              <div>
                {creating && creating.parentPath === node.path && (
                  <div style={{ paddingLeft: paddingLeft + 14 }} className="pr-2 py-1">
                    <input
                      autoFocus
                      type="text"
                      value={creating.value}
                      onChange={(e) =>
                        setCreating((prev) => (prev ? { ...prev, value: e.target.value } : null))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") submitCreate();
                        if (e.key === "Escape") setCreating(null);
                      }}
                      onBlur={() => setCreating(null)}
                      placeholder={
                        creating.mode === "folder" ? "nome-pasta" : `Classe${defaultExtension}`
                      }
                      className="w-full rounded border border-brand bg-input px-2 py-0.5 font-mono text-[11px] text-input-foreground focus:outline-none"
                    />
                  </div>
                )}
                {renderNodes(node.children, depth + 1)}
              </div>
            )}
          </div>
        );
      }

      const file = node.file!;
      const isActive = file.path === activePath;
      const canDelete = !file.isEntry && !file.readOnly;

      return (
        <div
          key={`file:${file.path}`}
          style={{ paddingLeft: paddingLeft + 14 }}
          onClick={() => onSelectFile(file.path)}
          className={`group flex items-center justify-between gap-1.5 rounded-md pr-1.5 py-1 text-xs transition cursor-pointer select-none ${
            isActive
              ? "bg-brand-soft text-brand-soft-foreground font-semibold"
              : "text-foreground/85 hover:bg-surface-hover"
          }`}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            {getFileIcon(node.name)}
            <span className="truncate font-mono text-[11px]">{node.name}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {file.readOnly && (
              <span title="Somente leitura">
                <Lock className="h-3 w-3 text-muted-foreground/70" />
              </span>
            )}
            {file.isEntry && (
              <span className="rounded bg-surface-muted px-1 py-0.2 text-[9px] font-semibold uppercase text-muted-foreground">
                main
              </span>
            )}
            {canDelete && (
              <button
                type="button"
                title={`Excluir ${node.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteFile(file.path);
                }}
                className="rounded p-0.5 text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-danger-soft hover:text-danger transition cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      );
    });
  }

  return (
    <aside
      aria-label="Explorador de arquivos"
      className="flex h-full w-48 lg:w-52 shrink-0 flex-col border-r border-border bg-surface-muted/35 select-none"
    >
      <div className="flex items-center justify-between gap-1 border-b border-border px-2.5 py-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          Arquivos
        </span>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => startCreate("file", "")}
            title={`Novo arquivo (ex: Pessoa${defaultExtension} ou model/Pessoa${defaultExtension})`}
            className="rounded p-1 text-muted-foreground hover:bg-surface-hover hover:text-foreground transition cursor-pointer"
          >
            <FilePlus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => startCreate("folder", "")}
            title="Nova pasta (ex: model, utils)"
            className="rounded p-1 text-muted-foreground hover:bg-surface-hover hover:text-foreground transition cursor-pointer"
          >
            <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5">
        {creating && creating.parentPath === "" && (
          <div className="px-1.5 py-1">
            <input
              autoFocus
              type="text"
              value={creating.value}
              onChange={(e) =>
                setCreating((prev) => (prev ? { ...prev, value: e.target.value } : null))
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") submitCreate();
                if (e.key === "Escape") setCreating(null);
              }}
              onBlur={() => setCreating(null)}
              placeholder={
                creating.mode === "folder" ? "nome-pasta" : `Arquivo${defaultExtension}`
              }
              className="w-full rounded border border-brand bg-input px-2 py-1 font-mono text-[11px] text-input-foreground focus:outline-none"
            />
          </div>
        )}
        {renderNodes(tree, 0)}
      </div>
    </aside>
  );
}
