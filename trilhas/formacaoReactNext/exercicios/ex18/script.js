(() => {
  "use strict";

  // Dados exclusivos do Servidor (Banco de Dados + Variáveis de Ambiente Privadas)
  const SERVER_ENV = {
    STRIPE_SECRET_KEY: "sk_live_99481aBcDeFgHiJkLmNoPqRs",
    DATABASE_URL: "postgres://admin:S3nhaSuperSecreta@db.internal:5432/prod",
  };

  const DB_INVOICE_ROW = {
    id: "INV-2026-089",
    customerName: "TechNova Ltda",
    amountFormatted: "R$ 2.490,00",
    status: "pending",
    passwordHash: "$2b$12$K8p9mQvZx1290SecretBcryptHash",
    internalCreditRiskNotes: "Score interno confidencial: 812",
  };

  // =========================================================================
  // CAÇA-BUG: Corrija a diretiva da Page e filtre o DTO enviado ao Client!
  // =========================================================================
  const architectureConfig = {
    // TODO 2: A Page raiz não precisa de "use client"! Troque para "server-default"
    // mantendo "use client" apenas na ilha PayNowClientIsland.
    pageDirective: "use client",
    islandDirective: "use client",
  };

  /**
   * Serializa dados do Server Component para as props da ilha Client Component.
   * @param {typeof DB_INVOICE_ROW} serverRow
   * @param {typeof SERVER_ENV} serverEnv
   */
  function buildClientPropsFromServer(serverRow, serverEnv) {
    // TODO 1: VAZAMENTO CRÍTICO! Nunca espalhe (...serverRow) nem inclua serverEnv!
    // Retorne APENAS o DTO público mínimo:
    // { id: serverRow.id, customerName: serverRow.customerName, amountFormatted: serverRow.amountFormatted, status: serverRow.status }
    return {
      ...serverRow,
      stripeSecretKey: serverEnv.STRIPE_SECRET_KEY,
    };
  }

  let isPaidClientState = false;

  function renderPayNowClientIsland(clientProps) {
    const box = document.createElement("div");
    box.className = "island-box";

    const info = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = clientProps.customerName + " • " + clientProps.id;
    const sub = document.createElement("div");
    sub.style.fontSize = "0.85rem";
    sub.style.color = "#94a3b8";
    sub.textContent = "Valor: " + clientProps.amountFormatted;
    info.append(strong, sub);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-pay" + (isPaidClientState ? " paid" : "");
    btn.textContent = isPaidClientState ? "✓ Fatura Paga" : "Pagar com 1 Clique";
    btn.addEventListener("click", () => {
      isPaidClientState = !isPaidClientState;
      renderSimulation();
    });

    box.append(info, btn);
    return box;
  }

  function auditBoundary(serializedProps) {
    const issues = [];
    const forbiddenKeys = [
      "stripeSecretKey",
      "STRIPE_SECRET_KEY",
      "DATABASE_URL",
      "passwordHash",
      "internalCreditRiskNotes",
    ];

    forbiddenKeys.forEach((key) => {
      if (key in serializedProps) {
        issues.push("🚨 Campo sensível vazado no payload do navegador: '" + key + "'");
      }
    });

    if (architectureConfig.pageDirective === "use client") {
      issues.push(
        "⚠️ Page inteira marcada com 'use client' (deveria ser 'server-default' com ilha isolada)."
      );
    }

    return issues;
  }

  function renderSimulation() {
    document.getElementById("server-raw-view").textContent = JSON.stringify(
      { env: SERVER_ENV, dbRow: DB_INVOICE_ROW },
      null,
      2
    );

    const serializedProps = buildClientPropsFromServer(DB_INVOICE_ROW, SERVER_ENV);
    document.getElementById("client-props-view").textContent = JSON.stringify(
      serializedProps,
      null,
      2
    );

    document.getElementById("directive-pill").textContent =
      "Page: " + architectureConfig.pageDirective;

    document.getElementById("island-mount").replaceChildren(
      renderPayNowClientIsland(serializedProps)
    );

    const issues = auditBoundary(serializedProps);
    const auditList = document.getElementById("audit-list");
    const badge = document.getElementById("security-badge");

    if (issues.length === 0) {
      badge.textContent = "✅ Fronteira RSC Blindada (0 Secrets no Client)";
      badge.className = "sec-badge safe";
      const okItem = document.createElement("li");
      okItem.className = "audit-item good";
      okItem.textContent =
        "✓ DTO limpo serializado e Page mantida como Server Component!";
      auditList.replaceChildren(okItem);
    } else {
      badge.textContent = "🐛 " + issues.length + " Falha(s) na Fronteira RSC!";
      badge.className = "sec-badge leak";
      auditList.replaceChildren(
        ...issues.map((msg) => {
          const li = document.createElement("li");
          li.className = "audit-item bad";
          li.textContent = msg;
          return li;
        })
      );
    }
  }

  renderSimulation();
})();
