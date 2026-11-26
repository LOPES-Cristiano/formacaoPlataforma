(() => {
  "use strict";

  const checkoutState = {
    step: 1,
    companyName: "",
    adminEmail: "",
    plan: "pro",
    addonSso: false,
    addonAudit: false,
    coupon: "",
    completed: false,
  };

  function validateStepOne(state) {
    // TODO 1: Valide companyName (mínimo 3 caracteres úteis) e adminEmail (contendo @ e .)
    const companyErr =
      state.companyName.trim().length < 3
        ? "Informe o nome da empresa com pelo menos 3 caracteres."
        : "";
    const emailErr =
      !state.adminEmail.includes("@") || !state.adminEmail.includes(".")
        ? "Informe um e-mail corporativo válido (ex.: financeiro@empresa.com)."
        : "";
    return { companyErr, emailErr, valid: !companyErr && !emailErr };
  }

  function deriveOrderSummary(state) {
    // TODO 2: Calcule planPrice (890 para enterprise, 290 para pro),
    // addonsPrice (120 se addonSso + 150 se addonAudit) e 20% de desconto para cupom "REACT20"
    const planPrice = state.plan === "enterprise" ? 890 : 290;
    const addonsPrice = (state.addonSso ? 120 : 0) + (state.addonAudit ? 150 : 0);
    const gross = planPrice + addonsPrice;
    const discount =
      state.coupon.trim().toUpperCase() === "REACT20" ? Math.round(gross * 0.2) : 0;
    const total = gross - discount;

    return { planPrice, addonsPrice, discount, total };
  }

  function showStepOneErrors(errors) {
    const compInput = document.getElementById("company-name");
    const emailInput = document.getElementById("admin-email");
    const compErrEl = document.getElementById("company-error");
    const emailErrEl = document.getElementById("email-error");

    compInput.setAttribute("aria-invalid", errors.companyErr ? "true" : "false");
    compErrEl.hidden = !errors.companyErr;
    compErrEl.textContent = errors.companyErr ? "❌ " + errors.companyErr : "";

    emailInput.setAttribute("aria-invalid", errors.emailErr ? "true" : "false");
    emailErrEl.hidden = !errors.emailErr;
    emailErrEl.textContent = errors.emailErr ? "❌ " + errors.emailErr : "";

    if (errors.companyErr) compInput.focus();
    else if (errors.emailErr) emailInput.focus();
  }

  function renderWizard() {
    [1, 2, 3].forEach((n) => {
      document.getElementById("step-" + n).hidden = checkoutState.step !== n;
      const pill = document.getElementById("step-ind-" + n);
      if (checkoutState.step === n) pill.setAttribute("aria-current", "step");
      else pill.removeAttribute("aria-current");
    });

    const summary = deriveOrderSummary(checkoutState);
    document.getElementById("sum-base").textContent = "R$ " + summary.planPrice;
    document.getElementById("sum-addons").textContent = "+ R$ " + summary.addonsPrice;
    document.getElementById("sum-discount").textContent = "- R$ " + summary.discount;
    document.getElementById("sum-total").textContent = "R$ " + summary.total + "/mês";

    const backBtn = document.getElementById("btn-back");
    const nextBtn = document.getElementById("btn-next");
    backBtn.hidden = checkoutState.step === 1;

    if (checkoutState.step === 1) {
      nextBtn.textContent = "Continuar para Plano →";
    } else if (checkoutState.step === 2) {
      nextBtn.textContent = "Revisar Assinatura →";
    } else {
      nextBtn.textContent = checkoutState.completed ? "✓ Pedido Confirmado" : "Confirmar e Ativar Conta";
      const review = document.getElementById("review-details");
      review.replaceChildren();
      const lines = [
        "Organização: " + checkoutState.companyName,
        "E-mail Financeiro: " + checkoutState.adminEmail,
        "Plano Selecionado: " + checkoutState.plan.toUpperCase(),
        "Total Final: R$ " + summary.total + "/mês",
      ];
      lines.forEach((txt) => {
        const div = document.createElement("div");
        div.textContent = txt;
        review.append(div);
      });
    }
  }

  document.getElementById("company-name").addEventListener("input", (e) => {
    checkoutState.companyName = e.target.value;
  });
  document.getElementById("admin-email").addEventListener("input", (e) => {
    checkoutState.adminEmail = e.target.value;
  });
  document.querySelectorAll('input[name="plan"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      checkoutState.plan = e.target.value;
      renderWizard();
    });
  });
  document.getElementById("addon-sso").addEventListener("change", (e) => {
    checkoutState.addonSso = e.target.checked;
    renderWizard();
  });
  document.getElementById("addon-audit").addEventListener("change", (e) => {
    checkoutState.addonAudit = e.target.checked;
    renderWizard();
  });
  document.getElementById("coupon-code").addEventListener("input", (e) => {
    checkoutState.coupon = e.target.value;
    renderWizard();
  });

  document.getElementById("btn-next").addEventListener("click", () => {
    if (checkoutState.step === 1) {
      const check = validateStepOne(checkoutState);
      showStepOneErrors(check);
      if (!check.valid) return;
      checkoutState.step = 2;
    } else if (checkoutState.step === 2) {
      checkoutState.step = 3;
    } else {
      checkoutState.completed = true;
      const banner = document.getElementById("order-confirmed");
      banner.hidden = false;
      banner.textContent =
        "🎉 Assinatura ativada com sucesso para " + checkoutState.companyName + "!";
    }
    renderWizard();
  });

  document.getElementById("btn-back").addEventListener("click", () => {
    checkoutState.step = Math.max(1, checkoutState.step - 1);
    renderWizard();
  });

  renderWizard();
})();
