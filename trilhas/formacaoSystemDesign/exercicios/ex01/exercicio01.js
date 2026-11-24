// Exercício 01 — Escala Vertical vs. Horizontal
// Complete a função avaliarCapacidade(rpsAtual, servidores, rpsPorServidor)

function avaliarCapacidade(rpsAtual, servidores, rpsPorServidor) {
  // TODO: calcule capacidadeTotal, utilizacaoPct e saturado (> 85%)
  const capacidadeTotal = 0;
  const utilizacaoPct = 0;
  const saturado = false;

  return { capacidadeTotal, utilizacaoPct, saturado };
}

const cenarios = [
  { nome: "1 servidor (base)", rps: 250, servidores: 1, cap: 1000 },
  { nome: "1 servidor (pico)", rps: 2400, servidores: 1, cap: 1000 },
  { nome: "3 servidores (horizontal)", rps: 2400, servidores: 3, cap: 1000 },
];

for (const c of cenarios) {
  const res = avaliarCapacidade(c.rps, c.servidores, c.cap);
  const status = res.saturado ? "SATURADO" : "OK";
  console.log(`${c.nome}: cap=${res.capacidadeTotal} req/s | uso=${res.utilizacaoPct}% | status=${status}`);
}
