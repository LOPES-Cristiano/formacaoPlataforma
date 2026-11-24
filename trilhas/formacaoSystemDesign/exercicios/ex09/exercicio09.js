// Exercício 09 — Rate Limiting com Token Bucket

function criarTokenBucket(capacidade, taxaPorSeg) {
  let tokens = capacidade;
  let ultimoRefill = 0;

  return {
    permitirRequisicao(agoraSeg) {
      // TODO: recarregue tokens com base no tempo decorrido e consuma 1 token se disponível
      return 429;
    },
  };
}

const limiter = criarTokenBucket(3, 1);
const timestamps = [0, 0, 0, 0, 2];

for (const t of timestamps) {
  console.log(`t=${t}s -> ${limiter.permitirRequisicao(t)}`);
}
