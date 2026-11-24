// Exercício 23 — Validação Segura de CORS (Allowlist Estrita)
function gerarHeadersCors(origin, allowlist) {
  // TODO: Faça verificação EXATA da origem na allowlist e retorne { permitido, headers }
  return { permitido: false, headers: {} };
}

const allowlist = ["https://app.empresa.com", "https://admin.empresa.com"];
const origens = [
  "https://app.empresa.com",
  "https://app.empresa.com.evil.com",
  "null",
];

for (const o of origens) {
  const r = gerarHeadersCors(o, allowlist);
  console.log(`${o} -> ${r.permitido ? "PERMITIDO" : "BLOQUEADO"}`);
}
