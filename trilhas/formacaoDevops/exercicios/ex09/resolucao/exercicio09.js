function criarLog(level, service, requestId, msg) {
  return JSON.stringify({ level, service, requestId, msg });
}

console.log(criarLog("INFO", "api-pagamentos", "req-101", "Pedido criado"));
console.log(criarLog("ERROR", "api-pagamentos", "req-102", "Timeout no gateway"));
