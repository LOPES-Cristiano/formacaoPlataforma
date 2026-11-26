(() => {
  "use strict";

  /**
   * @typedef {"success" | "warning" | "danger" | "info"} BadgeTone
   *
   * @typedef {Object} BadgeProps
   * @property {string} label
   * @property {BadgeTone} [tone]
   *
   * @typedef {Object} CardProps
   * @property {string} title
   * @property {string} [subtitle]
   * @property {HTMLElement | null} [badge]
   * @property {Array<HTMLElement | string>} children
   * @property {HTMLElement | string | null} [footer]
   */

  let spikeMode = false;

  /**
   * Primitiva reutilizável <Badge />
   * @param {BadgeProps} props
   * @returns {HTMLSpanElement}
   */
  function Badge({ label, tone = "info" }) {
    const span = document.createElement("span");
    // TODO 1: Aplique a classe base "ds-badge" combinada com o modificador "ds-badge--" + tone
    span.className = "ds-badge ds-badge--" + tone;
    span.textContent = label;
    return span;
  }

  /**
   * Primitiva de moldura <Card /> que aceita qualquer conteúdo em children e footer.
   * @param {CardProps} props
   * @returns {HTMLElement}
   */
  function Card({ title, subtitle, badge = null, children = [], footer = null }) {
    const section = document.createElement("section");
    section.className = "ds-card";

    const header = document.createElement("header");
    header.className = "ds-card__header";

    const headingGroup = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.className = "ds-card__title";
    h3.textContent = title;
    headingGroup.append(h3);

    if (subtitle) {
      const sub = document.createElement("p");
      sub.className = "ds-card__subtitle";
      sub.textContent = subtitle;
      headingGroup.append(sub);
    }

    header.append(headingGroup);
    if (badge) header.append(badge);

    const bodyEl = document.createElement("div");
    bodyEl.className = "ds-card__body";

    // TODO 2: Injete todos os itens de children dentro de bodyEl usando replaceChildren(...children)
    // e renderize <footer class="ds-card__footer"> apenas quando footer existir!
    bodyEl.replaceChildren(...children);
    section.append(header, bodyEl);

    if (footer) {
      const footerEl = document.createElement("footer");
      footerEl.className = "ds-card__footer";
      footerEl.append(footer);
      section.append(footerEl);
    }

    return section;
  }

  function buildLatencyChildren() {
    const samples = spikeMode ? [45, 62, 95, 88, 100, 76] : [22, 28, 25, 31, 24, 29];
    const chart = document.createElement("div");
    chart.className = "latency-bars";

    samples.forEach((pct) => {
      const bar = document.createElement("div");
      bar.className = "latency-bar";
      bar.style.height = pct + "%";
      bar.title = pct * 2 + "ms";
      chart.append(bar);
    });

    const summary = document.createElement("p");
    summary.style.margin = "0";
    summary.style.fontSize = "0.85rem";
    summary.textContent = spikeMode
      ? "P95 subiu para 198ms durante o pico de requisições."
      : "P95 estável em 48ms nas últimas 6 janelas.";

    return [chart, summary];
  }

  function buildOnCallChildren() {
    const ul = document.createElement("ul");
    ul.className = "team-list";

    const engineers = [
      { name: "Marina Costa", role: "SRE Primária", tone: "success", status: "Online" },
      { name: "Rafael Nunes", role: "Backend Escala", tone: "info", status: "Standby" },
    ];

    engineers.forEach((eng) => {
      const li = document.createElement("li");
      li.className = "team-member";
      const label = document.createElement("span");
      label.textContent = eng.name + " • " + eng.role;
      li.append(label, Badge({ label: eng.status, tone: /** @type {BadgeTone} */ (eng.tone) }));
      ul.append(li);
    });

    return [ul];
  }

  function buildWafRulesList() {
    const ul = document.createElement("ul");
    ul.className = "waf-list";
    const rules = [
      { rule: "SQLi Payload Filter", blocked: spikeMode ? "1.420 reqs" : "18 reqs" },
      { rule: "Rate Limit /api/login", blocked: spikeMode ? "890 reqs" : "4 reqs" },
    ];
    rules.forEach((item) => {
      const li = document.createElement("li");
      li.className = "waf-rule";
      const name = document.createElement("span");
      name.textContent = item.rule;
      const count = document.createElement("strong");
      count.textContent = item.blocked;
      li.append(name, count);
      ul.append(li);
    });
    return ul;
  }

  function renderDashboard() {
    const cardLatency = Card({
      title: "Latência Edge API",
      subtitle: "Região gru1 (São Paulo)",
      badge: Badge({
        label: spikeMode ? "Degradado" : "Saudável",
        tone: spikeMode ? "warning" : "success",
      }),
      children: buildLatencyChildren(),
      footer: "Atualizado via telemetria em tempo real",
    });

    const cardTeam = Card({
      title: "Escala SRE On-Call",
      subtitle: "Turno atual • Resposta < 5 min",
      badge: Badge({ label: "2 Ativos", tone: "info" }),
      children: buildOnCallChildren(),
      footer: "Próxima rotação às 18:00 BRT",
    });

    // TODO 3: Componha o 3º Card ("Segurança & WAF") usando Card() + Badge({ label: "Crítico", tone: "danger" })
    // passando [buildWafRulesList()] em children e um texto de rodapé em footer!
    // (Substitua null abaixo pela chamada Card({...}))
    const cardSecurity = null;

    const cards = [cardLatency, cardTeam, cardSecurity].filter(Boolean);
    document.getElementById("cards-grid").replaceChildren(...cards);

    const statusEl = document.getElementById("composition-status");
    if (cards.length === 3) {
      statusEl.textContent = "✅ 3/3 Cards compostos com primitivas reutilizáveis";
      statusEl.className = "comp-status ok";
    } else {
      statusEl.textContent = "⏳ Pendente: componha o 3º Card (cardSecurity) em script.js";
      statusEl.className = "comp-status pending";
    }
  }

  document.getElementById("btn-simulate-spike").addEventListener("click", () => {
    spikeMode = !spikeMode;
    renderDashboard();
  });

  renderDashboard();
})();
