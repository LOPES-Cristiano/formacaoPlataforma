// Exercício 07 — Validação Fail-Fast de Variáveis de Ambiente (.env)
const obrigatorias = ["PORT", "DATABASE_URL", "JWT_SECRET"];

function validarEnv(env, lista) {
  // TODO: Retorne um array com as chaves que estão ausentes ou vazias em `env`
  return [];
}

const envValido = { PORT: "8080", DATABASE_URL: "postgres://db", JWT_SECRET: "segredo" };
const envIncompleto = { PORT: "8080", DATABASE_URL: "" };

const faltando1 = validarEnv(envValido, obrigatorias);
const faltando2 = validarEnv(envIncompleto, obrigatorias);

console.log("Cenário 1:", faltando1.length === 0 ? "OK" : "FALTANDO -> " + faltando1.join(", "));
console.log("Cenário 2:", faltando2.length === 0 ? "OK" : "FALTANDO -> " + faltando2.join(", "));
