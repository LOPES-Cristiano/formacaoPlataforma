(() => {
  "use strict";

  const GOAL_MRR = 100000;
  const brl = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

  const dashboardState = {
    search: "",
    statusFilter: "all",
    contracts: [
      { id: "c-1", client: "Vértice Cloud S.A.", owner: "Helena", mrr: 28000, status: "active" },
      { id: "c-2", client: "Banco Horizonte", owner: "Marcos", mrr: 36000, status: "active" },
      { id: "c-3", client: "LogiFast Brasil", owner: "Helena", mrr: 14500, status: "risk" },
      { id: "c-4", client: " StartMed Digital", owner: "Sofia", mrr: 9000, status: "trial" },
    ],
  };

  /**
   * Calcula todos os KPIs executivos em uma única iteração sobre contracts!
   * @param {typeof dashboardState.contracts} contracts
   */
  function deriveExecutiveKpis(contracts) {
    let activeMrr = 0;
    let activeCount = 0;
    let riskMrr = 0;

    // TODO 1: Acumule activeMrr e activeCount para status === "active", e riskMrr para status === "risk"!
    for (const item of contracts) {
      if (item.status === "active") {
        activeMrr += item.mrr;
        activeCount += 1;
      } else if (item.status === "risk") {
        riskMrr += item.mrr;
      }
    }

    const avgTicket = activeCount > 0 ? Math.round(activeMrr / activeCount) : 0;
    const goalPct = Math.min(100, Math.round((activeMrr / GOAL_MRR) * 100));

    return { activeMrr, activeCount, avgTicket, riskMrr, goalPct };
  }

  function cycleContractStatus(contractId) {
    const nextMap = { active: "risk", risk: "trial", trial: "active" };
    // TODO 2: Alterne o status do contrato de forma imutável usando .map()!
    dashboardState.contracts = dashboardState.contracts.map((c) =>
      c.id === contractId ? { ...c, status: nextMap[c.status] || "active" } : c
    );
    renderDashboard();
  }

  function removeContract(contractId) {
    dashboardState.contracts = dashboardState.contracts.filter((c) => c.id !== contractId);
    renderDashboard();
  }

  function renderDashboard() {
    const kpis = deriveExecutiveKpis(dashboardState.contracts);

    document.getElementById("kpi-mrr").textContent = brl.format(kpis.activeMrr);
    document.getElementById("kpi-count").textContent = String(kpis.activeCount);
    document.getElementById("kpi-ticket").textContent = brl.format(kpis.avgTicket);
    document.getElementById("kpi-risk").textContent = brl.format(kpis.riskMrr);
    document.getElementById("goal-pct").textContent = kpis.goalPct + "%";
    document.getElementById("goal-fill").style.width = kpis.goalPct + "%";

    const q = dashboardState.search.trim().toLowerCase();
    const visible = dashboardState.contracts.filter((c) => {
      const matchStatus =
        dashboardState.statusFilter === "all" || c.status === dashboardState.statusFilter;
      const matchQuery =
        q === "" ||
        c.client.toLowerCase().includes(q) ||
        c.owner.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });

    const statusLabels = {
      active: "● Ativo (clique p/ alternar)",
      trial: "◐ Trial (clique p/ alternar)",
      risk: "⚠ Em Risco (clique p/ alternar)",
    };

    const listEl = document.getElementById("contracts-list");
    listEl.replaceChildren(
      ...visible.map((c) => {
        const row = document.createElement("div");
        row.className = "contract-row";

        const main = document.createElement("div");
        main.className = "c-main";
        const strong = document.createElement("strong");
        strong.textContent = c.client.trim();
        const small = document.createElement("small");
        small.textContent = "Executivo responsável: " + c.owner;
        main.append(strong, small);

        const actions = document.createElement("div");
        actions.className = "c-actions";

        const mrrEl = document.createElement("span");
        mrrEl.className = "c-mrr";
        mrrEl.textContent = brl.format(c.mrr) + "/mês";

        const statusBtn = document.createElement("button");
        statusBtn.type = "button";
        statusBtn.className = "status-tag status-" + c.status;
        statusBtn.textContent = statusLabels[c.status];
        statusBtn.addEventListener("click", () => cycleContractStatus(c.id));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-remove";
        delBtn.textContent = "Encerrar";
        delBtn.addEventListener("click", () => removeContract(c.id));

        actions.append(mrrEl, statusBtn, delBtn);
        row.append(main, actions);
        return row;
      })
    );
  }

  document.getElementById("contract-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const clientInput = document.getElementById("new-client");
    const ownerInput = document.getElementById("new-owner");
    const mrrInput = document.getElementById("new-mrr");
    const statusSelect = document.getElementById("new-status");

    const mrrValue = Number(mrrInput.value);
    if (!clientInput.value.trim() || !Number.isFinite(mrrValue) || mrrValue <= 0) return;

    dashboardState.contracts = [
      {
        id: "c-" + Date.now(),
        client: clientInput.value.trim(),
        owner: ownerInput.value.trim() || "Time Comercial",
        mrr: mrrValue,
        status: statusSelect.value,
      },
      ...dashboardState.contracts,
    ];

    clientInput.value = "";
    ownerInput.value = "";
    mrrInput.value = "";
    renderDashboard();
  });

  document.getElementById("search-contracts").addEventListener("input", (e) => {
    dashboardState.search = e.target.value;
    renderDashboard();
  });

  document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      dashboardState.statusFilter = btn.dataset.filter;
      renderDashboard();
    });
  });

  renderDashboard();
})();
