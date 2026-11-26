(() => {
  "use strict";

  const REGION_PRICES = {
    "sa-east-1": 140,
    "us-east-1": 100,
    "eu-central-1": 120,
  };

  /**
   * Estado MÍNIMO elevado no componente pai (<CloudEstimatorApp />)
   */
  let parentState = {
    nodes: 4,
    region: "sa-east-1",
    haEnabled: true,
  };

  /**
   * Atualiza o estado compartilhado no pai e re-renderiza todos os filhos.
   * @param {Partial<typeof parentState>} patch
   */
  function updateParentState(patch) {
    parentState = { ...parentState, ...patch };
    renderAll();
  }

  /**
   * Calcula todos os valores derivados sem guardar estado duplicado!
   * @param {typeof parentState} state
   */
  function deriveInvoiceMetrics(state) {
    const unitPrice = REGION_PRICES[state.region] || 120;

    // TODO 1: Calcule baseCost (state.nodes * unitPrice),
    // haCost (Math.round(baseCost * 0.5) se state.haEnabled for true, senão 0)
    // e subtotal (baseCost + haCost).
    const baseCost = state.nodes * unitPrice;
    const haCost = state.haEnabled ? Math.round(baseCost * 0.5) : 0;
    const subtotal = baseCost + haCost;

    // TODO 2: Aplique 15% de desconto por volume (Math.round(subtotal * 0.15))
    // quando state.nodes >= 8 (caso contrário 0), e calcule monthlyTotal = subtotal - volumeDiscount!
    const volumeDiscount = 0; // <-- TODO: aplique 15% quando state.nodes >= 8
    const monthlyTotal = subtotal - volumeDiscount;

    const slaLabel = state.haEnabled
      ? "SLA Garantido: 99.99% (Multi-AZ Ativo)"
      : "SLA Padrão: 99.5% (Zona Única — risco de indisponibilidade)";

    return { baseCost, haCost, subtotal, volumeDiscount, monthlyTotal, slaLabel };
  }

  function renderAll() {
    const derived = deriveInvoiceMetrics(parentState);

    // Atualiza Irmão A (<ClusterControls />)
    document.getElementById("nodes-readout").textContent =
      parentState.nodes + (parentState.nodes === 1 ? " nó" : " nós");
    document.getElementById("range-nodes").value = String(parentState.nodes);
    document.getElementById("select-region").value = parentState.region;
    document.getElementById("toggle-ha").checked = parentState.haEnabled;

    // Atualiza Irmão B (<InvoiceSummary />)
    document.getElementById("sla-banner").textContent = derived.slaLabel;
    document.getElementById("val-base").textContent = "R$ " + derived.baseCost;
    document.getElementById("val-ha").textContent = "+ R$ " + derived.haCost;
    document.getElementById("val-discount").textContent = "- R$ " + derived.volumeDiscount;
    document.getElementById("val-total").textContent = "R$ " + derived.monthlyTotal + "/mês";

    validateCompletion();
  }

  function setupSiblingControls() {
    document.getElementById("range-nodes").addEventListener("input", (e) => {
      updateParentState({ nodes: Number(e.target.value) });
    });

    document.getElementById("select-region").addEventListener("change", (e) => {
      updateParentState({ region: e.target.value });
    });

    document.getElementById("toggle-ha").addEventListener("change", (e) => {
      // TODO 3: Eleve a mudança do checkbox para o estado do pai chamando updateParentState({ haEnabled: e.target.checked })
      updateParentState({ haEnabled: e.target.checked });
    });
  }

  function validateCompletion() {
    const test8Nodes = deriveInvoiceMetrics({ nodes: 10, region: "us-east-1", haEnabled: false });
    const statusEl = document.getElementById("derived-status");

    if (test8Nodes.volumeDiscount === 150 && test8Nodes.monthlyTotal === 850) {
      statusEl.textContent = "✅ Estado Elevado & Desconto Derivado OK!";
      statusEl.className = "status-chip ok";
    } else {
      statusEl.textContent = "⏳ Pendente: calcule volumeDiscount (15% para >= 8 nós) no TODO 2";
      statusEl.className = "status-chip pending";
    }
  }

  setupSiblingControls();
  renderAll();
})();
