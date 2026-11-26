// Exercício 14 — Ordem de Inicialização (depends_on)
const compose = {
  frontend: ["api"],
  api: ["postgres", "redis"],
  postgres: [],
  redis: [],
};

function ordemDeSubida(servicos) {
  const visitados = new Set();
  const ordem = [];

  function visitar(nome) {
    // TODO: Se já foi visitado, retorne. Senão, marque como visitado,
    // visite todas as dependências de servicos[nome] e depois dê push em `ordem`.
  }

  for (const nome of Object.keys(servicos)) {
    visitar(nome);
  }
  return ordem;
}

console.log("Ordem de boot:", ordemDeSubida(compose).join(" -> "));
