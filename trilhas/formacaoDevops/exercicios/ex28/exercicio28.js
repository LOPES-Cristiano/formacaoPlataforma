// Exercício 28 — Healthcheck: Liveness vs Readiness
function avaliarProbes(estado) {
  // TODO: Retorne { liveness: 200|503, readiness: 200|503 }
  return { liveness: 503, readiness: 503 };
}

const cenarios = [
  ["Normal", { processoVivo: true, dbConectado: true, cacheConectado: true, emShutdown: false }],
  ["DB fora", { processoVivo: true, dbConectado: false, cacheConectado: true, emShutdown: false }],
  ["Em shutdown", { processoVivo: true, dbConectado: true, cacheConectado: true, emShutdown: true }],
];

for (const [nome, estado] of cenarios) {
  const r = avaliarProbes(estado);
  console.log(`${nome}: liveness=${r.liveness} readiness=${r.readiness}`);
}
