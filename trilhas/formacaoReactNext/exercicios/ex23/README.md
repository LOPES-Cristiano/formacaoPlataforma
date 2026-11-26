# Exercício 23 — Projeto 3 — Quadro Kanban com Movimentação de Tarefas e Persistência Local

## 🎯 Objetivo
Construir um **Quadro Kanban de Sprint** completo agrupando cartões com `Object.groupBy`, movendo tarefas de forma imutável entre colunas (por botões acessíveis de teclado **e** Drag & Drop) e persistindo o estado no `localStorage`.

## 📖 Conceito (Aprenda antes de codar)
Um erro comum ao modelar quadros Kanban em React é criar 3 estados separados (`todoList`, `doingList`, `doneList`), o que torna mover ou filtrar tarefas propenso a duplicações.

A modelagem sênior mantém **um único array plano de tarefas** (`Task[]`, cada uma com `column: "todo" | "doing" | "done"`) e agrupa durante o render usando `Object.groupBy`:

```tsx
type ColumnId = "todo" | "doing" | "done";

interface KanbanTask {
  id: string;
  title: string;
  priority: "alta" | "media";
  column: ColumnId;
}

export function KanbanBoard() {
  const [tasks, setTasks] = useLocalStorage<KanbanTask[]>("sprint-board", INITIAL);

  // Agrupamento declarativo em O(n) com Object.groupBy!
  const grouped = Object.groupBy(tasks, (task) => task.column);

  function moveTask(id: string, targetColumn: ColumnId) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, column: targetColumn } : t))
    );
  }

  return (
    <div className="columns">
      <Column items={grouped.todo ?? []} onMove={moveTask} />
      <Column items={grouped.doing ?? []} onMove={moveTask} />
      <Column items={grouped.done ?? []} onMove={moveTask} />
    </div>
  );
}
```

> **Atenção**: `Object.groupBy()` retorna um objeto com protótipo `null`! Sempre acesse cada coluna usando *nullish coalescing* (`grouped[colId] ?? []`) e nunca chame `grouped.hasOwnProperty(...)`.

## 📝 O que fazer
1. No `script.js`, localize `groupTasksByColumn(tasks)` (`// TODO 1`) e agrupe as tarefas por `task.column` usando `Object.groupBy(tasks, (t) => t.column)` (com fallback seguro caso necessário).
2. Em `moveTaskToColumn(taskId, targetColumn)` (`// TODO 2`), retorne um novo array via `.map()` trocando apenas `column: targetColumn` na tarefa alvo e salve com `persistTasks(tasks)`.
3. Crie novas tarefas pelo formulário superior, mova cartões tanto pelos botões `←` / `→` (acessíveis por teclado!) quanto arrastando com o mouse entre as 3 colunas!

## 💡 Dica
Sempre ofereça controles explícitos de teclado (como botões **Mover ← / →**) ao lado de *Drag and Drop*! Leitores de tela e usuários com mobilidade reduzida não dependem de gestos de arrastar ponteiro quando a mesma transição imutável `moveTask(id, nextCol)` é compartilhada.

## ✅ Resultado esperado
Você poderá criar cartões com prioridade, movê-los por clique ou Drag & Drop entre **Backlog**, **Em Progresso** e **Concluído**, acompanhar os contadores de cada coluna em tempo real e manter todo o progresso salvo localmente.
