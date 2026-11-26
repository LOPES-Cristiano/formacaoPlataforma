(() => {
  "use strict";

  const state = {
    roomId: "payments",
    compactHud: false,
  };

  let renderCount = 0;
  let connectionCount = 0;
  let skippedEffectCount = 0;

  /** @type {Array<{ deps: unknown[] | undefined, cleanup: (() => void) | void }>} */
  const effectSlots = [];
  let effectCursor = 0;
  /** @type {Array<{ type: "connect" | "cleanup" | "skip", text: string }>} */
  const logs = [];

  function logEvent(type, text) {
    logs.unshift({ type, text });
    if (logs.length > 16) logs.pop();
  }

  /**
   * Compara arrays de dependências exatamente como o React (Object.is elemento a elemento).
   * @param {unknown[] | undefined} prevDeps
   * @param {unknown[] | undefined} nextDeps
   * @returns {boolean}
   */
  function haveDepsChanged(prevDeps, nextDeps) {
    if (!prevDeps || !nextDeps) return true;
    if (prevDeps.length !== nextDeps.length) return true;

    // TODO 1: Retorne true somente se algum item mudou (!Object.is(dep, prevDeps[i])).
    return nextDeps.some((dep, i) => !Object.is(dep, prevDeps[i]));
  }

  /**
   * Micro-implementação do React.useEffect
   * @param {() => (void | (() => void))} create
   * @param {unknown[]} [deps]
   */
  function useEffect(create, deps) {
    const idx = effectCursor++;
    const prevSlot = effectSlots[idx];

    if (prevSlot && !haveDepsChanged(prevSlot.deps, deps)) {
      skippedEffectCount += 1;
      logEvent("skip", "⏭️ Render #" + renderCount + ": [roomId] intacto → efeito pulado!");
      return;
    }

    if (prevSlot && typeof prevSlot.cleanup === "function") {
      prevSlot.cleanup();
    }

    const cleanup = create();
    effectSlots[idx] = { deps, cleanup };
  }

  function mountTelemetryEffects() {
    const currentRoom = state.roomId;

    // TODO 2: Passe [state.roomId] no 2º parâmetro do useEffect!
    // Sem o array de dependências, alternar o Modo Compacto reconecta o WebSocket sem necessidade!
    useEffect(() => {
      connectionCount += 1;
      document.title = "Telemetria #" + currentRoom;
      logEvent(
        "connect",
        "🟢 Render #" + renderCount + ": WebSocket conectado em #" + currentRoom
      );

      // TODO 3: Retorne uma função de cleanup para encerrar a conexão anterior ao mudar de sala:
      // return () => logEvent("cleanup", "🔌 Cleanup: encerrada conexão de #" + currentRoom);
      return () => {
        logEvent("cleanup", "🔌 Cleanup: encerrada conexão de #" + currentRoom);
      };
    }); // <-- TODO 2: adicione , [state.roomId] aqui!
  }

  function render() {
    renderCount += 1;
    effectCursor = 0;

    // 1. Fase de Renderização Pura
    const hudCard = document.getElementById("hud-card");
    hudCard.classList.toggle("compact", state.compactHud);
    document.getElementById("active-room").textContent = "#" + state.roomId;
    document.getElementById("render-counter").textContent = "Renders: " + renderCount;
    document.getElementById("hud-desc").textContent =
      (state.compactHud ? "Layout Compacto" : "Layout Expandido") +
      " • Sincronizado com stream #" +
      state.roomId +
      ".";

    // 2. Fase de Commit -> Dispara useEffects!
    mountTelemetryEffects();

    document.getElementById("conn-count").textContent = String(connectionCount);
    document.getElementById("skipped-count").textContent = String(skippedEffectCount);

    const logList = document.getElementById("effect-log");
    logList.replaceChildren(
      ...logs.map((entry) => {
        const li = document.createElement("li");
        li.className = "log-item " + entry.type;
        li.textContent = entry.text;
        return li;
      })
    );

    validateStatus();
  }

  function validateStatus() {
    const statusEl = document.getElementById("deps-status");
    const hasDepsArray = Array.isArray(effectSlots[0]?.deps) && effectSlots[0].deps.length === 1;
    const hasCleanup = typeof effectSlots[0]?.cleanup === "function";

    if (hasDepsArray && hasCleanup) {
      statusEl.textContent = "✅ Dependências [state.roomId] + Cleanup Ativos!";
      statusEl.className = "status-pill ok";
    } else {
      statusEl.textContent = "⏳ Pendente: passe [state.roomId] no useEffect (TODO 2)";
      statusEl.className = "status-pill pending";
    }
  }

  document.querySelectorAll(".btn-room").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-room").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.roomId = btn.dataset.room;
      render();
    });
  });

  document.getElementById("btn-toggle-hud").addEventListener("click", () => {
    state.compactHud = !state.compactHud;
    render();
  });

  document.getElementById("btn-clear-log").addEventListener("click", () => {
    logs.length = 0;
    document.getElementById("effect-log").replaceChildren();
  });

  render();
})();
