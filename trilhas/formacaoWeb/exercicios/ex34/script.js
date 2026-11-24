// Exercício 34 — Mini-Kanban de 3 Colunas

const STORAGE_KEY = 'formacao-kanban';
let tarefas = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

// TODO: Implemente salvar(), renderizar(), adicionarTarefa(), moverTarefa(id, novoStatus) e excluirTarefa(id).
