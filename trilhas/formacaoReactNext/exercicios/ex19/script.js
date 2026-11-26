(() => {
  "use strict";

  const COURSES = [
    { id: 1, title: "Generics & Utility Types na Prática", track: "typescript", students: 4200, rating: 4.9 },
    { id: 2, title: "Padrões de Composição & Custom Hooks", track: "react", students: 5100, rating: 4.8 },
    { id: 3, title: "Server Components & Streaming Suspense", track: "nextjs", students: 3900, rating: 5.0 },
    { id: 4, title: "Server Actions & Cache Revalidation", track: "nextjs", students: 2800, rating: 4.9 },
    { id: 5, title: "Type Narrowing & Discriminated Unions", track: "typescript", students: 3300, rating: 4.7 },
    { id: 6, title: "Concorrência & Transições no React 19", track: "react", students: 2400, rating: 4.9 },
  ];

  const PAGE_SIZE = 3;
  let currentQueryString = "?page=1";

  /**
   * Lê e normaliza todos os parâmetros diretamente da URL (Fonte Única da Verdade).
   * @param {string} search
   */
  function parseCatalogParams(search) {
    // TODO 1: Use new URLSearchParams(search) para ler q, track, sort e page!
    const params = new URLSearchParams(search);
    const q = params.get("q") ?? "";
    const track = params.get("track") ?? "all";
    const sort = params.get("sort") === "rating" ? "rating" : "popular";
    const rawPage = Number.parseInt(params.get("page") ?? "1", 10);
    const page = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;

    return { q, track, sort, page };
  }

  /**
   * Atualiza a URL limpando valores padrão/vazios e resetando a página ao filtrar.
   * @param {Record<string, string | number>} patch
   */
  function patchUrlSearch(patch) {
    const params = new URLSearchParams(currentQueryString);
    const isFilterChange = "q" in patch || "track" in patch || "sort" in patch;

    Object.entries(patch).forEach(([key, val]) => {
      const str = String(val).trim();
      if (!str || str === "all" || (key === "sort" && str === "popular")) {
        params.delete(key);
      } else {
        params.set(key, str);
      }
    });

    // TODO 2: Se qualquer filtro/ordenação mudou (isFilterChange === true), resete "page" para "1"!
    if (isFilterChange) {
      params.set("page", "1");
    }

    const serialized = params.toString();
    currentQueryString = serialized ? "?" + serialized : "";
    renderFromUrl();
  }

  function renderFromUrl() {
    const state = parseCatalogParams(currentQueryString);

    // Sincroniza barra de URL e inputs controlados pela URL
    document.getElementById("raw-url-input").value = currentQueryString || "?";
    document.getElementById("filter-q").value = state.q;
    document.getElementById("filter-track").value = state.track;
    document.getElementById("filter-sort").value = state.sort;

    const filtered = COURSES.filter((c) => {
      const matchTrack = state.track === "all" || c.track === state.track;
      const matchQ = state.q === "" || c.title.toLowerCase().includes(state.q.toLowerCase());
      return matchTrack && matchQ;
    }).toSorted((a, b) =>
      state.sort === "rating" ? b.rating - a.rating : b.students - a.students
    );

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(state.page, totalPages);
    const start = (safePage - 1) * PAGE_SIZE;
    const pageSlice = filtered.slice(start, start + PAGE_SIZE);

    const grid = document.getElementById("courses-grid");
    grid.replaceChildren(
      ...pageSlice.map((course) => {
        const li = document.createElement("li");
        li.className = "course-item";
        const meta = document.createElement("div");
        meta.className = "course-meta";
        const badge = document.createElement("span");
        badge.textContent = course.track.toUpperCase();
        const rating = document.createElement("span");
        rating.textContent = "★ " + course.rating.toFixed(1) + " • " + course.students + " alunos";
        meta.append(badge, rating);

        const title = document.createElement("strong");
        title.textContent = course.title;
        li.append(meta, title);
        return li;
      })
    );

    document.getElementById("page-info").textContent =
      "Página " + safePage + " de " + totalPages + " (" + filtered.length + " resultados)";
    document.getElementById("btn-prev").disabled = safePage <= 1;
    document.getElementById("btn-next").disabled = safePage >= totalPages;

    const statusEl = document.getElementById("url-status");
    statusEl.textContent = "✅ URLSearchParams Sincronizado";
    statusEl.className = "status-pill ok";
  }

  document.getElementById("filter-q").addEventListener("input", (e) => {
    patchUrlSearch({ q: e.target.value });
  });
  document.getElementById("filter-track").addEventListener("change", (e) => {
    patchUrlSearch({ track: e.target.value });
  });
  document.getElementById("filter-sort").addEventListener("change", (e) => {
    patchUrlSearch({ sort: e.target.value });
  });
  document.getElementById("btn-prev").addEventListener("click", () => {
    const { page } = parseCatalogParams(currentQueryString);
    patchUrlSearch({ page: Math.max(1, page - 1) });
  });
  document.getElementById("btn-next").addEventListener("click", () => {
    const { page } = parseCatalogParams(currentQueryString);
    patchUrlSearch({ page: page + 1 });
  });
  document.getElementById("btn-apply-deeplink").addEventListener("click", () => {
    const raw = document.getElementById("raw-url-input").value.trim();
    currentQueryString = raw.startsWith("?") ? raw : "?" + raw;
    renderFromUrl();
  });

  renderFromUrl();
})();
