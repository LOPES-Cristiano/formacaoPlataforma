// Exercício 36 — Incident Runbook Automatizado
function executarRunbook(alerta) {
  // TODO: Classifique em SEV1, SEV2 ou SEV3 e retorne { severidade, acoes }
  return { severidade: "SEV3", acoes: [] };
}

const alertas = [
  { servico: "checkout-api", down: false, errorRate: 8.2, cpu: 60, latenciaMs: 400 },
  { servico: "search-api", down: false, errorRate: 0.4, cpu: 92, latenciaMs: 350 },
  { servico: "reports-worker", down: false, errorRate: 0.1, cpu: 45, latenciaMs: 200 },
];

for (const a of alertas) {
  const r = executarRunbook(a);
  console.log(`${a.servico} -> ${r.severidade} | Acoes: ${r.acoes.join(", ")}`);
}
