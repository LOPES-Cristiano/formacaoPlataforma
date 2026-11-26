(() => {
  "use strict";

  const ACCOUNTS = [
    { id: "acc-1", company: "Nubla Cloud Brasil", plan: "Enterprise", mrr: 18500, health: 96 },
    { id: "acc-2", company: "AgroPulse Logística", plan: "Pro", mrr: 4900, health: 84 },
    { id: "acc-3", company: "Vértice Educação", plan: "Enterprise", mrr: 24200, health: 98 },
    { id: "acc-4", company: "Faro Finanças", plan: "Starter", mrr: 1400, health: 71 },
    { id: "acc-5", company: "Krona Saúde Digital", plan: "Pro", mrr: 6800, health: 89 },
    { id: "acc-6", company: "Atlas Energia Solar", plan: "Enterprise", mrr: 15900, health: 92 },
    { id: "acc-7", company: "Bússola Varejo", plan: "Starter", mrr: 1900, health: 65 },
    { id: "acc-8", company: "Zênite Pagamentos", plan: "Enterprise", mrr: 31000, health: 99 },
  ];

  const collator = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });
  const brlFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  const tableState = {
    query: "",
    sortKey: "mrr",
    sortType: "number",
    direction: "descending",
    page: 1,
    pageSize: 4,
  };

  function compareAccounts(a, b, key, type, direction) {
    const factor = direction === "ascending" ? 1 : -1;
    // TODO 1: Compare numericamente quando type === "number" e com collator.compare quando texto!
    if (type === "number") {
      return factor * (Number(a[key]) - Number(b[key]));
    }
    return factor * collator.compare(String(a[key]), String(b[key]));
  }

  function syncHeaderAriaSort() {
    const headers = document.querySelectorAll("#accounts-table thead th");
    headers.forEach((th) => {
      // TODO 2: Aplique aria-sort APENAS na coluna correspondente a tableState.sortKey;
      // remova o atributo das demais colunas com removeAttribute("aria-sort")!
      if (th.dataset.key === tableState.sortKey) {
        th.setAttribute("aria-sort", tableState.direction);
      } else {
        th.removeAttribute("aria-sort");
      }
    });
  }

  function handleSortHeader(button) {
    const th = button.closest("th");
    if (!th || !th.dataset.key) return;

    const clickedKey = th.dataset.key;
    if (tableState.sortKey === clickedKey) {
      tableState.direction =
        tableState.direction === "ascending" ? "descending" : "ascending";
    } else {
      tableState.sortKey = clickedKey;
      tableState.sortType = th.dataset.type || "text";
      tableState.direction = "ascending";
    }

    renderTable(true, button.textContent.trim());
  }

  function renderTable(announceSort = false, colLabel = "") {
    syncHeaderAriaSort();

    const q = tableState.query.trim().toLowerCase();
    const filtered = ACCOUNTS.filter(
      (acc) =>
        acc.company.toLowerCase().includes(q) || acc.plan.toLowerCase().includes(q)
    );

    const sorted = filtered.toSorted((a, b) =>
      compareAccounts(a, b, tableState.sortKey, tableState.sortType, tableState.direction)
    );

    const totalPages = Math.max(1, Math.ceil(sorted.length / tableState.pageSize));
    const safePage = Math.min(tableState.page, totalPages);
    const start = (safePage - 1) * tableState.pageSize;
    const pageRows = sorted.slice(start, start + tableState.pageSize);

    const tbody = document.getElementById("table-body");
    tbody.replaceChildren(
      ...pageRows.map((acc) => {
        const tr = document.createElement("tr");

        const tdCompany = document.createElement("td");
        tdCompany.textContent = acc.company;

        const tdPlan = document.createElement("td");
        const pill = document.createElement("span");
        pill.className = "plan-pill";
        pill.textContent = acc.plan;
        tdPlan.append(pill);

        const tdMrr = document.createElement("td");
        tdMrr.dataset.value = String(acc.mrr);
        tdMrr.textContent = brlFormatter.format(acc.mrr);

        const tdHealth = document.createElement("td");
        tdHealth.className = acc.health >= 85 ? "health-good" : "health-warn";
        tdHealth.textContent = acc.health + "%";

        tr.append(tdCompany, tdPlan, tdMrr, tdHealth);
        return tr;
      })
    );

    document.getElementById("rows-summary").textContent =
      sorted.length + " conta(s) encontrada(s)";
    document.getElementById("page-indicator").textContent =
      "Página " + safePage + " de " + totalPages;
    document.getElementById("btn-prev-page").disabled = safePage <= 1;
    document.getElementById("btn-next-page").disabled = safePage >= totalPages;

    if (announceSort) {
      const dirPt = tableState.direction === "ascending" ? "crescente" : "decrescente";
      document.getElementById("sort-announcer").textContent =
        "Ordenado por " + colLabel + ", ordem " + dirPt + ", " + sorted.length + " linhas.";
    }
  }

  const table = document.getElementById("accounts-table");
  table.addEventListener("command", (event) => {
    if (event.command === "--sort") handleSortHeader(event.source);
  });

  // Fallback seguro caso o navegador ainda não suporte Invoker Commands
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    for (const button of table.tHead.querySelectorAll('button[command="--sort"]')) {
      button.addEventListener("click", () => handleSortHeader(button));
    }
  }

  document.getElementById("table-search").addEventListener("input", (e) => {
    tableState.query = e.target.value;
    // TODO 3: Sempre resete a página para 1 ao alterar o filtro de busca!
    tableState.page = 1;
    renderTable();
  });

  document.getElementById("btn-prev-page").addEventListener("click", () => {
    tableState.page = Math.max(1, tableState.page - 1);
    renderTable();
  });

  document.getElementById("btn-next-page").addEventListener("click", () => {
    tableState.page += 1;
    renderTable();
  });

  renderTable();
})();
