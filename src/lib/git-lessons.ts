export interface GitCommit {
  hash: string;
  message: string;
  branch: string;
  files: string[];
}

export interface GitRepoState {
  initialized: boolean;
  currentBranch: string;
  branches: string[];
  workingFiles: string[];
  stagedFiles: string[];
  commits: GitCommit[];
  stashed: boolean;
  hasConflict: boolean;
  conflictResolved: boolean;
  tags: string[];
  pushedBranches: string[];
  prOpened: boolean;
  commandsRun: string[];
}

export interface GitLessonGoal {
  id: string;
  label: string;
  check: (state: GitRepoState) => boolean;
}

export interface GitLessonConfig {
  slug: string;
  title: string;
  moduleTitle: string;
  summary: string;
  initialState: GitRepoState;
  suggestedCommands: string[];
  goals: GitLessonGoal[];
}

function makeHash(n: number): string {
  return (0x1a2b3c0 + n * 7919).toString(16).slice(0, 7);
}

const KNOWN_GIT_SUBCOMMANDS = [
  "init",
  "status",
  "add",
  "commit",
  "log",
  "branch",
  "checkout",
  "switch",
  "merge",
  "stash",
  "tag",
  "push",
  "pull",
  "fetch",
  "revert",
  "pr",
];

function suggestGitSubcommand(typo: string): string | null {
  const lower = typo.toLowerCase();
  const directMap: Record<string, string> = {
    staus: "status",
    statu: "status",
    stauts: "status",
    comit: "commit",
    committ: "commit",
    ad: "add",
    addd: "add",
    bracnh: "branch",
    brach: "branch",
    chekcout: "checkout",
    checout: "checkout",
    swicth: "switch",
    psh: "push",
    puhs: "push",
    pul: "pull",
    mrge: "merge",
    inti: "init",
    lgo: "log",
  };
  if (directMap[lower]) return directMap[lower];
  return (
    KNOWN_GIT_SUBCOMMANDS.find(
      (cmd) =>
        cmd.startsWith(lower.slice(0, 2)) && Math.abs(cmd.length - lower.length) <= 2
    ) ?? null
  );
}

export function executeGitCommand(
  prev: GitRepoState,
  rawInput: string
): { nextState: GitRepoState; output: string; isError?: boolean; hint?: string; clearScreen?: boolean } {
  const input = rawInput.trim();
  if (!input) return { nextState: prev, output: "" };

  const state: GitRepoState = {
    ...prev,
    branches: [...prev.branches],
    workingFiles: [...prev.workingFiles],
    stagedFiles: [...prev.stagedFiles],
    commits: [...prev.commits],
    tags: [...prev.tags],
    pushedBranches: [...prev.pushedBranches],
    commandsRun: [...prev.commandsRun, input],
  };

  const lower = input.toLowerCase();
  if (lower === "clear" || lower === "cls") {
    return { nextState: prev, output: "", clearScreen: true };
  }

  if (lower === "pwd") {
    return { nextState: prev, output: "/home/dev/projeto" };
  }

  if (lower === "ls" || lower === "ls -la" || lower === "ls -a") {
    const allFiles = Array.from(
      new Set([
        ...(state.initialized ? [".git/"] : []),
        ...state.workingFiles,
        ...state.stagedFiles,
        ...state.commits.flatMap((c) => c.files.filter((f) => f !== "merge" && f !== "revert")),
      ])
    );
    return {
      nextState: prev,
      output: allFiles.length > 0 ? allFiles.join("   ") : "(diretório vazio)",
    };
  }

  if (lower === "help" || lower === "git help" || lower === "git --help") {
    return {
      nextState: prev,
      output: [
        "Comandos disponíveis neste terminal:",
        "  git init                  Inicializa o repositório",
        "  git status                Mostra arquivos modificados e staged",
        "  git add <arquivo | .>     Envia arquivos para a Staging Area",
        '  git commit -m "msg"       Cria um commit com os arquivos no staging',
        "  git log                   Exibe o histórico de commits",
        "  git branch [nome]         Lista ou cria branches",
        "  git checkout -b <nome>    Cria e troca para uma nova branch",
        "  git merge <branch>        Integra outra branch na atual",
        "  git pull / git push       Sincroniza com o repositório remoto",
        "  git pr                    Abre um Pull Request para Code Review",
        "  git stash / revert / tag  Guarda rascunhos, reverte ou cria tags",
        "  ls / pwd / clear          Comandos auxiliares do terminal",
      ].join("\n"),
    };
  }

  const parts = input.split(/\s+/);
  if (parts[0] !== "git") {
    const maybeGit = KNOWN_GIT_SUBCOMMANDS.includes(parts[0].toLowerCase());
    return {
      nextState: prev,
      output: maybeGit
        ? `bash: ${parts[0]}: comando não encontrado. Você esqueceu o prefixo 'git'?`
        : `bash: ${parts[0]}: comando não reconhecido.`,
      hint: maybeGit
        ? `Tente: git ${input}`
        : "Digite 'help' para ver todos os comandos suportados.",
      isError: true,
    };
  }

  const sub = (parts[1] ?? "").toLowerCase();
  if (!sub) {
    return {
      nextState: prev,
      output: "Uso: git <comando> [opções]",
      hint: "Exemplos: git init, git status, git add ., git commit -m \"mensagem\"",
      isError: true,
    };
  }

  if (sub === "init") {
    const alreadyInit = state.initialized;
    state.initialized = true;
    if (state.branches.length === 0) state.branches.push("main");
    state.currentBranch = state.currentBranch || "main";
    return {
      nextState: state,
      output: alreadyInit
        ? "Reinitialized existing Git repository in /home/dev/projeto/.git/"
        : "Initialized empty Git repository in /home/dev/projeto/.git/ (branch: main)",
    };
  }

  if (!state.initialized) {
    return {
      nextState: prev,
      output: "fatal: not a git repository (or any of the parent directories): .git",
      hint: "Execute 'git init' primeiro para inicializar o repositório.",
      isError: true,
    };
  }

  if (sub === "status") {
    const lines = [`On branch ${state.currentBranch}`];
    if (state.hasConflict && !state.conflictResolved) {
      lines.push("Unmerged paths:\n  both modified:   app.js");
    }
    if (state.stagedFiles.length > 0) {
      lines.push(
        "Changes to be committed:\n" +
          state.stagedFiles.map((f) => `  staged:          ${f}`).join("\n")
      );
    }
    if (state.workingFiles.length > 0) {
      lines.push(
        "Untracked / modified files:\n" +
          state.workingFiles.map((f) => `  modified:        ${f}`).join("\n")
      );
    }
    if (
      state.stagedFiles.length === 0 &&
      state.workingFiles.length === 0 &&
      !(state.hasConflict && !state.conflictResolved)
    ) {
      lines.push("nothing to commit, working tree clean");
    }
    return { nextState: state, output: lines.join("\n") };
  }

  if (sub === "add") {
    const target = parts[2];
    if (!target) {
      return {
        nextState: prev,
        output: "Nothing specified, nothing added.",
        hint: "Use 'git add .' para adicionar todos os arquivos ou 'git add <arquivo>'.",
        isError: true,
      };
    }
    if (state.hasConflict && !state.conflictResolved) {
      state.conflictResolved = true;
      state.hasConflict = false;
      if (!state.stagedFiles.includes("app.js")) state.stagedFiles.push("app.js");
      return {
        nextState: state,
        output: "Conflito em 'app.js' marcado como resolvido e enviado à Staging Area.",
      };
    }
    if (target === "." || target === "-A" || target === "--all") {
      if (state.workingFiles.length === 0) {
        return {
          nextState: state,
          output:
            state.stagedFiles.length > 0
              ? "Os arquivos já estão na Staging Area prontos para commit."
              : "Nenhuma alteração pendente para adicionar.",
        };
      }
      const added = [...state.workingFiles];
      for (const f of added) {
        if (!state.stagedFiles.includes(f)) state.stagedFiles.push(f);
      }
      state.workingFiles = [];
      return {
        nextState: state,
        output: `Adicionado(s) à Staging Area: ${added.join(", ")}`,
      };
    }
    if (state.workingFiles.includes(target)) {
      state.workingFiles = state.workingFiles.filter((f) => f !== target);
      if (!state.stagedFiles.includes(target)) state.stagedFiles.push(target);
      return { nextState: state, output: `Arquivo '${target}' adicionado à Staging Area.` };
    }
    if (state.stagedFiles.includes(target)) {
      return { nextState: state, output: `Arquivo '${target}' já está na Staging Area.` };
    }
    return {
      nextState: prev,
      output: `fatal: pathspec '${target}' did not match any files`,
      hint:
        state.workingFiles.length > 0
          ? `Arquivos disponíveis: ${state.workingFiles.join(", ")} (ou use 'git add .').`
          : "Use 'git status' para conferir o estado dos arquivos.",
      isError: true,
    };
  }

  if (sub === "commit") {
    const mMatch = input.match(/-m\s+("([^"]+)"|'([^']+)'|(\S+))/);
    const msg = (mMatch?.[2] ?? mMatch?.[3] ?? mMatch?.[4] ?? "").trim();
    if (!msg) {
      return {
        nextState: prev,
        output: "error: mensagem do commit ausente ou inválida.",
        hint: 'Informe a mensagem entre aspas: git commit -m "feat: minha entrega"',
        isError: true,
      };
    }
    if (state.hasConflict && !state.conflictResolved) {
      return {
        nextState: prev,
        output: "error: Committing is not possible because you have unmerged files.",
        hint: "Resolva o conflito primeiro rodando 'git add app.js'.",
        isError: true,
      };
    }
    if (state.stagedFiles.length === 0) {
      return {
        nextState: prev,
        output: "nothing added to commit (Staging Area vazia).",
        hint:
          state.workingFiles.length > 0
            ? "Rode 'git add .' primeiro para mover os arquivos modificados para a Staging Area."
            : "Não há alterações pendentes no repositório.",
        isError: true,
      };
    }
    const commit: GitCommit = {
      hash: makeHash(state.commits.length + 1),
      message: msg,
      branch: state.currentBranch,
      files: [...state.stagedFiles],
    };
    state.commits.unshift(commit);
    state.stagedFiles = [];
    return {
      nextState: state,
      output: `[${state.currentBranch} ${commit.hash}] ${commit.message}\n ${commit.files.length} file(s) changed (${commit.files.join(", ")})`,
    };
  }

  if (sub === "log") {
    if (state.commits.length === 0) {
      return {
        nextState: state,
        output: "fatal: your current branch '" + state.currentBranch + "' does not have any commits yet",
        hint: "Faça seu primeiro commit com 'git add .' seguido de 'git commit -m \"mensagem\"'.",
      };
    }
    const lines = state.commits.map(
      (c, i) => `${c.hash} ${i === 0 ? `(HEAD -> ${c.branch}) ` : `(${c.branch}) `}${c.message}`
    );
    return { nextState: state, output: lines.join("\n") };
  }

  if (sub === "branch") {
    const newName = parts[2];
    if (!newName) {
      return {
        nextState: state,
        output: state.branches.map((b) => (b === state.currentBranch ? `* ${b}` : `  ${b}`)).join("\n"),
      };
    }
    if (state.branches.includes(newName)) {
      return {
        nextState: prev,
        output: `fatal: a branch named '${newName}' already exists`,
        hint: `Para trocar para ela, use: git checkout ${newName}`,
        isError: true,
      };
    }
    state.branches.push(newName);
    return { nextState: state, output: `Branch '${newName}' criada a partir de '${state.currentBranch}'.` };
  }

  if (sub === "checkout" || sub === "switch") {
    const createFlag = parts[2] === "-b" || parts[2] === "-c";
    const target = createFlag ? parts[3] : parts[2];
    if (!target) {
      return {
        nextState: prev,
        output: "error: informe o nome da branch de destino.",
        hint: "Exemplo: git checkout -b feat/login (cria e troca) ou git checkout main",
        isError: true,
      };
    }
    if (createFlag && !state.branches.includes(target)) {
      state.branches.push(target);
    }
    if (!state.branches.includes(target)) {
      return {
        nextState: prev,
        output: `error: pathspec '${target}' did not match any branch known to git`,
        hint: `Use 'git checkout -b ${target}' para criar e trocar para esta branch.`,
        isError: true,
      };
    }
    state.currentBranch = target;
    return { nextState: state, output: `Switched to branch '${target}'` };
  }

  if (sub === "merge") {
    const source = parts[2];
    if (!source) {
      return {
        nextState: prev,
        output: "error: informe qual branch deseja integrar.",
        hint: "Exemplo: git merge feat/checkout",
        isError: true,
      };
    }
    if (!state.branches.includes(source)) {
      return {
        nextState: prev,
        output: `merge: ${source} - not something we can merge`,
        hint: `Branches existentes: ${state.branches.join(", ")}`,
        isError: true,
      };
    }
    if (source === state.currentBranch) {
      return {
        nextState: state,
        output: `Already up to date (você já está na branch '${source}').`,
      };
    }
    if (state.hasConflict && !state.conflictResolved) {
      return {
        nextState: state,
        output: "CONFLICT (content): Merge conflict in app.js.",
        hint: 'Resolva com \'git add app.js\' e depois \'git commit -m "merge: resolve conflito"\'.',
        isError: true,
      };
    }
    const commit: GitCommit = {
      hash: makeHash(state.commits.length + 1),
      message: `Merge branch '${source}' into ${state.currentBranch}`,
      branch: state.currentBranch,
      files: ["merge"],
    };
    state.commits.unshift(commit);
    return { nextState: state, output: `Merge made by the 'ort' strategy: '${source}' → '${state.currentBranch}'.` };
  }

  if (sub === "stash") {
    const action = (parts[2] ?? "push").toLowerCase();
    if (action === "pop") {
      if (!state.stashed) {
        return { nextState: prev, output: "error: No stash entries found.", isError: true };
      }
      state.stashed = false;
      state.workingFiles.push("rascunho.js");
      return { nextState: state, output: "Alterações restauradas do stash para o Working Directory." };
    }
    state.stashed = true;
    state.workingFiles = [];
    return { nextState: state, output: "Saved working directory and index state WIP on " + state.currentBranch };
  }

  if (sub === "tag") {
    const tagName = parts[2];
    if (!tagName) return { nextState: state, output: state.tags.join("\n") || "(nenhuma tag criada)" };
    if (!state.tags.includes(tagName)) state.tags.push(tagName);
    return { nextState: state, output: `Tag '${tagName}' criada no commit atual (${state.commits[0]?.hash ?? "HEAD"}).` };
  }

  if (sub === "push") {
    if (!state.pushedBranches.includes(state.currentBranch)) {
      state.pushedBranches.push(state.currentBranch);
    }
    return {
      nextState: state,
      output: `Enumerating objects: done.\nTo github.com:formacaodev/projeto.git\n * [new branch]      ${state.currentBranch} -> ${state.currentBranch}`,
    };
  }

  if (sub === "pull" || sub === "fetch") {
    return {
      nextState: state,
      output: `From github.com:formacaodev/projeto.git\n * branch            ${state.currentBranch} -> FETCH_HEAD\nAlready up to date.`,
    };
  }

  if (sub === "revert") {
    const commit: GitCommit = {
      hash: makeHash(state.commits.length + 1),
      message: `Revert "${state.commits[0]?.message ?? "HEAD"}"`,
      branch: state.currentBranch,
      files: ["revert"],
    };
    state.commits.unshift(commit);
    return { nextState: state, output: `[${state.currentBranch} ${commit.hash}] ${commit.message}` };
  }

  if (sub === "pr") {
    state.prOpened = true;
    return {
      nextState: state,
      output: `Pull Request #42 aberto: ${state.currentBranch} → main (aguardando Code Review).`,
    };
  }

  const suggestion = suggestGitSubcommand(sub);
  return {
    nextState: prev,
    output: `git: '${sub}' is not a git command.`,
    hint: suggestion
      ? `Você quis dizer 'git ${suggestion}'?`
      : "Digite 'help' para ver os comandos suportados neste laboratório.",
    isError: true,
  };
}

export const GIT_LESSONS: Record<string, GitLessonConfig> = {
  ex01: {
    slug: "ex01",
    title: "Inicializando um Repositório e Primeiro Commit",
    moduleTitle: "Módulo 1 — Fundamentos do Git",
    summary: "Aprenda o fluxo essencial: inicializar o repositório (`git init`), preparar arquivos (`git add`) e registrar o histórico (`git commit`).",
    initialState: {
      initialized: false,
      currentBranch: "main",
      branches: ["main"],
      workingFiles: ["README.md", "index.js"],
      stagedFiles: [],
      commits: [],
      stashed: false,
      hasConflict: false,
      conflictResolved: false,
      tags: [],
      pushedBranches: [],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: ["git init", "git status", "git add .", 'git commit -m "chore: primeiro commit"'],
    goals: [
      { id: "g1", label: "Inicializar o repositório com git init", check: (s) => s.initialized },
      { id: "g2", label: "Adicionar os arquivos ao staging e criar 1 commit", check: (s) => s.commits.length >= 1 },
    ],
  },
  ex02: {
    slug: "ex02",
    title: "Inspecionando Estado e Histórico (status & log)",
    moduleTitle: "Módulo 1 — Fundamentos do Git",
    summary: "Use `git status` para acompanhar arquivos modificados, adicione apenas o arquivo desejado e confira o histórico com `git log`.",
    initialState: {
      initialized: true,
      currentBranch: "main",
      branches: ["main"],
      workingFiles: ["app.js", "config.example.env"],
      stagedFiles: [],
      commits: [{ hash: "1a2b3c0", message: "init: estrutura inicial", branch: "main", files: ["README.md"] }],
      stashed: false,
      hasConflict: false,
      conflictResolved: false,
      tags: [],
      pushedBranches: [],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: ["git status", "git add app.js", 'git commit -m "feat: adiciona app.js"', "git log"],
    goals: [
      { id: "g1", label: "Criar um novo commit contendo app.js", check: (s) => s.commits.some((c) => c.files.includes("app.js")) },
      { id: "g2", label: "Consultar o histórico com git log", check: (s) => s.commandsRun.some((c) => c.startsWith("git log")) },
    ],
  },
  ex03: {
    slug: "ex03",
    title: "Repositórios Remotos (push, pull e fetch)",
    moduleTitle: "Módulo 2 — GitHub & Colaboração",
    summary: "Sincronize seu repositório local com o GitHub usando `git pull` para trazer atualizações e `git push` para publicar seus commits.",
    initialState: {
      initialized: true,
      currentBranch: "main",
      branches: ["main"],
      workingFiles: ["perfil.js"],
      stagedFiles: [],
      commits: [{ hash: "1a2b3c0", message: "init: projeto base", branch: "main", files: ["README.md"] }],
      stashed: false,
      hasConflict: false,
      conflictResolved: false,
      tags: [],
      pushedBranches: [],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: ["git pull", "git add .", 'git commit -m "feat: tela de perfil"', "git push"],
    goals: [
      { id: "g1", label: "Sincronizar com git pull ou git fetch", check: (s) => s.commandsRun.some((c) => c.startsWith("git pull") || c.startsWith("git fetch")) },
      { id: "g2", label: "Commitar perfil.js e enviar com git push", check: (s) => s.commits.length >= 2 && s.pushedBranches.includes("main") },
    ],
  },
  ex04: {
    slug: "ex04",
    title: "Branches Isoladas para Novas Features",
    moduleTitle: "Módulo 2 — GitHub & Colaboração",
    summary: "Nunca desenvolva funcionalidades grandes direto na `main`. Crie uma branch dedicada (`git checkout -b feat/login`) e faça commit nela.",
    initialState: {
      initialized: true,
      currentBranch: "main",
      branches: ["main"],
      workingFiles: ["login.js"],
      stagedFiles: [],
      commits: [{ hash: "1a2b3c0", message: "init: base", branch: "main", files: ["README.md"] }],
      stashed: false,
      hasConflict: false,
      conflictResolved: false,
      tags: [],
      pushedBranches: ["main"],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: ["git checkout -b feat/login", "git add .", 'git commit -m "feat: adiciona login"'],
    goals: [
      { id: "g1", label: "Criar e trocar para uma nova branch (ex.: feat/login)", check: (s) => s.currentBranch !== "main" },
      { id: "g2", label: "Fazer commit na nova branch", check: (s) => s.commits.some((c) => c.branch !== "main") },
    ],
  },
  ex05: {
    slug: "ex05",
    title: "Merge e Resolução de Conflitos Simulada",
    moduleTitle: "Módulo 2 — GitHub & Colaboração",
    summary: "Duas pessoas editaram a mesma linha de `app.js`. Resolva o conflito marcando o arquivo com `git add app.js` e conclua com um commit de merge.",
    initialState: {
      initialized: true,
      currentBranch: "main",
      branches: ["main", "feat/desconto"],
      workingFiles: [],
      stagedFiles: [],
      commits: [
        { hash: "1a2b400", message: "fix: ajuste preco na main", branch: "main", files: ["app.js"] },
        { hash: "1a2b3c0", message: "init: loja", branch: "main", files: ["app.js"] },
      ],
      stashed: false,
      hasConflict: true,
      conflictResolved: false,
      tags: [],
      pushedBranches: ["main"],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: ["git status", "git add app.js", 'git commit -m "merge: resolve conflito em app.js"'],
    goals: [
      { id: "g1", label: "Marcar o conflito em app.js como resolvido (git add app.js)", check: (s) => s.conflictResolved },
      { id: "g2", label: "Finalizar a resolução criando o commit de merge", check: (s) => s.conflictResolved && s.stagedFiles.length === 0 && s.commits.length >= 3 },
    ],
  },
  ex06: {
    slug: "ex06",
    title: "Pull Request e Fluxo de Code Review",
    moduleTitle: "Módulo 3 — Fluxo Profissional",
    summary: "Publique sua branch de feature no remoto (`git push`) e abra um Pull Request (`git pr`) para revisão da equipe antes de integrar na `main`.",
    initialState: {
      initialized: true,
      currentBranch: "feat/busca",
      branches: ["main", "feat/busca"],
      workingFiles: ["busca.js"],
      stagedFiles: [],
      commits: [{ hash: "1a2b3c0", message: "init: app", branch: "main", files: ["README.md"] }],
      stashed: false,
      hasConflict: false,
      conflictResolved: false,
      tags: [],
      pushedBranches: ["main"],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: ["git add .", 'git commit -m "feat: busca global"', "git push", "git pr"],
    goals: [
      { id: "g1", label: "Commitar e enviar a branch feat/busca (git push)", check: (s) => s.pushedBranches.includes("feat/busca") && s.commits.length >= 2 },
      { id: "g2", label: "Abrir o Pull Request para Code Review (git pr)", check: (s) => s.prOpened },
    ],
  },
  ex07: {
    slug: "ex07",
    title: "Tags de Release, Stash e Revert Seguro",
    moduleTitle: "Módulo 3 — Fluxo Profissional",
    summary: "Use `git stash` para guardar trabalho em andamento, `git revert` para desfazer um commit publicado com segurança e `git tag v1.0.0` para marcar a release.",
    initialState: {
      initialized: true,
      currentBranch: "main",
      branches: ["main"],
      workingFiles: ["rascunho.js"],
      stagedFiles: [],
      commits: [
        { hash: "1a2b500", message: "feat: bug em producao", branch: "main", files: ["api.js"] },
        { hash: "1a2b3c0", message: "init: base", branch: "main", files: ["README.md"] },
      ],
      stashed: false,
      hasConflict: false,
      conflictResolved: false,
      tags: [],
      pushedBranches: ["main"],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: ["git stash", "git revert HEAD", "git tag v1.0.0"],
    goals: [
      { id: "g1", label: "Guardar alterações pendentes com git stash", check: (s) => s.stashed || s.commandsRun.some((c) => c.startsWith("git stash")) },
      { id: "g2", label: "Reverter com segurança (git revert HEAD) e criar uma tag (git tag v1.0.0)", check: (s) => s.commits.some((c) => c.message.startsWith("Revert")) && s.tags.length >= 1 },
    ],
  },
  ex08: {
    slug: "ex08",
    title: "Projeto Integrador: Fluxo Completo Branch → PR → Release",
    moduleTitle: "Módulo 3 — Fluxo Profissional",
    summary: "Execute o ciclo completo de um desenvolvedor profissional: crie uma branch, commite sua entrega, publique, abra PR, volte para `main`, faça merge e crie a tag `v1.1.0`.",
    initialState: {
      initialized: true,
      currentBranch: "main",
      branches: ["main"],
      workingFiles: ["checkout.js"],
      stagedFiles: [],
      commits: [{ hash: "1a2b3c0", message: "release: v1.0.0", branch: "main", files: ["README.md"] }],
      stashed: false,
      hasConflict: false,
      conflictResolved: false,
      tags: ["v1.0.0"],
      pushedBranches: ["main"],
      prOpened: false,
      commandsRun: [],
    },
    suggestedCommands: [
      "git checkout -b feat/checkout",
      "git add .",
      'git commit -m "feat: fluxo de checkout"',
      "git push",
      "git pr",
      "git checkout main",
      "git merge feat/checkout",
      "git tag v1.1.0",
    ],
    goals: [
      { id: "g1", label: "Criar branch de feature, commitar e abrir PR", check: (s) => s.branches.length >= 2 && s.prOpened },
      { id: "g2", label: "Integrar na main (git merge) e criar tag de release", check: (s) => s.currentBranch === "main" && s.commits.some((c) => c.message.startsWith("Merge")) && s.tags.length >= 2 },
    ],
  },
};

export function getGitLesson(exSlug: string): GitLessonConfig | null {
  return GIT_LESSONS[exSlug] ?? null;
}
