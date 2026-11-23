// Exercício 16 — CORS com Allowlist Estrita
const ALLOWLIST = ["https://app.formacao.dev", "https://admin.formacao.dev"];

function originPermitida(origin) {
  // TODO: Retorne true apenas se `origin` corresponder exatamente a um item da ALLOWLIST
  return true;
}

const testes = [
  "https://app.formacao.dev",
  "https://app.formacao.dev.evil.com",
  "http://localhost:3000",
];

for (const o of testes) {
  console.log(`${o} -> ${originPermitida(o) ? "PERMITIDA" : "BLOQUEADA"}`);
}
