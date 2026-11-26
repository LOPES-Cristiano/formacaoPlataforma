// Exercício 32 — Controle de Acesso Baseado em Papéis (RBAC)
const MATRIZ = {
  viewer: ["relatorios:ler"],
  editor: ["relatorios:ler", "relatorios:editar"],
  admin: ["*"],
};

function autorizar(usuario, permissao, matriz = MATRIZ) {
  // TODO: Implemente verificação RBAC com Default Deny e suporte a wildcard "*"
  return false;
}

const testes = [
  ["viewer ler relatorio", { role: "viewer" }, "relatorios:ler"],
  ["viewer deletar usuario", { role: "viewer" }, "usuarios:deletar"],
  ["admin deletar usuario", { role: "admin" }, "usuarios:deletar"],
  ["guest ler relatorio", { role: "guest" }, "relatorios:ler"],
];

for (const [desc, user, perm] of testes) {
  console.log(`${desc}: ${autorizar(user, perm) ? "PERMITIDO" : "NEGADO"}`);
}
