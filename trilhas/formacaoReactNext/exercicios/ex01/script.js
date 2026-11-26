(() => {
  "use strict";

  /**
   * @typedef {"starter" | "pro"} PlanTier
   * @typedef {Object} PlanState
   * @property {number} seats
   * @property {PlanTier} plan
   * @property {boolean} annualBilling
   */

  // =========================================================================
  // 1. LADO IMPERATIVO (Demonstração do problema real sem React)
  // =========================================================================
  let impSeats = 3;
  let impPlan = "pro";
  let impAnnual = true;

  const impHeaderSeats = document.getElementById("imp-header-seats");
  const impPlanName = document.getElementById("imp-plan-name");
  const impDiscountBadge = document.getElementById("imp-discount-badge");
  const impTotal = document.getElementById("imp-total");
  const impBreakdown = document.getElementById("imp-breakdown");
  const impDriftWarning = document.getElementById("imp-drift-warning");

  function imperativeAddSeat() {
    impSeats += 1;
    const price = impPlan === "pro" ? 49 : 19;
    impHeaderSeats.textContent = impSeats + " licenças";
    impTotal.textContent = "R$ " + Math.round(impSeats * price * (impAnnual ? 0.8 : 1)) + "/mês";
    impBreakdown.textContent = impSeats + " × R$ " + price;
  }

  function imperativeRemoveSeat() {
    impSeats = Math.max(0, impSeats - 1);
    const price = impPlan === "pro" ? 49 : 19;
    // BUG IMPERATIVO CLÁSSICO: atualizou o preço mas esqueceu impHeaderSeats e disabled do botão!
    impTotal.textContent = "R$ " + Math.round(impSeats * price * (impAnnual ? 0.8 : 1)) + "/mês";
  }

  function imperativeZeroSeats() {
    impSeats = 0;
    // BUG IMPERATIVO: zerou o total, mas esqueceu de desabilitar o botão de checkout e de atualizar o topo!
    impTotal.textContent = "R$ 0/mês";
    impDriftWarning.textContent =
      "💥 UI DRIFT DETECTADO: o preço foi a R$ 0, mas o topo ainda diz '" +
      impHeaderSeats.textContent +
      "' e o botão de compra continua habilitado!";
  }

  function imperativeTogglePlan() {
    impPlan = impPlan === "pro" ? "starter" : "pro";
    // BUG IMPERATIVO: trocou o nome do plano, mas esqueceu de recalcular o valor mensal!
    impPlanName.textContent = impPlan.toUpperCase();
  }

  function imperativeToggleAnnual() {
    impAnnual = !impAnnual;
    impDiscountBadge.hidden = !impAnnual;
    // Esqueceu novamente de recalcular impTotal!
  }

  // =========================================================================
  // 2. LADO DECLARATIVO (Mentalidade React: UI = f(state))
  // =========================================================================
  /** @type {PlanState} */
  let declarativeState = {
    seats: 3,
    plan: "pro",
    annualBilling: true,
  };

  let renderCount = 0;

  /**
   * Calcula todos os dados derivados da interface puramente a partir de currentState.
   * Nunca lê nem altera o DOM aqui dentro!
   * @param {PlanState} currentState
   */
  function computePlanView(currentState) {
    // TODO 1: Calcule unitPrice (49 para "pro", 19 para "starter"),
    // subtotal (seats * unitPrice), discount (20% arredondado se annualBilling for true, senão 0)
    // e finalTotal (subtotal - discount).
    const unitPrice = currentState.plan === "pro" ? 49 : 19;
    const subtotal = currentState.seats * unitPrice;
    const discount = currentState.annualBilling ? Math.round(subtotal * 0.2) : 0;
    const finalTotal = subtotal - discount;

    // TODO 2: Permita checkout (canCheckout = true) SOMENTE quando seats >= 1 e seats <= 50.
    // Substitua o valor fixo abaixo pela expressão booleana derivada de currentState.seats:
    const canCheckout = true; // <-- TODO: troque por currentState.seats >= 1 && currentState.seats <= 50

    return {
      seatsLabel: currentState.seats === 1 ? "1 licença" : currentState.seats + " licenças",
      planLabel: currentState.plan.toUpperCase(),
      showAnnualBadge: currentState.annualBilling,
      unitPrice,
      subtotal,
      discount,
      finalTotal,
      canCheckout,
    };
  }

  /**
   * Atualiza o estado de forma imutável e agenda a re-renderização declarativa.
   * @param {(prev: PlanState) => PlanState} updater
   */
  function setState(updater) {
    declarativeState = updater(declarativeState);
    // TODO 3: Chame renderDeclarativePanel() aqui para sincronizar toda a UI após mudar o estado!
    renderDeclarativePanel();
  }

  function renderDeclarativePanel() {
    renderCount += 1;
    const view = computePlanView(declarativeState);

    document.getElementById("dec-header-seats").textContent = view.seatsLabel;
    document.getElementById("dec-plan-name").textContent = view.planLabel;
    document.getElementById("dec-discount-badge").hidden = !view.showAnnualBadge;
    document.getElementById("dec-total").textContent = "R$ " + view.finalTotal + "/mês";
    document.getElementById("dec-breakdown").textContent =
      declarativeState.seats +
      " × R$ " +
      view.unitPrice +
      (view.discount > 0 ? " (-R$ " + view.discount + " anual)" : " (cobrança mensal)");

    const checkoutBtn = document.getElementById("dec-checkout");
    checkoutBtn.disabled = !view.canCheckout;
    checkoutBtn.textContent = view.canCheckout
      ? "Confirmar Assinatura Declarativa"
      : "Selecione ao menos 1 assento";

    document.getElementById("dec-render-count").textContent = "Renders: " + renderCount;
    document.getElementById("dec-state-json").textContent = JSON.stringify(
      { state: declarativeState, derived: { finalTotal: view.finalTotal, canCheckout: view.canCheckout } },
      null,
      2
    );

    validateLabStatus();
  }

  function validateLabStatus() {
    const statusEl = document.getElementById("todo-status");
    const zeroCheck = computePlanView({ seats: 0, plan: "pro", annualBilling: true });
    const proCheck = computePlanView({ seats: 2, plan: "pro", annualBilling: true });
    const starterCheck = computePlanView({ seats: 2, plan: "starter", annualBilling: false });

    const isComplete =
      zeroCheck.canCheckout === false &&
      proCheck.finalTotal === 78 &&
      starterCheck.finalTotal === 38;

    if (isComplete) {
      statusEl.textContent = "✅ Motor Declarativo 100% Sincronizado";
      statusEl.className = "status-chip ok";
    } else {
      statusEl.textContent = "⏳ Pendente: ajuste canCheckout para bloquear 0 assentos";
      statusEl.className = "status-chip pending";
    }
  }

  // Eventos acionam AMBOS os motores para comparar o comportamento lado a lado
  document.getElementById("btn-add-seat").addEventListener("click", () => {
    imperativeAddSeat();
    setState((prev) => ({ ...prev, seats: prev.seats + 1 }));
  });

  document.getElementById("btn-remove-seat").addEventListener("click", () => {
    imperativeRemoveSeat();
    setState((prev) => ({ ...prev, seats: Math.max(0, prev.seats - 1) }));
  });

  document.getElementById("btn-zero-seats").addEventListener("click", () => {
    imperativeZeroSeats();
    setState((prev) => ({ ...prev, seats: 0 }));
  });

  document.getElementById("btn-toggle-plan").addEventListener("click", () => {
    imperativeTogglePlan();
    setState((prev) => ({ ...prev, plan: prev.plan === "pro" ? "starter" : "pro" }));
  });

  document.getElementById("btn-toggle-annual").addEventListener("click", () => {
    imperativeToggleAnnual();
    setState((prev) => ({ ...prev, annualBilling: !prev.annualBilling }));
  });

  renderDeclarativePanel();
})();
