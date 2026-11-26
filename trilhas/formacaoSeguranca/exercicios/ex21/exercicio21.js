// Exercício 21 — Rate Limiter contra Força Bruta
function criarRateLimiter(limite) {
  const contagem = {};
  return function verificar(ip) {
    // TODO: Incremente contagem[ip] e retorne "429 TOO_MANY_REQUESTS" se passar de `limite`
    return "200 OK";
  };
}

const limiter = criarRateLimiter(3);
for (let i = 1; i <= 5; i++) {
  console.log(`Req ${i}: ${limiter("203.0.113.5")}`);
}
