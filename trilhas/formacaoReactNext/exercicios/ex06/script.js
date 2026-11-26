(() => {
  "use strict";

  // =========================================================================
  // MICRO-MOTOR DE HOOKS (Simulação fiel da lista de estados da Fiber do React)
  // =========================================================================
  /** @type {unknown[]} */
  const hookSlots = [];
  /** @type {boolean[]} */
  const initializedSlots = [];
  let hookCursor = 0;
  let renderCount = 0;
  let bailoutCount = 0;
  let lazyInitCalls = 0;

  /**
   * Implementação didática do React.useState
   * @template T
   * @param {T | (() => T)} initialValue
   * @returns {[T, (next: T | ((prev: T) => T)) => void]}
   */
  function useState(initialValue) {
    const slotIndex = hookCursor;
    hookCursor += 1;

    if (!initializedSlots[slotIndex]) {
      // TODO 1: Suporte Lazy Initialization!
      // Se typeof initialValue === "function", chame initialValue() para obter o estado inicial;
      // caso contrário, use initialValue diretamente.
      hookSlots[slotIndex] =
        typeof initialValue === "function"
          ? /** @type {() => T} */ (initialValue)()
          : initialValue;
      initializedSlots[slotIndex] = true;
    }

    /**
     * @param {T | ((prev: T) => T)} nextOrUpdater
     */
    function setState(nextOrUpdater) {
      const prevValue = /** @type {T} */ (hookSlots[slotIndex]);
      const nextValue =
        typeof nextOrUpdater === "function"
          ? /** @type {(prev: T) => T} */ (nextOrUpdater)(prevValue)
          : nextOrUpdater;

      // TODO 2: Implemente o Bailout por Object.is(prevValue, nextValue)!
      // Hoje ele re-renderiza até quando o valor é idêntico!
      // Se Object.is(prevValue, nextValue) for true, incremente bailoutCount,
      // chame updateInspectorOnly() e dê return antes de scheduleRender()!
      if (false && Object.is(prevValue, nextValue)) {
        bailoutCount += 1;
        updateInspectorOnly();
        return;
      }

      hookSlots[slotIndex] = nextValue;
      scheduleRender();
    }

    return [/** @type {T} */ (hookSlots[slotIndex]), setState];
  }

  function scheduleRender() {
    // TODO 3: Garanta que hookCursor volte para 0 antes de cada render do componente!
    hookCursor = 0;
    renderCount += 1;
    const tree = FocusSessionWidget();
    document.getElementById("component-root").replaceChildren(tree);
    updateInspectorOnly();
  }

  // =========================================================================
  // COMPONENTE DECLARATIVO USANDO NOSSO useState
  // =========================================================================
  function FocusSessionWidget() {
    // Slot [0]: Lazy initializer (só deve rodar no mount!)
    const [minutes, setMinutes] = useState(() => {
      lazyInitCalls += 1;
      return 25;
    });
    // Slot [1]: String union
    const [mode, setMode] = useState("deep-work");
    // Slot [2]: Boolean
    const [soundOn, setSoundOn] = useState(true);

    const card = document.createElement("div");
    card.className = "focus-card";

    const timer = document.createElement("div");
    timer.className = "timer-display";
    timer.textContent = minutes + ":00 min";

    const chips = document.createElement("div");
    chips.className = "meta-chips";

    const modeChip = document.createElement("span");
    modeChip.className = "chip";
    modeChip.textContent = mode === "deep-work" ? "🧠 Modo Deep Work" : "🔎 Modo Code Review";

    const soundChip = document.createElement("span");
    soundChip.className = "chip";
    soundChip.textContent = soundOn ? "🔔 Alerta Sonoro Ativo" : "🔕 Silencioso";
    chips.append(modeChip, soundChip);

    const grid = document.createElement("div");
    grid.className = "btn-grid";

    const btnPlus = createBtn("+5 Minutos (Slot 0)", () => setMinutes((m) => Math.min(90, m + 5)));
    const btnMinus = createBtn("-5 Minutos (Slot 0)", () => setMinutes((m) => Math.max(5, m - 5)));
    const btnMode = createBtn("Alternar Modo (Slot 1)", () =>
      setMode((m) => (m === "deep-work" ? "review" : "deep-work"))
    );
    const btnSound = createBtn("Alternar Som (Slot 2)", () => setSoundOn((s) => !s));
    const btnBailout = createBtn(
      "Definir Mesmo Valor: setMinutes(" + minutes + ") — Testar Bailout Object.is",
      () => setMinutes(minutes),
      true
    );

    grid.append(btnPlus, btnMinus, btnMode, btnSound, btnBailout);
    card.append(timer, chips, grid);
    return card;
  }

  function createBtn(label, onClick, wide = false) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hook-btn" + (wide ? " hook-btn--wide" : "");
    btn.textContent = label;
    btn.addEventListener("click", onClick);
    return btn;
  }

  function updateInspectorOnly() {
    document.getElementById("render-badge").textContent = "Renders: " + renderCount;
    document.getElementById("bailout-badge").textContent = "Bailouts evitados: " + bailoutCount;

    const slotNames = ["minutes (lazy)", "mode", "soundOn"];
    const rows = hookSlots.map((val, idx) => {
      const row = document.createElement("div");
      row.className = "slot-row";
      const left = document.createElement("span");
      left.className = "slot-idx";
      left.textContent = "Slot[" + idx + "] • " + (slotNames[idx] || "hook");
      const right = document.createElement("span");
      right.className = "slot-val";
      right.textContent = JSON.stringify(val);
      row.append(left, right);
      return row;
    });
    document.getElementById("slots-table").replaceChildren(...rows);

    checkEngineHealth();
  }

  function checkEngineHealth() {
    const statusEl = document.getElementById("engine-status");
    // Testa se um setState idêntico faz bailout real sem incrementar renderCount
    const rendersBefore = renderCount;
    const currentSlot0 = hookSlots[0];
    // Simula verificação observando se bailoutCount incrementa ao clicar ou testando diretamente:
    if (bailoutCount > 0 && lazyInitCalls === 1 && rendersBefore >= 1) {
      statusEl.textContent = "✅ Bailout Object.is & Slots Funcionando!";
      statusEl.className = "engine-badge ok";
    } else {
      statusEl.textContent =
        "⏳ Ative o Object.is em TODO 2 e clique em 'Testar Bailout' para validar";
      statusEl.className = "engine-badge pending";
    }
  }

  scheduleRender();
})();
