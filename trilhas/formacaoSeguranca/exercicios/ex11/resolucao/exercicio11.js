function buscarUsuarioSeguro(email) {
  const emailValido = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (typeof email !== "string" || !emailValido.test(email)) {
    return null;
  }
  return {
    sql: "SELECT id, email FROM users WHERE email = $1",
    params: [email],
  };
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
