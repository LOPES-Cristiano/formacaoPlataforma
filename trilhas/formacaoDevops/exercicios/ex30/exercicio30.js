// Exercício 30 — Rate Limiter de Infraestrutura (Token Bucket)
class TokenBucket {
  constructor(capacidade) {
    this.capacidade = capacidade;
    this.tokens = capacidade;
  }

  consumir() {
    // TODO: Se houver tokens, consuma 1 e retorne 200; senão retorne 429
    return 429;
  }

  recarregar(qtd) {
    // TODO: Adicione qtd tokens sem ultrapassar this.capacidade
  }
}

const bucket = new TokenBucket(2);
console.log("Req 1:", bucket.consumir());
console.log("Req 2:", bucket.consumir());
console.log("Req 3:", bucket.consumir());
bucket.recarregar(1);
console.log("Apos recarga:", bucket.consumir());
