function avaliarProntidao(s) {
  let score = 0;
  if (s.temEnvValidado) score += 25;
  if (s.temHealthcheck) score += 25;
  if (s.temMultiStage) score += 25;
  if (s.temLogsJson) score += 25;
  return { score, status: score === 100 ? "APROVADO" : "BLOQUEADO" };
}

const servicos = [
  { nome: "api-pagamentos", temEnvValidado: true, temHealthcheck: true, temMultiStage: true, temLogsJson: true },
  { nome: "worker-legado", temEnvValidado: true, temHealthcheck: false, temMultiStage: false, temLogsJson: true },
];

for (const s of servicos) {
  const r = avaliarProntidao(s);
  console.log(`${s.nome}: ${r.score}/100 -> ${r.status}`);
}
