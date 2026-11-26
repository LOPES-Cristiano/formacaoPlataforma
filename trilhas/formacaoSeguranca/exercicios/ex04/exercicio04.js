// Exercício 04 — Autenticação (401 Unauthorized) vs Autorização (403 Forbidden) e Menor Privilégio
function verificarAcessoRota(usuario, roleNecessaria) {
  // TODO:
  // 1. Se !usuario || !usuario.autenticado -> { status: 401, motivo: "NAO_AUTENTICADO" }
  // 2. Se usuario.role !== roleNecessaria -> { status: 403, motivo: "SEM_PERMISSAO" }
  // 3. Caso contrário -> { status: 200, motivo: "ACESSO_PERMITIDO" }
  return { status: 0, motivo: "" };
}

const testes = [
  { rotulo: "Visitante sem token", usuario: { autenticado: false, role: null } },
  { rotulo: "Usuario leitor em /admin", usuario: { autenticado: true, role: "leitor" } },
  { rotulo: "Usuario admin em /admin", usuario: { autenticado: true, role: "admin" } },
];

for (const t of testes) {
  const res = verificarAcessoRota(t.usuario, "admin");
  console.log(`${t.rotulo} -> ${res.status} ${res.motivo}`);
}
