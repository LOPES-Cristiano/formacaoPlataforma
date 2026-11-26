(() => {
  "use strict";

  const SNIPPETS = [
    { title: "Suspense Streaming", tag: "Next.js App Router • loading.tsx" },
    { title: "React.cache() Deduplication", tag: "Server Components • Request Memoization" },
    { title: "Server Actions + useOptimistic", tag: "Mutations • Progressive Enhancement" },
    { title: "Route Handlers (route.ts)", tag: "Web Request / Response APIs" },
  ];

  // Fallback em memória caso o iframe esteja com storage bloqueado por sandbox
  const memoryFallbackStore = new Map();

  let rawKeystrokes = 0;
  let debouncedRuns = 0;

  /**
   * Custom Hook: useDebounce
   * @template T
   * @param {number} delayMs
   * @param {(val: T) => void} onCommit
   */
  function createUseDebounce(delayMs, onCommit) {
    /** @type {ReturnType<typeof setTimeout> | null} */
    let timerId = null;

    return function pushValue(nextVal) {
      // TODO 1: Cancele o timer anterior com clearTimeout(timerId) antes de agendar o novo setTimeout!
      // Sem o clearTimeout, todas as teclas disparam onCommit atrasadas em vez de agrupar em uma só!
      if (timerId !== null) {
        clearTimeout(timerId);
      }

      timerId = setTimeout(() => {
        debouncedRuns += 1;
        onCommit(nextVal);
        updateMetricsUI();
      }, delayMs);
    };
  }

  /**
   * Custom Hook: useLocalStorage resiliente (try/catch + fallback em memória)
   * @template T
   * @param {string} key
   * @param {T} initialValue
   */
  function createUseLocalStorage(key, initialValue) {
    function read() {
      // TODO 2: Leia de window.localStorage.getItem(key) dentro de try/catch com JSON.parse!
      try {
        const raw = window.localStorage.getItem(key);
        if (raw !== null) return JSON.parse(raw);
      } catch {
        if (memoryFallbackStore.has(key)) return memoryFallbackStore.get(key);
      }
      return initialValue;
    }

    function setValue(nextValue) {
      memoryFallbackStore.set(key, nextValue);
      try {
        window.localStorage.setItem(key, JSON.stringify(nextValue));
      } catch {
        // Ambiente sandboxed sem acesso a disco: fallback em memória preservado
      }
    }

    function clear() {
      memoryFallbackStore.delete(key);
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Ignora erro em iframe restrito
      }
    }

    return { read, setValue, clear };
  }

  const draftStorage = createUseLocalStorage(
    "formacao_react_ex15_draft",
    "• Custom Hooks extraem lógica com estado sem duplicar código entre componentes."
  );

  const debouncedSaveNote = createUseDebounce(350, (text) => {
    // TODO 3: Persista o rascunho chamando draftStorage.setValue(text) e atualize #saved-status!
    draftStorage.setValue(text);
    document.getElementById("saved-status").textContent =
      "Salvo às " + new Date().toLocaleTimeString("pt-BR");
  });

  const debouncedSearchSnippets = createUseDebounce(350, (query) => {
    renderSnippets(query);
  });

  function renderSnippets(query) {
    const q = String(query).trim().toLowerCase();
    const matches = SNIPPETS.filter(
      (s) => s.title.toLowerCase().includes(q) || s.tag.toLowerCase().includes(q)
    );

    const listEl = document.getElementById("snippet-results");
    listEl.replaceChildren(
      ...matches.map((item) => {
        const li = document.createElement("li");
        li.className = "snippet-item";
        const strong = document.createElement("strong");
        strong.textContent = item.title;
        const span = document.createElement("span");
        span.textContent = item.tag;
        li.append(strong, span);
        return li;
      })
    );
  }

  function updateMetricsUI() {
    document.getElementById("raw-events").textContent = String(rawKeystrokes);
    document.getElementById("debounced-events").textContent = String(debouncedRuns);

    const badge = document.getElementById("hooks-badge");
    const debounceSrc = createUseDebounce.toString();
    if (debounceSrc.includes("clearTimeout(")) {
      badge.textContent = "✅ useDebounce & useLocalStorage Ativos!";
      badge.className = "status-pill ok";
    } else {
      badge.textContent = "⏳ Pendente: adicione clearTimeout no useDebounce";
      badge.className = "status-pill pending";
    }
  }

  const noteEditor = /** @type {HTMLTextAreaElement} */ (document.getElementById("note-editor"));
  noteEditor.value = draftStorage.read();
  document.getElementById("char-count").textContent = noteEditor.value.length + " caracteres";

  noteEditor.addEventListener("input", () => {
    rawKeystrokes += 1;
    document.getElementById("saved-status").textContent = "Digitando (aguardando 350ms)...";
    document.getElementById("char-count").textContent = noteEditor.value.length + " caracteres";
    updateMetricsUI();
    debouncedSaveNote(noteEditor.value);
  });

  document.getElementById("snippet-search").addEventListener("input", (e) => {
    rawKeystrokes += 1;
    updateMetricsUI();
    debouncedSearchSnippets(e.target.value);
  });

  document.getElementById("btn-clear-storage").addEventListener("click", () => {
    draftStorage.clear();
    noteEditor.value = "";
    document.getElementById("char-count").textContent = "0 caracteres";
    document.getElementById("saved-status").textContent = "Rascunho limpo";
  });

  renderSnippets("");
  updateMetricsUI();
})();
