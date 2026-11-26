function criarRateLimiter(limite) {
  const contagem = {};
  return function verificar(ip) {
    contagem[ip] = (contagem[ip] || 0) + 1;
    if (contagem[ip] > limite) return "429 TOO_MANY_REQUESTS";
    return "200 OK";
  };
}

const limiter = criarRateLimiter(3);
for (let i = 1; i <= 5; i++) {
  console.log(`Req ${i}: ${limiter("203.0.113.5")}`);
}
