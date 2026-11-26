// Exercício 04 — Variáveis de Ambiente Básicas e Fallback Seguro para Desenvolvimento Local
function carregarConfigBasica(env) {
  // TODO: Extraia port (number, fallback 3000), appName (string, fallback "api-local")
  // e logLevel (string em minúsculas, fallback "info")
  return {
    port: 0,
    appName: "",
    logLevel: "",
  };
}

const cfgDev = carregarConfigBasica({});
const cfgProd = carregarConfigBasica({
  PORT: "8080",
  APP_NAME: " checkout-svc ",
  LOG_LEVEL: "WARN",
});

console.log(`Sem env (dev): port=${cfgDev.port} (${typeof cfgDev.port}) | app=${cfgDev.appName} | log=${cfgDev.logLevel}`);
console.log(`Com env (prod): port=${cfgProd.port} (${typeof cfgProd.port}) | app=${cfgProd.appName} | log=${cfgProd.logLevel}`);
