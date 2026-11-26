// Exercício 19 — Reverse Proxy / Roteamento de Upstream
function rotearRequisicao(url) {
  // TODO: Retorne "auth:4001" para /api/auth*, "pagamentos:4002" para /api/pagamentos* e "frontend:3000" no restante
  return "";
}

for (const rota of ["/api/auth/login", "/api/pagamentos/pix", "/sobre"]) {
  console.log(`${rota} -> ${rotearRequisicao(rota)}`);
}
