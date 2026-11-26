// Exercício 32 — Canary Rollout por Percentual de Tráfego
function rotearCanary(bucket, percentualCanary) {
  // TODO: Retorne "canary" se bucket < percentualCanary, senão "stable"
  return "stable";
}

function avaliarPromocao(taxaErroCanary, limiteErro) {
  // TODO: Retorne "ABORTAR_ROLLOUT" se taxaErroCanary > limiteErro, senão "PROMOVER"
  return "PROMOVER";
}

console.log("Bucket 5 (20%):", rotearCanary(5, 20));
console.log("Bucket 25 (20%):", rotearCanary(25, 20));
console.log("Decisao (erro 0.5% <= 1%):", avaliarPromocao(0.5, 1.0));
console.log("Decisao (erro 2.4% > 1%):", avaliarPromocao(2.4, 1.0));
