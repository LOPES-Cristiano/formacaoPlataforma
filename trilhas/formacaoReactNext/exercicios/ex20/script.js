(() => {
  "use strict";

  let ideas = [
    {
      id: "idea-1",
      title: "Modo Offline no Playground Interativo",
      desc: "Permitir salvar progresso dos laboratórios no IndexedDB local.",
      votes: 41,
      upvoted: false,
      pending: false,
    },
    {
      id: "idea-2",
      title: "Exportação de Certificados em PDF Assinado",
      desc: "Gerar QR Code de verificação automática ao concluir as 24 etapas.",
      votes: 88,
      upvoted: true,
      pending: false,
    },
    {
      id: "idea-3",
      title: "Code Review Assistido por IA com Diff Visual",
      desc: "Comparar o código do aluno com a solução idiomática em TypeScript.",
      votes: 63,
      upvoted: false,
      pending: false,
    },
  ];

  function persistVoteOnServer(ideaId, shouldFail) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          reject(new Error("HTTP 500: Falha temporária ao gravar voto de " + ideaId + " no banco."));
        } else {
          resolve({ ok: true });
        }
      }, 650);
    });
  }

  async function handleOptimisticVote(ideaId) {
    const toast = document.getElementById("rollback-toast");
    const syncEl = document.getElementById("sync-indicator");
    const shouldFail = document.getElementById("force-server-error").checked;
    toast.hidden = true;

    // TODO 1: Capture um snapshot profundo ANTES da mutação otimista usando structuredClone(ideas)
    const previousSnapshot = structuredClone(ideas);

    // TODO 2: Atualize ideas imediatamente em 0ms (alternando upvoted, ajustando votes +1/-1 e marcando pending: true)
    ideas = ideas.map((item) => {
      if (item.id !== ideaId) return item;
      const nextUpvoted = !item.upvoted;
      return {
        ...item,
        upvoted: nextUpvoted,
        votes: item.votes + (nextUpvoted ? 1 : -1),
        pending: true,
      };
    });
    syncEl.textContent = "⏳ Sincronizando Server Action (650ms)...";
    renderBoard();

    try {
      await persistVoteOnServer(ideaId, shouldFail);
      ideas = ideas.map((item) => (item.id === ideaId ? { ...item, pending: false } : item));
      syncEl.textContent = "✓ Confirmado pelo servidor!";
      renderBoard();
    } catch (err) {
      // TODO 3: Em caso de erro, faça o Rollback restaurando ideas = previousSnapshot e mostre o toast!
      ideas = previousSnapshot;
      syncEl.textContent = "↩ Rollback executado após falha!";
      toast.hidden = false;
      toast.textContent =
        "↩ Rollback Automático: " +
        (err instanceof Error ? err.message : "Erro na mutação") +
        " O contador voltou ao valor real!";
      renderBoard();
    }
  }

  function renderBoard() {
    const listEl = document.getElementById("ideas-list");
    const nodes = ideas.map((item) => {
      const li = document.createElement("li");
      li.className = "idea-card";

      const info = document.createElement("div");
      info.className = "idea-info";
      const h2 = document.createElement("h2");
      h2.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.desc;
      info.append(h2, p);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "vote-btn" + (item.upvoted ? " active" : "") + (item.pending ? " pending" : "");
      btn.disabled = item.pending;
      btn.textContent = (item.upvoted ? "▲ " : "△ ") + item.votes + (item.pending ? " …" : "");
      btn.addEventListener("click", () => handleOptimisticVote(item.id));

      li.append(info, btn);
      return li;
    });

    listEl.replaceChildren(...nodes);
  }

  renderBoard();
})();
