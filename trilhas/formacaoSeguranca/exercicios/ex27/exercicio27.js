// Exercício 27 — Prevenção contra SQL Injection (Parameterized Queries)
function construirQuerySegura(email) {
  // TODO: Retorne { sql: "SELECT id, nome FROM usuarios WHERE email = $1", params: [email] }
  return { sql: "", params: [] };
}

function executarConsultaSimulada(query, banco) {
  // TODO: Busque em banco o usuário com email === query.params[0] (retorne null se não existir)
  return null;
}

const banco = [
  { id: 1, nome: "Ana Silva", email: "ana@empresa.com" },
  { id: 2, nome: "Admin", email: "admin@empresa.com" },
];

const q1 = construirQuerySegura("ana@empresa.com");
const q2 = construirQuerySegura("admin@empresa.com' OR '1'='1");

const u1 = executarConsultaSimulada(q1, banco);
const u2 = executarConsultaSimulada(q2, banco);

console.log("Consulta legitima:", u1 ? u1.nome : "NENHUM_USUARIO");
console.log("Ataque SQLi bloqueado:", u2 ? u2.nome : "NENHUM_USUARIO");
