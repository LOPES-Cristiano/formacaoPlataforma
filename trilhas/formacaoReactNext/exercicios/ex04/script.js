(() => {
  "use strict";

  const SCENARIOS = {
    empty: { unreadCount: 0, cashbackPoints: 0, totalMinutes: 0, ticketsResolved: 0 },
    busy: { unreadCount: 7, cashbackPoints: 350, totalMinutes: 84, ticketsResolved: 12 },
    vip: { unreadCount: 0, cashbackPoints: 1200, totalMinutes: 0, ticketsResolved: 0 },
  };

  let currentScenario = "empty";

  function createPill(text, variant) {
    const span = document.createElement("span");
    span.className = "nav-pill nav-pill--" + variant;
    span.textContent = text;
    return span;
  }

  // =========================================================================
  // CAÇA-BUG: As 3 expressões abaixo imitam {valor && <Badge />} no JSX!
  // =========================================================================

  function renderUnreadSlot(unreadCount) {
    // TODO 1: Quando unreadCount é 0, "unreadCount && ..." retorna o número 0!
    // Troque por ternário explícito: unreadCount > 0 ? createPill(unreadCount + " não lidas", "unread") : null
    return unreadCount && createPill(unreadCount + " não lidas", "unread");
  }

  function renderCashbackSlot(points) {
    // TODO 2: Troque o curto-circuito abaixo para retornar null quando points <= 0
    return points && createPill("★ " + points + " pts", "points");
  }

  function renderSlaSlot(avgResponseMinutes) {
    // TODO 3: Quando 0 / 0 acontece, avgResponseMinutes é NaN, e "NaN && ..." retorna NaN na tela!
    // Use Number.isFinite(avgResponseMinutes) && avgResponseMinutes > 0 ? ... : null
    return avgResponseMinutes && createPill("SLA " + avgResponseMinutes + "m", "sla");
  }

  /**
   * Simula fielmente como o reconciliador JSX do React trata retornos de expressões {expr}:
   * - null, undefined e boolean: ignorados (não geram nó no DOM)
   * - number (inclusive 0 e NaN!) ou string: convertidos em TextNode visível!
   * - HTMLElement: anexado normalmente
   */
  function mountReactChildren(container, rawChildren) {
    const domNodes = [];
    const logEntries = [];
    let leaks = 0;

    rawChildren.forEach(({ name, value }) => {
      if (value === null || value === undefined || typeof value === "boolean") {
        logEntries.push({
          leaked: false,
          text: name + " → retornou " + String(value) + " (ignorado com segurança pelo React)",
        });
        return;
      }

      if (value instanceof HTMLElement) {
        domNodes.push(value);
        logEntries.push({
          leaked: false,
          text:
            name +
            ' → renderizou <span class="' +
            value.className +
            '">' +
            value.textContent +
            "</span>",
        });
        return;
      }

      // Vazamento clássico de 0 ou NaN!
      leaks += 1;
      domNodes.push(document.createTextNode(String(value)));
      logEntries.push({
        leaked: true,
        text:
          "🚨 VAZAMENTO em " +
          name +
          ": expressão avaliou para " +
          String(value) +
          ' (number) e o React imprimiu "' +
          String(value) +
          '" como texto solto na navbar!',
      });
    });

    if (domNodes.length === 0) {
      const cleanHint = document.createElement("span");
      cleanHint.className = "empty-clean-hint";
      cleanHint.textContent = "Nenhuma badge pendente";
      container.replaceChildren(cleanHint);
    } else {
      container.replaceChildren(...domNodes);
    }

    return { leaks, logEntries };
  }

  function render() {
    const data = SCENARIOS[currentScenario];
    const avgMinutes = Math.round(data.totalMinutes / data.ticketsResolved); // 0 / 0 => NaN!

    const children = [
      { name: "renderUnreadSlot", value: renderUnreadSlot(data.unreadCount) },
      { name: "renderCashbackSlot", value: renderCashbackSlot(data.cashbackPoints) },
      { name: "renderSlaSlot", value: renderSlaSlot(avgMinutes) },
    ];

    const navbarSlots = document.getElementById("navbar-slots");
    const { logEntries } = mountReactChildren(navbarSlots, children);

    const logList = document.getElementById("vdom-log");
    logList.replaceChildren(
      ...logEntries.map((entry) => {
        const li = document.createElement("li");
        li.className = "vdom-entry " + (entry.leaked ? "leaked" : "clean");
        li.textContent = entry.text;
        return li;
      })
    );

    // Verifica se o cenário crítico (empty) não vaza mais nenhum 0 ou NaN
    const emptyTest = [
      renderUnreadSlot(0),
      renderCashbackSlot(0),
      renderSlaSlot(NaN),
    ];
    const zeroScenarioClean = emptyTest.every(
      (v) => v === null || v === undefined || typeof v === "boolean"
    );
    const activeScenarioWorks =
      renderUnreadSlot(5) instanceof HTMLElement &&
      renderCashbackSlot(100) instanceof HTMLElement &&
      renderSlaSlot(7) instanceof HTMLElement;

    const detector = document.getElementById("leak-detector");
    if (zeroScenarioClean && activeScenarioWorks) {
      detector.textContent = "✅ Bug Corrigido: 0 e NaN blindados!";
      detector.className = "detector-badge ok";
    } else {
      detector.textContent = "🐛 Bug Ativo: valores falsy numéricos vazando!";
      detector.className = "detector-badge bug";
    }
  }

  document.querySelectorAll(".btn-state").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-state").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentScenario = btn.dataset.scenario;
      render();
    });
  });

  render();
})();
