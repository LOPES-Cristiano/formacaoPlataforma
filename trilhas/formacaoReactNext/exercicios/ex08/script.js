(() => {
  "use strict";

  let committedUnits = 1;
  /** @type {Array<number | ((prev: number) => number)>} */
  let updateQueue = [];
  let flushScheduled = false;

  /**
   * Simula o batching automático do React 18+:
   * acumula todas as chamadas de setState do mesmo tick e processa a fila no microtask!
   * @param {number | ((prev: number) => number)} action
   */
  function enqueueSetUnits(action) {
    updateQueue.push(action);
    if (!flushScheduled) {
      flushScheduled = true;
      queueMicrotask(flushQueue);
    }
  }

  function flushQueue() {
    flushScheduled = false;
    const startVal = committedUnits;
    const stepsLog = ["Estado inicial no início do batch: " + startVal];

    let working = committedUnits;
    updateQueue.forEach((item, i) => {
      if (typeof item === "function") {
        const next = item(working);
        stepsLog.push("  #" + (i + 1) + " updater(" + working + ") → " + next + " ✅ (funcional)");
        working = next;
      } else {
        stepsLog.push(
          "  #" + (i + 1) + " valor fixo " + item + " → sobrescreveu para " + item + " ⚠️ (snapshot)"
        );
        working = item;
      }
    });

    updateQueue = [];
    committedUnits = working;
    stepsLog.push("Estado final pós-render: " + committedUnits);

    document.getElementById("batch-trace").textContent = stepsLog.join("\n");
    renderComponent();
  }

  // Cada render cria uma closure com a fotografia imutável 'snapshotUnits' daquele momento!
  let currentHandlers = null;

  function renderComponent() {
    const snapshotUnits = committedUnits;
    document.getElementById("units-value").textContent = String(snapshotUnits);

    currentHandlers = {
      handlePlusOne() {
        enqueueSetUnits((prev) => prev + 1);
      },

      handleTriplePack() {
        // TODO 1: BUG DE SNAPSHOT! As 3 chamadas abaixo leem o mesmo snapshotUnits congelado!
        // Troque cada linha por: enqueueSetUnits((prev) => prev + 1);
        enqueueSetUnits(snapshotUnits + 1);
        enqueueSetUnits(snapshotUnits + 1);
        enqueueSetUnits(snapshotUnits + 1);
      },

      handleDelayedBonus() {
        const msgEl = document.getElementById("pending-timer-msg");
        msgEl.textContent =
          "⏳ Timer de 1s agendado (capturou snapshotUnits = " +
          snapshotUnits +
          "). Clique em +1 agora para testar!";

        setTimeout(() => {
          // TODO 2: BUG DE STALE CLOSURE! Usar snapshotUnits + 10 apaga cliques feitos durante 1s!
          // Troque por atualizador funcional: enqueueSetUnits((prev) => prev + 10);
          enqueueSetUnits(snapshotUnits + 10);
          msgEl.textContent = "✓ Bônus de +10 processado na fila!";
        }, 1000);
      },
    };

    checkClosureHealth();
  }

  function checkClosureHealth() {
    const badge = document.getElementById("closure-status");
    const tripleSrc = currentHandlers.handleTriplePack.toString();
    const asyncSrc = currentHandlers.handleDelayedBonus.toString();

    const fixed =
      !tripleSrc.includes("snapshotUnits + 1") &&
      !asyncSrc.includes("snapshotUnits + 10");

    if (fixed) {
      badge.textContent = "✅ Atualizadores Funcionais Seguros!";
      badge.className = "status-badge ok";
    } else {
      badge.textContent = "🐛 Bug Ativo: Stale Closure detectada!";
      badge.className = "status-badge bug";
    }
  }

  document.getElementById("btn-plus-one").addEventListener("click", () => {
    currentHandlers.handlePlusOne();
  });
  document.getElementById("btn-triple-batch").addEventListener("click", () => {
    currentHandlers.handleTriplePack();
  });
  document.getElementById("btn-async-bonus").addEventListener("click", () => {
    currentHandlers.handleDelayedBonus();
  });
  document.getElementById("btn-reset").addEventListener("click", () => {
    committedUnits = 0;
    enqueueSetUnits(0);
  });

  renderComponent();
})();
