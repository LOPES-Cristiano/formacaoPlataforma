// Exercício 14 — Corrigindo IDOR (BOLA)
const pedidos = [
  { id: 101, ownerId: "u1", total: 250 },
  { id: 102, ownerId: "u2", total: 980 },
];

function obterPedido(usuario, pedidoId) {
  const pedido = pedidos.find((p) => p.id === pedidoId);
  if (!pedido) return "404 NOT_FOUND";
  // TODO: Bloqueie com "403 FORBIDDEN" se pedido.ownerId !== usuario.id e usuario.role !== "admin"
  return "200 OK";
}

console.log("Dono acessando proprio pedido:", obterPedido({ id: "u1", role: "user" }, 101));
console.log("Outro usuario tentando IDOR:", obterPedido({ id: "u1", role: "user" }, 102));
console.log("Admin acessando pedido:", obterPedido({ id: "adm", role: "admin" }, 102));
