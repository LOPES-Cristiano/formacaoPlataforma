// Exercício 21 — Projeto Final DevOps: Production Readiness Check
function avaliarProntidao(s) {
  // TODO: Cada item (temEnvValidado, temHealthcheck, temMultiStage, temLogsJson) vale 25 pontos.
  // Retorne { score, status: score === 100 ? "APROVADO" : "BLOQUEADO" }
  return { score: 0, status: "BLOQUEADO" };
}

const servicos = [
  { nome: "api-pagamentos", temEnvValidado: true, temHealthcheck: true, temMultiStage: true, temLogsJson: true },
  { nome: "worker-legado", temEnvValidado: true, temHealthcheck: false, temMultiStage: false, temLogsJson: true },
];

for (const s of servicos) {
  const r = avaliarProntidao(s);
  console.log(`${s.nome}: ${r.score}/100 -> ${r.status}`);
}
