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
    if (visitados.has(nome)) return;
    visitados.add(nome);
    for (const dep of servicos[nome] || []) {
      visitar(dep);
    }
    ordem.push(nome);
  }

  for (const nome of Object.keys(servicos)) {
    visitar(nome);
  }
  return ordem;
}

console.log("Ordem de boot:", ordemDeSubida(compose).join(" -> "));
