// Exercício 11 — Defesa contra SQL Injection
function buscarUsuarioSeguro(email) {
  // TODO: Valide o formato do e-mail com regex segura.
  // Se inválido (ex: payloads de SQLi), retorne null.
  // Se válido, retorne { sql: "SELECT id, email FROM users WHERE email = $1", params: [email] }.
  return { sql: `SELECT * FROM users WHERE email = '${email}'`, params: [] };
}

const testes = [
  "ana@site.com",
  "' OR '1'='1' --",
  "admin'; DROP TABLE users;--",
];

for (const entrada of testes) {
  const res = buscarUsuarioSeguro(entrada);
  if (res && res.sql.includes("$1") && res.params[0] === entrada) {
    console.log(`${entrada} -> PERMITIDO ($1)`);
  } else {
    console.log(`${entrada} -> BLOQUEADO`);
  }
}
