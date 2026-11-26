(() => {
  "use strict";

  /**
   * @typedef {Object} Track
   * @property {string} id
   * @property {string} title
   * @property {boolean} favorite
   */

  // Atribui um identificador visual único para cada instância de Array criada na memória
  const refRegistry = new WeakMap();
  let refSeq = 0;
  function getRefLabel(obj) {
    if (!refRegistry.has(obj)) {
      refSeq += 1;
      refRegistry.set(obj, "Ref #0x0" + refSeq);
    }
    return refRegistry.get(obj);
  }

  /** @type {Track[]} */
  let tracks = [
    { id: "t-1", title: "01. Synthwave Server Components", favorite: true },
    { id: "t-2", title: "02. Async Waterfall Blues", favorite: false },
  ];
  getRefLabel(tracks);

  let nextTrackId = 3;

  /**
   * Setter fiel ao useState do React: ignora atualizações quando Object.is(prev, next) é true!
   * @param {Track[]} nextTracks
   */
  function setTracks(nextTracks) {
    const prevRef = getRefLabel(tracks);
    const sameReference = Object.is(tracks, nextTracks);
    const checkEl = document.getElementById("ref-check");

    if (sameReference) {
      checkEl.textContent =
        "🚫 Object.is(" + prevRef + ", " + prevRef + ") === true → React cancelou o render!";
      checkEl.className = "warn";
      updateDiagnosticBanner();
      return;
    }

    tracks = nextTracks;
    const newRef = getRefLabel(tracks);
    document.getElementById("ref-id").textContent = newRef;
    checkEl.textContent =
      "✅ Nova referência (" + prevRef + " → " + newRef + ") → UI re-renderizada!";
    checkEl.className = "good";
    renderPlaylist();
  }

  // =========================================================================
  // CAÇA-BUG: Substitua as 3 mutações in-place por cópias imutáveis!
  // =========================================================================

  function handleAddTrack() {
    const input = document.getElementById("track-input");
    const title = input.value.trim() || ("0" + nextTrackId + ". Immutable Groove #" + nextTrackId);
    const newTrack = { id: "t-" + nextTrackId++, title, favorite: false };

    // TODO 1: BUG! .push() muta o mesmo array e setTracks(tracks) passa a mesma referência!
    // Substitua as duas linhas abaixo por: setTracks([...tracks, newTrack]);
    tracks.push(newTrack);
    setTracks(tracks);

    input.value = "";
  }

  function handleToggleFavorite(id) {
    // TODO 2: BUG! Mutar target.favorite diretamente e passar 'tracks' não muda a referência!
    // Use setTracks(tracks.map((t) => (t.id === id ? { ...t, favorite: !t.favorite } : t)));
    const target = tracks.find((t) => t.id === id);
    if (target) target.favorite = !target.favorite;
    setTracks(tracks);
  }

  function handleRemoveTrack(id) {
    // TODO 3: BUG! .splice() muta o array original!
    // Use setTracks(tracks.filter((t) => t.id !== id));
    const idx = tracks.findIndex((t) => t.id === id);
    if (idx !== -1) tracks.splice(idx, 1);
    setTracks(tracks);
  }

  function renderPlaylist() {
    const listEl = document.getElementById("track-list");
    const nodes = tracks.map((track) => {
      const li = document.createElement("li");
      li.className = "track-item";

      const titleSpan = document.createElement("span");
      titleSpan.textContent = track.title;

      const actions = document.createElement("div");
      actions.className = "track-actions";

      const favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = "btn-icon" + (track.favorite ? " fav-active" : "");
      favBtn.textContent = track.favorite ? "♥ Favorita" : "♡ Favoritar";
      favBtn.addEventListener("click", () => handleToggleFavorite(track.id));

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-icon";
      delBtn.textContent = "Remover";
      delBtn.addEventListener("click", () => handleRemoveTrack(track.id));

      actions.append(favBtn, delBtn);
      li.append(titleSpan, actions);
      return li;
    });

    listEl.replaceChildren(...nodes);
    updateDiagnosticBanner();
  }

  function updateDiagnosticBanner() {
    const statusEl = document.getElementById("immutability-status");
    const srcAdd = handleAddTrack.toString();
    const srcFav = handleToggleFavorite.toString();
    const srcRem = handleRemoveTrack.toString();

    const clean =
      !srcAdd.includes(".push(") &&
      !srcRem.includes(".splice(") &&
      srcFav.includes(".map(");

    if (clean) {
      statusEl.textContent = "✅ 100% Imutável (Spread / map / filter)";
      statusEl.className = "status-pill ok";
    } else {
      statusEl.textContent = "🐛 Bug Ativo: mutação in-place detectada!";
      statusEl.className = "status-pill bug";
    }
  }

  document.getElementById("btn-add-track").addEventListener("click", handleAddTrack);
  document.getElementById("ref-id").textContent = getRefLabel(tracks);
  renderPlaylist();
})();
