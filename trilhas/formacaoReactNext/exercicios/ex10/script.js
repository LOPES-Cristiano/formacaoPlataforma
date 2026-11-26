(() => {
  "use strict";

  const FIELD_NAMES = ["email", "github", "password"];

  const formState = {
    values: { email: "", github: "", password: "" },
    touched: { email: false, github: false, password: false },
    submitted: false,
  };

  let announceTimer = null;

  /**
   * Conecta ou remove dinamicamente o id do erro em aria-describedby
   * (mensagens ocultas referenciadas estaticamente seriam lidas antes da interação!).
   */
  function linkError(inputEl, shown) {
    const errorId = inputEl.dataset.error;
    if (!errorId) return;
    const ids = (inputEl.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length > 0) inputEl.setAttribute("aria-describedby", ids.join(" "));
    else inputEl.removeAttribute("aria-describedby");
  }

  /**
   * Função pura de validação derivada de values.
   * @param {typeof formState.values} values
   */
  function validateValues(values) {
    const errors = { email: "", github: "", password: "" };

    // TODO 1: Complete as regras de validação controlada:
    // - email: deve conter "@" e "."
    // - github: deve começar com "@" e ter ao menos 3 caracteres (ex.: @ab)
    // - password: mínimo de 8 caracteres E ao menos 1 dígito numérico (/\d/.test(...))
    if (!values.email.includes("@") || !values.email.includes(".")) {
      errors.email = "Informe um e-mail válido no formato nome@dominio.com.";
    }

    if (!values.github.startsWith("@") || values.github.trim().length < 3) {
      errors.github = "Inicie o usuário GitHub com @ e pelo menos 2 caracteres.";
    }

    if (values.password.length < 8) {
      // <-- TODO: exija também ao menos 1 número (/\d/.test(values.password))!
      errors.password = "A senha deve ter pelo menos 8 caracteres e 1 número.";
    }

    return errors;
  }

  function announcePolite(message) {
    const announcer = document.getElementById("polite-announcer");
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announceTimer = setTimeout(() => {
      announcer.textContent = message;
    }, 350);
  }

  function renderFormState(blurredField = null) {
    const errors = validateValues(formState.values);
    const ariaSnapshot = {};

    FIELD_NAMES.forEach((name) => {
      const input = /** @type {HTMLInputElement} */ (document.getElementById(name));
      const errorBox = document.getElementById(name + "-error");
      const isTouched = formState.touched[name];
      const errMsg = errors[name];
      const showError = isTouched && Boolean(errMsg);
      const showValid = isTouched && !errMsg && formState.values[name].length > 0;

      input.value = formState.values[name];
      input.setAttribute("aria-invalid", showError ? "true" : "false");
      input.classList.toggle("is-valid", showValid);
      linkError(input, showError);

      errorBox.hidden = !showError;
      errorBox.textContent = showError ? "❌ " + errMsg : "";

      if (blurredField === name && showError) {
        announcePolite(errMsg);
      }

      ariaSnapshot[name] = {
        ariaInvalid: input.getAttribute("aria-invalid"),
        ariaDescribedBy: input.getAttribute("aria-describedby"),
      };
    });

    document.getElementById("form-state-json").textContent = JSON.stringify(
      { values: formState.values, touched: formState.touched, errors, aria: ariaSnapshot },
      null,
      2
    );

    checkModuleRequirements();
  }

  function checkModuleRequirements() {
    const pill = document.getElementById("a11y-status");
    const testNoDigit = validateValues({
      email: "ana@dev.com",
      github: "@anadev",
      password: "senhasemnumero",
    });

    if (Boolean(testNoDigit.password)) {
      pill.textContent = "✅ Validação + touched + ARIA Completos!";
      pill.className = "status-pill ok";
    } else {
      pill.textContent = "⏳ Pendente: valide número na senha (TODO 1) e blur/focus";
      pill.className = "status-pill pending";
    }
  }

  FIELD_NAMES.forEach((name) => {
    const input = document.getElementById(name);

    input.addEventListener("input", (e) => {
      formState.values[name] = e.target.value;
      document.getElementById("submit-feedback").hidden = true;
      renderFormState();
    });

    input.addEventListener("blur", () => {
      // TODO 2: Marque formState.touched[name] = true e chame renderFormState(name)
      formState.touched[name] = true;
      renderFormState(name);
    });
  });

  document.getElementById("signup-form").addEventListener("submit", (e) => {
    e.preventDefault();
    FIELD_NAMES.forEach((name) => {
      formState.touched[name] = true;
    });

    const errors = validateValues(formState.values);
    renderFormState();

    const firstInvalidName = FIELD_NAMES.find((name) => Boolean(errors[name]));
    const feedback = document.getElementById("submit-feedback");

    if (firstInvalidName) {
      // TODO 3: Mova o foco do teclado (.focus()) para o primeiro input inválido!
      document.getElementById(firstInvalidName).focus();
      feedback.hidden = true;
      return;
    }

    feedback.hidden = false;
    feedback.textContent =
      "✅ Conta criada para " + formState.values.github + " (" + formState.values.email + ")!";
  });

  renderFormState();
})();
