// Exercício 06 — Primary & Read Replicas (Read/Write Splitting)

const replicas = ["replica-1", "replica-2"];
let idx = 0;

function rotearQuery(operacao, exigirConsistenciaForte = false) {
  // TODO: envie WRITE ou consistência forte ao db-primary; READ comum em Round-Robin nas replicas
  return "db-primary";
}

const queries = [
  ["WRITE", true],
  ["READ", false],
  ["READ", false],
  ["READ", true],
  ["READ", false],
];

for (const [op, forte] of queries) {
  console.log(`${op} (${forte ? "forte" : "eventual"}) -> ${rotearQuery(op, forte)}`);
}
