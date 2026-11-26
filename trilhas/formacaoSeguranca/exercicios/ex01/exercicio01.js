// Exercício 01 — Tríade CIA na Prática: Classificando Incidentes em Confidencialidade, Integridade e Disponibilidade
function classificarPilarAfetado(tipoEvento) {
  // TODO: Retorne "CONFIDENCIALIDADE" para "VAZAMENTO_DADOS",
  // "INTEGRIDADE" para "ADULTERACAO_SALDO",
  // "DISPONIBILIDADE" para "ATAQUE_DDOS", ou "DESCONHECIDO" caso contrário
  return "DESCONHECIDO";
}

const incidentes = [
  { descricao: "Bucket S3 aberto com CPFs", tipo: "VAZAMENTO_DADOS" },
  { descricao: "Valor do pedido alterado no request", tipo: "ADULTERACAO_SALDO" },
  { descricao: "API fora do ar por flood de trafego", tipo: "ATAQUE_DDOS" },
];

for (const inc of incidentes) {
  console.log(`${inc.descricao} -> ${classificarPilarAfetado(inc.tipo)}`);
}
