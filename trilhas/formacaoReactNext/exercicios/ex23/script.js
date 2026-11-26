(() => {
  "use strict";

  const COLUMNS_ORDER = ["todo", "doing", "done"];
  const STORAGE_KEY = "formacao_react_ex23_kanban";

  const DEFAULT_TASKS = [
    { id: "k-1", title: "Tipar contratos de API com TypeScript", priority: "alta", column: "done" },
    { id: "k-2", title: "Migrar listagem para Server Component", priority: "alta", column: "doing" },
    { id: "k-3", title: "Adicionar loading.tsx com Skeleton", priority: "media", column: "todo" },
    { id: "k-4", title: "Cobrir validação acessível aria-invalid", priority: "alta", column: "todo" },
  ];

  function loadTasks() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Fallback caso iframe bloqueie storage
    }
    return structuredClone(DEFAULT_TASKS);
  }

  function persistTasks(nextTasks) {
    // TODO 3: Salve nextTasks em window.localStorage com JSON.stringify dentro de try/catch!
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
    } catch {
      // Ignora falha de quota/sandbox
    }
  }

  let tasks = loadTasks();
  let draggedTaskId = null;

  function groupTasksByColumn(list) {
    // TODO 1: Agrupe usando Object.groupBy(list, (task) => task.column)!
    if (typeof Object.groupBy === "function") {
      return Object.groupBy(list, (task) => task.column);
    }
    const manual = { todo: [], doing: [], done: [] };
    list.forEach((t) => manual[t.column].push(t));
    return manual;
  }

  function moveTaskToColumn(taskId, targetCol) {
    // TODO 2: Atualize tasks de forma imutável com .map(), persista e re-renderize!
    tasks = tasks.map((t) => (t.id === taskId ? { ...t, column: targetCol } : t));
    persistTasks(tasks);
    renderKanban();
  }

  function deleteTask(taskId) {
    tasks = tasks.filter((t) => t.id !== taskId);
    persistTasks(tasks);
    renderKanban();
  }

  function renderKanban() {
    const grouped = groupTasksByColumn(tasks);

    COLUMNS_ORDER.forEach((colId, colIdx) => {
      const bucket = grouped[colId] ?? [];
      document.getElementById("count-" + colId).textContent = String(bucket.length);

      const ul = document.getElementById("list-" + colId);
      ul.replaceChildren(
        ...bucket.map((task) => {
          const li = document.createElement("li");
          li.className = "kanban-card";
          li.draggable = true;
          li.addEventListener("dragstart", () => {
            draggedTaskId = task.id;
          });

          const prio = document.createElement("span");
          prio.className = "prio-badge prio-" + task.priority;
          prio.textContent = task.priority === "alta" ? "Prioridade Alta" : "Prioridade Média";

          const title = document.createElement("strong");
          title.style.fontSize = "0.88rem";
          title.textContent = task.title;

          const controls = document.createElement("div");
          controls.className = "card-controls";

          const moveWrap = document.createElement("div");
          moveWrap.className = "move-btns";

          const btnLeft = document.createElement("button");
          btnLeft.type = "button";
          btnLeft.className = "btn-card";
          btnLeft.textContent = "←";
          btnLeft.disabled = colIdx === 0;
          btnLeft.title = "Mover para coluna anterior";
          btnLeft.addEventListener("click", () =>
            moveTaskToColumn(task.id, COLUMNS_ORDER[colIdx - 1])
          );

          const btnRight = document.createElement("button");
          btnRight.type = "button";
          btnRight.className = "btn-card";
          btnRight.textContent = "→";
          btnRight.disabled = colIdx === COLUMNS_ORDER.length - 1;
          btnRight.title = "Mover para próxima coluna";
          btnRight.addEventListener("click", () =>
            moveTaskToColumn(task.id, COLUMNS_ORDER[colIdx + 1])
          );

          moveWrap.append(btnLeft, btnRight);

          const btnDel = document.createElement("button");
          btnDel.type = "button";
          btnDel.className = "btn-card btn-del";
          btnDel.textContent = "Excluir";
          btnDel.addEventListener("click", () => deleteTask(task.id));

          controls.append(moveWrap, btnDel);
          li.append(prio, title, controls);
          return li;
        })
      );
    });
  }

  document.querySelectorAll(".kanban-col").forEach((colEl) => {
    colEl.addEventListener("dragover", (e) => {
      e.preventDefault();
      colEl.classList.add("drag-over");
    });
    colEl.addEventListener("dragleave", () => {
      colEl.classList.remove("drag-over");
    });
    colEl.addEventListener("drop", (e) => {
      e.preventDefault();
      colEl.classList.remove("drag-over");
      if (draggedTaskId && colEl.dataset.col) {
        moveTaskToColumn(draggedTaskId, colEl.dataset.col);
        draggedTaskId = null;
      }
    });
  });

  document.getElementById("new-task-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("task-title");
    const prio = document.getElementById("task-priority").value;
    const title = input.value.trim();
    if (!title) return;

    tasks = [
      { id: "k-" + Date.now(), title, priority: prio, column: "todo" },
      ...tasks,
    ];
    input.value = "";
    persistTasks(tasks);
    renderKanban();
  });

  document.getElementById("btn-reset-board").addEventListener("click", () => {
    tasks = structuredClone(DEFAULT_TASKS);
    persistTasks(tasks);
    renderKanban();
  });

  renderKanban();
})();
