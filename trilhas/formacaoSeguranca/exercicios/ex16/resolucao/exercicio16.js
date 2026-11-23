const ALLOWLIST = ["https://app.formacao.dev", "https://admin.formacao.dev"];

function originPermitida(origin) {
  return ALLOWLIST.includes(origin);
}

const testes = [
  "https://app.formacao.dev",
  "https://app.formacao.dev.evil.com",
  "http://localhost:3000",
];

for (const o of testes) {
  console.log(`${o} -> ${originPermitida(o) ? "PERMITIDA" : "BLOQUEADA"}`);
}
