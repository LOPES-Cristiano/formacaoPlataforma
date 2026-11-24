// Exercício 08 — Filas de Mensagens & Dead-Letter Queue (DLQ)

function processarFila(mensagens, maxTentativas) {
  const processadas = [];
  const dlq = [];

  for (const msg of mensagens) {
    // TODO: se falhasRestantes < maxTentativas vai para processadas; senão vai para dlq
  }

  return { processadas, dlq };
}

const fila = [
  { id: "ped-1", falhasRestantes: 0 },
  { id: "ped-2", falhasRestantes: 2 },
  { id: "ped-3", falhasRestantes: 5 },
  { id: "ped-4", falhasRestantes: 1 },
];

const res = processarFila(fila, 3);
console.log(`Processadas: ${res.processadas.join(", ")}`);
console.log(`DLQ: ${res.dlq.join(", ")}`);
