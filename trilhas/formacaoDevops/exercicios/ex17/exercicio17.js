// Exercício 17 — Configuração de Nginx Reverse Proxy
function gerarNginxLocations(rotas) {
  // TODO: Para cada rota { prefixo, upstream }, gere o bloco location com proxy_pass e proxy_set_header X-Real-IP $remote_addr;
  return "";
}

const rotas = [
  { prefixo: "/api/users", upstream: "http://users-svc:3001" },
  { prefixo: "/api/orders", upstream: "http://orders-svc:3002" },
];

console.log(gerarNginxLocations(rotas));
