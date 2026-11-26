// Exercício 74 — Criando Classes de Erro de Domínio

class ValidacaoError extends Error {
  // TODO 1: Implemente constructor(campo, mensagem) com statusHttp = 400
}

class ConflitoEstoqueError extends Error {
  // TODO 2: Implemente constructor(sku, disponivel, solicitado) com statusHttp = 409
}

function reservarPedido({ sku, qtd }, disponivel) {
  // TODO 3: Valide sku, qtd e estoque lançando os erros de domínio correspondentes
}

const tentativas = [
  { sku: "", qtd: 2 },
  { sku: "NOTE-01", qtd: 0 },
  { sku: "NOTE-01", qtd: 8 },
  { sku: "NOTE-01", qtd: 3 },
];

// TODO 4: Percorra tentativas tratando cada tipo de erro com instanceof (disponivel = 5)
