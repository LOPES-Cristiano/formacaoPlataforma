(() => {
  "use strict";

  /**
   * @typedef {Object} PullRequestItem
   * @property {string} id
   * @property {string} title
   * @property {string} author
   * @property {number} priority
   */

  const INITIAL_PRS = [
    { id: "pr-101", title: "PR #101 • Refatora autenticação JWT", author: "@ana", priority: 2 },
    { id: "pr-102", title: "PR #102 • Otimiza query de relatórios", author: "@carlos", priority: 3 },
    { id: "pr-103", title: "PR #103 • Ajusta espaçamento da tabela", author: "@bia", priority: 1 },
  ];

  /** @type {PullRequestItem[]} */
  let pullRequests = structuredClone(INITIAL_PRS);
  let urgentCounter = 900;

  // Mapa interno do Reconciliador: guarda a instância DOM (e seu estado local de input/aprovação) associada a cada key!
  /** @type {Map<string, HTMLLIElement>} */
  const mountedNodesByKey = new Map();

  /**
   * Define a prop `key` usada pelo reconciliador para identificar cada item.
   * @param {PullRequestItem} pr
   * @param {number} index
   * @returns {string}
   */
  function getItemKey(pr, index) {
    // TODO 1: BUG! Usar String(index) amarra o <input> à posição 0, 1, 2 da fila!
    // Retorne pr.id para que a instância acompanhe o Pull Request em qualquer reordenação.
    return String(index);
  }

  /**
   * Cria ou atualiza a linha associada à `key` (exatamente como o React reutiliza a Fiber de mesma key).
   * @param {PullRequestItem} pr
   * @param {string} key
   */
  function reconcileRow(pr, key) {
    let li = mountedNodesByKey.get(key);

    if (!li) {
      li = document.createElement("li");
      li.className = "pr-row";

      const info = document.createElement("div");
      info.className = "pr-info";
      const titleLine = document.createElement("div");
      titleLine.className = "pr-title-line";
      const keyBadge = document.createElement("span");
      keyBadge.className = "key-chip";
      const titleText = document.createElement("span");
      titleText.className = "pr-title-text";
      titleLine.append(keyBadge, titleText);

      const sub = document.createElement("span");
      sub.className = "pr-sub";
      info.append(titleLine, sub);

      // Estado local não-controlado / interno do componente filho (como useState interno ou <input />)
      const input = document.createElement("input");
      input.type = "text";
      input.className = "draft-input";
      input.placeholder = "Digite nota de review para este PR...";
      input.setAttribute("aria-label", "Nota de revisão");

      const approveBtn = document.createElement("button");
      approveBtn.type = "button";
      approveBtn.className = "approve-toggle";
      approveBtn.setAttribute("aria-pressed", "false");
      approveBtn.textContent = "Aprovar";
      approveBtn.addEventListener("click", () => {
        const next = approveBtn.getAttribute("aria-pressed") !== "true";
        approveBtn.setAttribute("aria-pressed", String(next));
        approveBtn.textContent = next ? "✓ Aprovado" : "Aprovar";
      });

      li.append(info, input, approveBtn);
      mountedNodesByKey.set(key, li);
    }

    // Atualiza as props recebidas pelo componente naquela key, preservando o estado local!
    li.querySelector(".key-chip").textContent = 'key="' + key + '"';
    li.querySelector(".pr-title-text").textContent = pr.title;
    li.querySelector(".pr-sub").textContent =
      "Autor: " + pr.author + " • Prioridade P" + pr.priority;

    return li;
  }

  function reorderExistingNodes(container, orderedNodes) {
    const move = Object.hasOwn(Element.prototype, "moveBefore")
      ? (node) => container.moveBefore(node, null)
      : (node) => container.append(node);

    const activeSet = new Set(orderedNodes);
    Array.from(container.children).forEach((child) => {
      if (!activeSet.has(child)) child.remove();
    });

    for (const node of orderedNodes) {
      if (node.parentNode === container) {
        move(node);
      } else {
        container.append(node);
      }
    }
  }

  function render(announcementText = "") {
    const listEl = document.getElementById("pr-list");
    const orderedNodes = pullRequests.map((pr, index) => {
      const key = getItemKey(pr, index);
      return reconcileRow(pr, key);
    });

    reorderExistingNodes(listEl, orderedNodes);

    if (announcementText) {
      document.getElementById("reorder-status").textContent = announcementText;
    }

    // Diagnóstico automático da key
    const diagEl = document.getElementById("key-diagnostic");
    const sampleKey0 = getItemKey({ id: "pr-test", title: "", author: "", priority: 1 }, 0);
    const sampleKey5 = getItemKey({ id: "pr-test", title: "", author: "", priority: 1 }, 5);
    const usesStableId = sampleKey0 === "pr-test" && sampleKey5 === "pr-test";

    if (usesStableId) {
      diagEl.textContent = "✅ key={pr.id} Estável Ativa!";
      diagEl.className = "diag-pill ok";
    } else {
      diagEl.textContent = "🐛 Bug Ativo: key={index} perde estado ao mover!";
      diagEl.className = "diag-pill bug";
    }
  }

  document.getElementById("btn-prepend").addEventListener("click", () => {
    urgentCounter += 1;
    const urgentPr = {
      id: "pr-" + urgentCounter,
      title: "🔥 PR #" + urgentCounter + " • Hotfix Crítico em Produção",
      author: "@sre",
      priority: 5,
    };
    pullRequests = [urgentPr, ...pullRequests];
    render("PR urgente inserido no topo, " + pullRequests.length + " itens na fila.");
  });

  document.getElementById("btn-sort-priority").addEventListener("click", () => {
    // TODO 2: Ordene de forma imutável da maior para a menor prioridade usando .toSorted()
    pullRequests = pullRequests.toSorted((a, b) => b.priority - a.priority);
    render("Fila ordenada por prioridade decrescente.");
  });

  document.getElementById("btn-reverse").addEventListener("click", () => {
    pullRequests = pullRequests.toReversed();
    render("Ordem da fila invertida.");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    mountedNodesByKey.clear();
    document.getElementById("pr-list").replaceChildren();
    pullRequests = structuredClone(INITIAL_PRS);
    // Pré-preenche uma nota na primeira linha para facilitar o teste imediato do bug!
    render("Fila restaurada.");
    const firstInput = document.querySelector(".draft-input");
    if (firstInput) firstInput.value = "Revisar validação do token JWT (nota do PR #101)";
  });

  render();
  const firstInput = document.querySelector(".draft-input");
  if (firstInput) firstInput.value = "Revisar validação do token JWT (nota do PR #101)";
})();
