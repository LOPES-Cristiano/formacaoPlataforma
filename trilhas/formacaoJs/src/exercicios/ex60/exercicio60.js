// Exercício 60 — Desafio Final Avançado: Mini-Motor de Regras

const regras = [
  {
    nome: 'Desconto VIP 15%',
    condicao: (pedido) => pedido.vip === true,
    acao: (pedido) => ({ ...pedido, total: pedido.total * 0.85 })
  },
  {
    nome: 'Frete Grátis acima de R$ 500',
    condicao: (pedido) => pedido.subtotal > 500,
    acao: (pedido) => ({ ...pedido, frete: 0 })
  },
  {
    nome: 'Bônus Primeira Compra (-R$ 30)',
    condicao: (pedido) => pedido.primeiraCompra === true,
    acao: (pedido) => ({ ...pedido, total: Math.max(0, pedido.total - 30) })
  }
];

function executarRegras(pedidoInicial, listaRegras) {
  // TODO: Percorra listaRegras, verifique condicao(estadoAtual),
  // aplique acao(estadoAtual) e registre o nome da regra em aplicadas[].
  return { resultado: pedidoInicial, aplicadas: [] };
}

const pedido = { id: 101, subtotal: 600, total: 600, frete: 25, vip: true, primeiraCompra: false };
console.log(executarRegras(pedido, regras));
