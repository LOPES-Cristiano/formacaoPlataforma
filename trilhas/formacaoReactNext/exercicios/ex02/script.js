(() => {
  "use strict";

  /**
   * @typedef {"ready" | "building" | "error"} DeployStatus
   * @typedef {"production" | "preview"} DeployEnvironment
   *
   * @typedef {Object} DeployCardProps
   * @property {string} id
   * @property {string} commitMessage
   * @property {string} branch
   * @property {DeployStatus} status
   * @property {number} durationMs
   * @property {DeployEnvironment} [environment]
   * @property {string} [previewUrl]
   */

  const PRESET_PAYLOADS = {
    prodComplete: {
      id: "dpl_9f82a1",
      commitMessage: "feat(checkout): adiciona Pix com QR Code dinâmico",
      branch: "main",
      status: "ready",
      durationMs: 34200,
      environment: "production",
      previewUrl: "https://loja.exemplo.com.br",
    },
    previewMinimal: {
      id: "dpl_4b19c0",
      commitMessage: "fix(header): corrige contraste do menu mobile",
      branch: "fix/mobile-contrast",
      status: "building",
      durationMs: 12800,
      // environment e previewUrl omitidos propositalmente (props opcionais!)
    },
    invalidUnion: {
      id: "dpl_bad77",
      commitMessage: "chore: atualiza dependências",
      branch: "chore/deps",
      status: "crashed_unknown", // Fora da união "ready" | "building" | "error"
      durationMs: 8100,
    },
    corruptedMetrics: {
      id: "",
      commitMessage: "   ",
      branch: "hotfix/null-timer",
      status: "error",
      durationMs: -4200, // Duração negativa inválida!
    },
  };

  const ALLOWED_STATUSES = new Set(["ready", "building", "error"]);
  const ALLOWED_ENVS = new Set(["production", "preview"]);

  /**
   * Valida um payload desconhecido (unknown) e retorna Props tipadas e seguras.
   * @param {Record<string, unknown>} raw
   * @returns {{ ok: true, props: Required<Omit<DeployCardProps, "previewUrl">> & { previewUrl: string | null } } | { ok: false, errors: string[] }}
   */
  function validateAndNormalizeDeployProps(raw) {
    /** @type {string[]} */
    const errors = [];

    if (!raw || typeof raw !== "object") {
      return { ok: false, errors: ["Payload não é um objeto válido."] };
    }

    // TODO 1: Valide se raw.id e raw.commitMessage são strings não-vazias (usando .trim()).
    // Se inválidos, adicione mensagens descritivas em errors.
    if (typeof raw.id !== "string" || raw.id.trim().length === 0) {
      errors.push("Prop obrigatória 'id' deve ser uma string não-vazia.");
    }
    if (typeof raw.commitMessage !== "string" || raw.commitMessage.trim().length === 0) {
      errors.push("Prop obrigatória 'commitMessage' não pode estar vazia.");
    }

    const branch = typeof raw.branch === "string" && raw.branch.trim() ? raw.branch.trim() : "HEAD";

    // TODO 2: Faça o narrowing de raw.status para aceitar APENAS "ready" | "building" | "error".
    // Hoje está deixando qualquer string passar! Use ALLOWED_STATUSES.has(...) e empurre erro se inválido.
    const isStatusValid = typeof raw.status === "string" && raw.status.length > 0; // <-- TODO: troque por ALLOWED_STATUSES.has(raw.status)
    if (!isStatusValid) {
      errors.push("Prop 'status' inválida: esperado 'ready' | 'building' | 'error'.");
    }

    // TODO 3: Defina o fallback "preview" quando raw.environment for undefined,
    // e valide que raw.durationMs seja um número finito >= 0 (rejeite negativos em errors!).
    const environment =
      raw.environment === undefined
        ? "preview"
        : ALLOWED_ENVS.has(String(raw.environment))
          ? /** @type {DeployEnvironment} */ (raw.environment)
          : "preview";

    const isDurationValid = typeof raw.durationMs === "number" && Number.isFinite(raw.durationMs); // <-- TODO: exija também raw.durationMs >= 0
    if (!isDurationValid) {
      errors.push("Prop 'durationMs' deve ser um number finito maior ou igual a 0.");
    }

    if (errors.length > 0) {
      return { ok: false, errors };
    }

    return {
      ok: true,
      props: {
        id: String(raw.id).trim(),
        commitMessage: String(raw.commitMessage).trim(),
        branch,
        status: /** @type {DeployStatus} */ (raw.status),
        durationMs: Number(raw.durationMs),
        environment,
        previewUrl: typeof raw.previewUrl === "string" ? raw.previewUrl : null,
      },
    };
  }

  /**
   * Componente puro <DeployCard /> que confia nas props já normalizadas.
   * @param {Required<Omit<DeployCardProps, "previewUrl">> & { previewUrl: string | null }} props
   */
  function createDeployCardNode(props) {
    const article = document.createElement("article");
    article.className = "deploy-box";

    const top = document.createElement("div");
    top.className = "deploy-top";

    const envChip = document.createElement("span");
    envChip.className = "env-chip";
    envChip.textContent = props.environment.toUpperCase() + " • " + props.id;

    const statusBadge = document.createElement("span");
    statusBadge.className = "status-dot";
    statusBadge.dataset.status = props.status;
    const statusLabels = { ready: "● Ready", building: "◐ Building", error: "✕ Error" };
    statusBadge.textContent = statusLabels[props.status] || ("⚠️ Status desconhecido: " + props.status);

    top.append(envChip, statusBadge);

    const title = document.createElement("h3");
    title.className = "deploy-commit";
    title.textContent = props.commitMessage;

    const meta = document.createElement("div");
    meta.className = "deploy-meta";
    const branchSpan = document.createElement("span");
    branchSpan.textContent = "⎇ " + props.branch;
    const durationSpan = document.createElement("span");
    durationSpan.textContent = "⏱ " + (props.durationMs / 1000).toFixed(1) + "s";
    meta.append(branchSpan, durationSpan);

    article.append(top, title, meta);

    if (props.previewUrl) {
      const link = document.createElement("a");
      link.className = "preview-link";
      link.href = props.previewUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Abrir URL de Deploy ↗";
      article.append(link);
    }

    return article;
  }

  let activePreset = "prodComplete";

  function render() {
    const raw = PRESET_PAYLOADS[activePreset];
    document.getElementById("raw-json").textContent = JSON.stringify(raw, null, 2);

    const result = validateAndNormalizeDeployProps(raw);
    const errorList = document.getElementById("contract-errors");
    const pill = document.getElementById("validation-pill");
    const mount = document.getElementById("deploy-mount");

    if (result.ok) {
      pill.textContent = "Contrato Válido";
      const li = document.createElement("li");
      li.className = "valid-item";
      li.textContent =
        "✓ Props validadas! environment='" +
        result.props.environment +
        "', status='" +
        result.props.status +
        "'.";
      errorList.replaceChildren(li);
      mount.replaceChildren(createDeployCardNode(result.props));
    } else {
      pill.textContent = result.errors.length + " violação(ões)";
      const items = result.errors.map((msg) => {
        const li = document.createElement("li");
        li.className = "error-item";
        li.textContent = "✕ " + msg;
        return li;
      });
      errorList.replaceChildren(...items);

      const blocked = document.createElement("div");
      blocked.className = "blocked-fallback";
      blocked.textContent =
        "Renderização bloqueada pelo Type Guard: corrija o payload antes de montar <DeployCard />.";
      mount.replaceChildren(blocked);
    }

    checkOverallLabCompletion();
  }

  function checkOverallLabCompletion() {
    const badge = document.getElementById("guard-badge");
    const r1 = validateAndNormalizeDeployProps(PRESET_PAYLOADS.prodComplete);
    const r2 = validateAndNormalizeDeployProps(PRESET_PAYLOADS.previewMinimal);
    const r3 = validateAndNormalizeDeployProps(PRESET_PAYLOADS.invalidUnion);
    const r4 = validateAndNormalizeDeployProps(PRESET_PAYLOADS.corruptedMetrics);

    const allPassing =
      r1.ok &&
      r2.ok &&
      r2.props.environment === "preview" &&
      !r3.ok &&
      !r4.ok &&
      r4.errors.length >= 3;

    if (allPassing) {
      badge.textContent = "✅ Type Guard Completo (4/4 cenários)";
      badge.className = "guard-badge ok";
    } else {
      badge.textContent = "⏳ Pendente: barre status inválido (#3) e duração negativa (#4)";
      badge.className = "guard-badge pending";
    }
  }

  document.querySelectorAll(".payload-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".payload-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePreset = btn.dataset.preset;
      render();
    });
  });

  render();
})();
