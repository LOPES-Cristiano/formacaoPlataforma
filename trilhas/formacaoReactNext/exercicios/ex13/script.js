(() => {
  "use strict";

  const CATALOG = [
    { name: "react", desc: "Biblioteca para interfaces declarativas orientadas a componentes.", downloads: "28.4M/sem" },
    { name: "react-dom", desc: "Renderizador oficial do React para navegadores e SSR.", downloads: "27.9M/sem" },
    { name: "next", desc: "Framework Full-Stack React com App Router, RSC e Streaming.", downloads: "9.2M/sem" },
    { name: "zod", desc: "Validação de esquemas com inferência estática TypeScript-first.", downloads: "14.1M/sem" },
    { name: "swr", desc: "Hooks React para data fetching com cache stale-while-revalidate.", downloads: "4.6M/sem" },
  ];

  /**
   * @typedef {{ status: "idle" }
   *   | { status: "loading" }
   *   | { status: "error", message: string }
   *   | { status: "success", items: typeof CATALOG }} AsyncPkgState
   */

  /** @type {AsyncPkgState} */
  let asyncState = { status: "idle" };
  let lastQuery = "react";

  function setAsyncState(next) {
    asyncState = next;
    renderStateView();
  }

  function simulatedFetchApi(query, mode) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mode === "error") {
          reject(new Error("Serviço de registro NPM indisponível (HTTP 503)."));
          return;
        }
        if (mode === "empty") {
          resolve([]);
          return;
        }
        const term = query.trim().toLowerCase();
        const filtered = CATALOG.filter(
          (pkg) => pkg.name.includes(term) || pkg.desc.toLowerCase().includes(term)
        );
        resolve(filtered);
      }, 450);
    });
  }

  async function executeSearch(query) {
    lastQuery = query;
    const mode = document.getElementById("network-mode").value;

    // TODO 1: Transicione imediatamente para { status: "loading" } antes do await!
    setAsyncState({ status: "loading" });

    try {
      const items = await simulatedFetchApi(query, mode);
      // TODO 2: Transicione para { status: "success", items }
      setAsyncState({ status: "success", items });
    } catch (err) {
      setAsyncState({
        status: "error",
        message: err instanceof Error ? err.message : "Erro desconhecido de rede.",
      });
    }
  }

  function renderStateView() {
    const viewport = document.getElementById("results-viewport");
    document.getElementById("fsm-badge").textContent = 'status: "' + asyncState.status + '"';

    if (asyncState.status === "idle") {
      const box = createStateBox(
        "🔎 Pronto para Pesquisar",
        "Digite um termo acima e clique em Buscar Pacotes para acionar a máquina de estados."
      );
      viewport.replaceChildren(box);
      return;
    }

    if (asyncState.status === "loading") {
      const s1 = document.createElement("div");
      const s2 = document.createElement("div");
      const s3 = document.createElement("div");
      s1.className = s2.className = s3.className = "skeleton-card";
      viewport.replaceChildren(s1, s2, s3);
      return;
    }

    if (asyncState.status === "error") {
      const box = createStateBox("⚠️ Falha ao Carregar Pacotes", asyncState.message);
      box.classList.add("error-box");

      const retryBtn = document.createElement("button");
      retryBtn.type = "button";
      retryBtn.className = "btn-retry";
      retryBtn.textContent = "↻ Tentar Novamente";
      // TODO 3: Ao clicar em Tentar Novamente, mude o seletor de rede para "ok" se quiser testar recuperação
      // ou rechame executeSearch(lastQuery) diretamente!
      retryBtn.addEventListener("click", () => {
        document.getElementById("network-mode").value = "ok";
        executeSearch(lastQuery);
      });

      box.append(retryBtn);
      viewport.replaceChildren(box);
      return;
    }

    // status === "success"
    if (asyncState.items.length === 0) {
      const emptyBox = createStateBox(
        "📭 Nenhum Pacote Encontrado",
        'Não encontramos resultados para "' + lastQuery + '". Tente buscar por react, next ou zod.'
      );
      viewport.replaceChildren(emptyBox);
      return;
    }

    const ul = document.createElement("ul");
    ul.className = "pkg-list";
    asyncState.items.forEach((pkg) => {
      const li = document.createElement("li");
      li.className = "pkg-item";

      const left = document.createElement("div");
      const name = document.createElement("div");
      name.className = "pkg-name";
      name.textContent = pkg.name;
      const desc = document.createElement("div");
      desc.className = "pkg-desc";
      desc.textContent = pkg.desc;
      left.append(name, desc);

      const dl = document.createElement("span");
      dl.className = "pkg-dl";
      dl.textContent = "⬇ " + pkg.downloads;

      li.append(left, dl);
      ul.append(li);
    });

    viewport.replaceChildren(ul);
  }

  function createStateBox(title, description) {
    const div = document.createElement("div");
    div.className = "state-box";
    const h2 = document.createElement("h2");
    h2.textContent = title;
    const p = document.createElement("p");
    p.textContent = description;
    div.append(h2, p);
    return div;
  }

  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const query = document.getElementById("query-input").value;
    executeSearch(query);
  });

  renderStateView();
})();
