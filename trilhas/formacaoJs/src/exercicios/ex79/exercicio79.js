// Exercício 79 — Criando e Encadeando Promise (resolve, reject, .then, .catch)

function buscarPedido(id) {
  // TODO 1: Retorne uma new Promise que após 10ms resolve { id, cliente: "Carla", subtotal: 200 } se id > 0
  // ou chama reject(new Error("ID de pedido invalido"))
}

function aplicarDescontoVip(pedido) {
  // TODO 2: Retorne um novo objeto com totalFinal aplicando 15% de desconto sobre subtotal
}

// TODO 3: Encadeie o caso de sucesso (id 101), em seguida o caso de falha (id -5) com .catch e finalize com .finally
