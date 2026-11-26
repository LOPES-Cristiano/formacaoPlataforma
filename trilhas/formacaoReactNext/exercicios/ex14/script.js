(() => {
  "use strict";

  // Gera 2.400 linhas de log sintéticas determinísticas
  const SERVICES = ["payment-gateway", "auth-edge", "inventory-worker", "checkout-rsc"];
  const LEVELS = ["INFO", "INFO", "WARN", "ERROR"];
  const MESSAGES = [
    "Conexão TLS negociada em 14ms",
    "Timeout aguardando confirmação do provedor Pix",
    "Token de sessão renovado com sucesso",
    "Fila de eventos atingiu 82% da capacidade",
  ];

  const ALL_LOGS = Array.from({ length: 2400 }, (_, i) => ({
    id: i + 1,
    level: LEVELS[i % LEVELS.length],
    service: SERVICES[i % SERVICES.length],
    text: "[" + SERVICES[i % SERVICES.length] + "] " + MESSAGES[i % MESSAGES.length] + " (#" + (i + 1) + ")",
  }));

  // Equivalente ao React.useRef({ current: ... })
  const searchInputRef = { current: /** @type {HTMLInputElement | null} */ (document.getElementById("log-search")) };
  const shortcutClicksRef = { current: 0 };

  const state = {
    query: "",
    severity: "ALL",
    compactDensity: false,
  };

  let heavyCalculations = 0;
  let cacheHits = 0;
  /** @type {{ deps: unknown[] | null, value: typeof ALL_LOGS | null }} */
  const memoCache = { deps: null, value: null };

  /**
   * Micro-implementação do React.useMemo
   * @param {() => typeof ALL_LOGS} factory
   * @param {unknown[]} nextDeps
   */
  function useMemoFilter(factory, nextDeps) {
    // TODO 1: Verifique se memoCache.deps existe e se TODOS os itens coincidem via Object.is!
    // Quando coincidir, incremente cacheHits += 1 e retorne memoCache.value sem rodar factory()!
    const isHit =
      false && // <-- TODO: remova "false &&" para ativar o cache do useMemo!
      memoCache.deps !== null &&
      memoCache.deps.length === nextDeps.length &&
      nextDeps.every((dep, idx) => Object.is(dep, memoCache.deps[idx]));

    if (isHit) {
      cacheHits += 1;
      return memoCache.value;
    }

    heavyCalculations += 1;
    const computed = factory();
    memoCache.deps = nextDeps;
    memoCache.value = computed;
    return computed;
  }

  function render() {
    // Note que state.compactDensity NÃO está nas dependências do useMemo!
    const filtered = useMemoFilter(() => {
      const q = state.query.trim().toLowerCase();
      return ALL_LOGS.filter((item) => {
        const matchesLevel = state.severity === "ALL" || item.level === state.severity;
        const matchesQuery = q === "" || item.text.toLowerCase().includes(q);
        return matchesLevel && matchesQuery;
      });
    }, [state.query, state.severity]);

    const viewport = document.getElementById("log-viewport");
    viewport.classList.toggle("compact", state.compactDensity);

    // Renderiza os primeiros 60 resultados visíveis para manter o DOM leve
    const visibleSlice = filtered.slice(0, 60).map((entry) => {
      const li = document.createElement("li");
      li.className = "log-row lvl-" + entry.level;
      li.textContent = entry.level.padEnd(5, " ") + " • " + entry.text;
      return li;
    });
    viewport.replaceChildren(...visibleSlice);

    document.getElementById("match-summary").textContent =
      "Exibindo " +
      visibleSlice.length +
      " de " +
      filtered.length +
      " logs filtrados • Modo: " +
      (state.compactDensity ? "Compacto" : "Confortável");

    document.getElementById("calc-count").textContent = String(heavyCalculations);
    document.getElementById("hit-count").textContent = String(cacheHits);

    const statusEl = document.getElementById("memo-status");
    if (cacheHits > 0) {
      statusEl.textContent = "✅ useMemo Ativo (" + cacheHits + " Cache Hits!)";
      statusEl.className = "status-pill ok";
    } else {
      statusEl.textContent = "⏳ Ative o cache no TODO 1 e alterne a Densidade Compacta";
      statusEl.className = "status-pill pending";
    }
  }

  document.getElementById("log-search").addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  document.getElementById("severity-filter").addEventListener("change", (e) => {
    state.severity = e.target.value;
    render();
  });

  document.getElementById("btn-toggle-density").addEventListener("click", () => {
    state.compactDensity = !state.compactDensity;
    render();
  });

  document.getElementById("btn-focus-search").addEventListener("click", () => {
    // TODO 2: Use searchInputRef.current?.focus() e incremente shortcutClicksRef.current += 1
    // (Repare que mutar um ref e focar um input NÃO chama render()!)
    searchInputRef.current?.focus();
    shortcutClicksRef.current += 1;
    document.getElementById("ref-clicks").textContent = String(shortcutClicksRef.current);
  });

  render();
})();
