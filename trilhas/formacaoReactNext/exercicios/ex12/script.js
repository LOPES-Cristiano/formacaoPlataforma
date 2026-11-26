(() => {
  "use strict";

  const PAIR_DATA = {
    BTC: { price: "BTC → R$ 542.800,00", delayMs: 900 },
    ETH: { price: "ETH → R$ 18.450,00", delayMs: 450 },
    SOL: { price: "SOL → R$ 940,00", delayMs: 150 },
  };

  let isMounted = true;
  let selectedPair = "BTC";
  let activeTimersCount = 0;
  let abortedRequestsCount = 0;
  let heartbeatTicks = 0;

  /** @type {(() => void) | null} */
  let currentHeartbeatCleanup = null;
  /** @type {AbortController | null} */
  let currentAbortController = null;

  /** @type {string[]} */
  const logs = [];
  function pushLog(msg) {
    logs.unshift(msg);
    if (logs.length > 10) logs.pop();
    const ul = document.getElementById("network-log");
    ul.replaceChildren(
      ...logs.map((line) => {
        const li = document.createElement("li");
        li.className = "net-item";
        li.textContent = line;
        return li;
      })
    );
  }

  function updateCountersUI() {
    document.getElementById("mount-state").textContent = isMounted ? "🟢 Montado" : "⚪ Desmontado";
    const timersEl = document.getElementById("active-timers");
    timersEl.textContent = String(activeTimersCount);
    timersEl.className = activeTimersCount > 1 || (!isMounted && activeTimersCount > 0) ? "leak" : "";
    document.getElementById("aborted-reqs").textContent = String(abortedRequestsCount);

    const statusEl = document.getElementById("cleanup-status");
    const heartbeatSrc = startHeartbeatEffect.toString();
    const fetchSrc = fetchPairQuote.toString();
    const hasClear = heartbeatSrc.includes("clearInterval(");
    const hasAbort = fetchSrc.includes(".abort()");

    if (hasClear && hasAbort) {
      statusEl.textContent = "✅ Cleanup & AbortController Protegidos!";
      statusEl.className = "status-pill ok";
    } else {
      statusEl.textContent = "🐛 Vazamento de Timer / Race Condition Ativos!";
      statusEl.className = "status-pill bug";
    }
  }

  // =========================================================================
  // CAÇA-BUG 1: Efeito de Heartbeat sem clearInterval no cleanup!
  // =========================================================================
  function startHeartbeatEffect() {
    activeTimersCount += 1;
    updateCountersUI();

    const timerId = setInterval(() => {
      heartbeatTicks += 1;
      const tickEl = document.getElementById("quote-tick");
      if (tickEl) {
        tickEl.textContent =
          "Ticks do Heartbeat: " + heartbeatTicks + " (Timers vivos: " + activeTimersCount + ")";
      }
      updateCountersUI();
    }, 1200);

    // TODO 1: BUG DE MEMORY LEAK! Retorne uma função de cleanup que chame clearInterval(timerId)
    // e decremente activeTimersCount -= 1 (seguido de updateCountersUI())!
    return () => {
      // Descomente/implemente aqui: clearInterval(timerId); activeTimersCount -= 1; updateCountersUI();
    };
  }

  // =========================================================================
  // CAÇA-BUG 2: Busca Assíncrona sem AbortController (Race Condition!)
  // =========================================================================
  function fetchPairQuote(pair) {
    // TODO 2: Antes de iniciar a nova busca, cancele a requisição anterior se existir:
    // if (currentAbortController) { currentAbortController.abort(); }
    // Depois instancie currentAbortController = new AbortController() e guarde const { signal } = currentAbortController;

    const info = PAIR_DATA[pair];
    document.getElementById("quote-pair-label").textContent = "Par Selecionado: " + pair + "/BRL";
    document.getElementById("quote-price").textContent = "Buscando " + pair + " (" + info.delayMs + "ms)...";
    pushLog("📡 GET /api/quote?pair=" + pair + " iniciado (" + info.delayMs + "ms)");

    setTimeout(() => {
      // TODO 2 (continuação): Se signal.aborted for true, incremente abortedRequestsCount,
      // registre pushLog("🛑 Abortado: resposta atrasada de " + pair + " descartada!"),
      // chame updateCountersUI() e dê return ANTES de sobrescrever quote-price!

      if (!isMounted) return;
      document.getElementById("quote-price").textContent = info.price;
      pushLog("📥 Resposta aplicada na UI: " + info.price);
      updateCountersUI();
    }, info.delayMs);
  }

  function mountWidget() {
    isMounted = true;
    document.getElementById("widget-container").hidden = false;
    document.getElementById("pair-buttons").hidden = false;
    currentHeartbeatCleanup = startHeartbeatEffect();
    fetchPairQuote(selectedPair);
    updateCountersUI();
  }

  function unmountWidget() {
    isMounted = false;
    if (typeof currentHeartbeatCleanup === "function") {
      currentHeartbeatCleanup();
      currentHeartbeatCleanup = null;
    }
    if (currentAbortController) {
      currentAbortController.abort();
      currentAbortController = null;
    }
    document.getElementById("widget-container").hidden = true;
    document.getElementById("pair-buttons").hidden = true;
    pushLog("⚪ Componente desmontado.");
    updateCountersUI();
  }

  document.getElementById("btn-toggle-mount").addEventListener("click", () => {
    if (isMounted) unmountWidget();
    else mountWidget();
  });

  document.querySelectorAll(".btn-pair").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-pair").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedPair = btn.dataset.pair;
      fetchPairQuote(selectedPair);
    });
  });

  mountWidget();
})();
