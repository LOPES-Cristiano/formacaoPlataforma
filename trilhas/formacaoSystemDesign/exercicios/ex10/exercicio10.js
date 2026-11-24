// Exercício 10 — Circuit Breaker (Fail-Fast)

function criarCircuitBreaker(limiteFalhas) {
  let estado = "CLOSED";
  let falhasConsecutivas = 0;

  return {
    executar(sucessoSimulado) {
      // TODO: implemente os estados CLOSED e OPEN com contagem de falhas consecutivas
      return "OK";
    },
  };
}

const cb = criarCircuitBreaker(3);
const simulacao = [false, false, false, true, true];

simulacao.forEach((ok, i) => {
  console.log(`Chamada ${i + 1} -> ${cb.executar(ok)}`);
});
