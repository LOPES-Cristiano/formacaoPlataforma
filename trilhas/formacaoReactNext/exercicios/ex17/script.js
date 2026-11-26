(() => {
  "use strict";

  const ROUTES = {
    "/dashboard": {
      file: "app/dashboard/page.tsx",
      title: "Visão Geral da Operação",
      summary: "Server Component renderizado sem desmontar o layout lateral.",
      metrics: ["MRR: R$ 184.000", "Uptime: 99.98%", "Deploys Hoje: 14"],
    },
    "/dashboard/analytics": {
      file: "app/dashboard/analytics/page.tsx",
      title: "Analytics de Conversão",
      summary: "Dados agregados diretamente no servidor via RSC async/await.",
      metrics: ["Visitantes Únicos: 42.910", "Taxa de Checkout: 4,8%", "LCP Médio: 1,1s"],
    },
    "/dashboard/billing": {
      file: "app/dashboard/billing/page.tsx",
      title: "Faturamento & Assinaturas",
      summary: "Histórico fiscal da conta empresarial.",
      metrics: ["Plano Enterprise", "Próxima fatura: 05/12", "0 faturas vencidas"],
    },
  };

  let navToken = 0;
  let podcastSeconds = 142;

  function createLoadingSkeleton(pathname) {
    const wrap = document.createElement("div");
    const caption = document.createElement("p");
    caption.style.color = "#fde68a";
    caption.style.fontFamily = "monospace";
    caption.textContent = "⏳ Streaming Suspense: app/dashboard/loading.tsx (" + pathname + ")...";

    const s1 = document.createElement("div");
    const s2 = document.createElement("div");
    s1.className = s2.className = "skeleton-line";
    s1.style.width = "60%";
    s2.style.width = "90%";
    wrap.append(caption, s1, s2);
    return wrap;
  }

  function createNotFoundView(pathname) {
    const box = document.createElement("div");
    box.className = "not-found-box";
    const h2 = document.createElement("h2");
    h2.textContent = "404 • Segmento Não Encontrado (not-found.tsx)";
    const p = document.createElement("p");
    p.textContent = 'A rota "' + pathname + '" não existe dentro de app/dashboard.';
    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "btn-mini";
    backBtn.textContent = "← Voltar para /dashboard";
    backBtn.addEventListener("click", () => navigate("/dashboard"));
    box.append(h2, p, backBtn);
    return box;
  }

  function createPageView(routeData) {
    const wrap = document.createElement("article");
    wrap.className = "page-card";
    const h2 = document.createElement("h2");
    h2.textContent = routeData.title;
    const p = document.createElement("p");
    p.textContent = routeData.summary;

    const row = document.createElement("div");
    row.className = "kpi-mini-row";
    routeData.metrics.forEach((m) => {
      const chip = document.createElement("div");
      chip.className = "kpi-mini";
      chip.textContent = m;
      row.append(chip);
    });

    wrap.append(h2, p, row);
    return wrap;
  }

  function navigate(pathname) {
    const currentToken = ++navToken;
    const outlet = document.getElementById("route-outlet");

    document.getElementById("url-pathname").textContent = pathname;
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.href === pathname);
    });

    // TODO 1: Exiba imediatamente o fallback createLoadingSkeleton(pathname) apenas em #route-outlet
    // (Repare que <aside class="persistent-layout"> NÃO é tocado!)
    document.getElementById("convention-active").textContent = "app/dashboard/loading.tsx";
    outlet.replaceChildren(createLoadingSkeleton(pathname));

    setTimeout(() => {
      if (currentToken !== navToken) return;
      const route = ROUTES[pathname];

      // TODO 2: Se !route, atualize #convention-active para "app/dashboard/not-found.tsx"
      // e monte createNotFoundView(pathname) no outlet!
      if (!route) {
        document.getElementById("convention-active").textContent = "app/dashboard/not-found.tsx";
        outlet.replaceChildren(createNotFoundView(pathname));
        return;
      }

      document.getElementById("convention-active").textContent = route.file;
      outlet.replaceChildren(createPageView(route));
    }, 320);
  }

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.dataset.href));
  });

  document.getElementById("btn-audio-tick").addEventListener("click", () => {
    podcastSeconds += 15;
    document.getElementById("audio-sec").textContent = String(podcastSeconds);
  });

  navigate("/dashboard");
})();
