(() => {
  "use strict";

  let providerMounted = true;
  const intermediateShellRenders = 1;

  const contextStore = {
    theme: "midnight",
    role: "admin",
    userName: "Camila Rocha",
  };

  /** @type {Set<() => void>} */
  const subscribers = new Set();

  /**
   * Custom Hook: useWorkspaceContext() com guarda defensiva!
   */
  function useWorkspaceContext() {
    // TODO 1: Se !providerMounted, lance um new Error("useWorkspaceContext deve ser usado dentro de <WorkspaceProvider>!")
    if (!providerMounted) {
      throw new Error("useWorkspaceContext deve ser usado dentro de <WorkspaceProvider>!");
    }
    return contextStore;
  }

  /**
   * Atualiza o valor do Provider e notifica apenas os componentes inscritos no Context.
   * @param {Partial<typeof contextStore>} patch
   */
  function dispatchContextPatch(patch) {
    // TODO 2: Aplique o patch em contextStore e notifique todos os subscribers!
    Object.assign(contextStore, patch);
    subscribers.forEach((notifyLeaf) => notifyLeaf());
  }

  // Folha 1: consome o Context diretamente
  function renderThemeLeaf() {
    const ctx = useWorkspaceContext();
    document.getElementById("theme-surface").dataset.theme = ctx.theme;
    document.getElementById("leaf-theme-label").textContent =
      "Tema ativo via Context: " + ctx.theme.toUpperCase();
  }

  // Folha 2: consome o Context diretamente
  function renderRoleLeaf() {
    const ctx = useWorkspaceContext();
    const isAdmin = ctx.role === "admin";
    document.getElementById("leaf-role-label").textContent =
      ctx.userName + " • Papel atual: " + ctx.role.toUpperCase();

    const deployBtn = /** @type {HTMLButtonElement} */ (document.getElementById("btn-danger-deploy"));
    deployBtn.disabled = !isAdmin;
    deployBtn.textContent = isAdmin
      ? "🚀 Deploy em Produção (Liberado)"
      : "🔒 Deploy Bloqueado (Requer Admin)";
  }

  subscribers.add(renderThemeLeaf);
  subscribers.add(renderRoleLeaf);

  document.querySelectorAll(".btn-theme").forEach((btn) => {
    btn.addEventListener("click", () => {
      dispatchContextPatch({ theme: btn.dataset.themeChoice });
    });
  });

  document.getElementById("btn-toggle-role").addEventListener("click", () => {
    dispatchContextPatch({ role: contextStore.role === "admin" ? "viewer" : "admin" });
  });

  document.getElementById("btn-test-orphan").addEventListener("click", () => {
    const feedback = document.getElementById("orphan-feedback");
    feedback.hidden = false;

    // TODO 3: Simula um componente renderizado fora da árvore do <WorkspaceProvider>
    providerMounted = false;
    try {
      useWorkspaceContext();
      feedback.textContent = "⚠️ Nenhuma exceção lançada! Implemente a guarda no TODO 1.";
    } catch (err) {
      feedback.textContent =
        '✓ Guarda funcionou! Erro capturado: "' +
        (err instanceof Error ? err.message : String(err)) +
        '"';
    } finally {
      providerMounted = true;
    }
    checkStatus();
  });

  function checkStatus() {
    document.getElementById("shell-renders").textContent =
      "Renders intermediários: " + intermediateShellRenders + " (Zero Prop Drilling!)";

    let guardWorks = false;
    providerMounted = false;
    try {
      useWorkspaceContext();
    } catch {
      guardWorks = true;
    } finally {
      providerMounted = true;
    }

    const pill = document.getElementById("ctx-status");
    if (guardWorks) {
      pill.textContent = "✅ Context + Custom Hook Guard Ativos!";
      pill.className = "status-pill ok";
    } else {
      pill.textContent = "⏳ Pendente: adicione a guarda de erro no TODO 1";
      pill.className = "status-pill pending";
    }
  }

  dispatchContextPatch({});
  checkStatus();
})();
