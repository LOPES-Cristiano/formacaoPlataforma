// Exercício 03 — Structured Logging em JSON
function criarLog(level, service, requestId, msg) {
  // TODO: Retorne uma string JSON com { level, service, requestId, msg }
  return "";
}

console.log(criarLog("INFO", "api-pagamentos", "req-101", "Pedido criado"));
console.log(criarLog("ERROR", "api-pagamentos", "req-102", "Timeout no gateway"));
