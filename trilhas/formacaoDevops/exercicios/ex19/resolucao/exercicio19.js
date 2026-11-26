function rotearRequisicao(url) {
  if (url.startsWith("/api/auth")) return "auth:4001";
  if (url.startsWith("/api/pagamentos")) return "pagamentos:4002";
  return "frontend:3000";
}

for (const rota of ["/api/auth/login", "/api/pagamentos/pix", "/sobre"]) {
  console.log(`${rota} -> ${rotearRequisicao(rota)}`);
}
