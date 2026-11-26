// Exercício 26 — Structured JSON Logging
const PESOS = { debug: 10, info: 20, warn: 30, error: 40 };

function criarLogger(service, minLevel = "info") {
  return function log(level, msg, meta = {}) {
    // TODO: Retorne null se PESOS[level] < PESOS[minLevel]
    // TODO: Retorne JSON.stringify({ level, service, msg, ...meta })
    return null;
  };
}

const log = criarLogger("checkout", "info");
const lDebug = log("debug", "Detalhes internos");
const lInfo = log("info", "Pedido criado", { requestId: "req-01" });
const lError = log("error", "Falha no gateway", { requestId: "req-02", code: 502 });

console.log("DEBUG ignorado:", lDebug === null);
console.log(lInfo);
console.log(lError);
