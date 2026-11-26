// Exercício 84 — Desafio Final Node.js: Mini-Motor de Pedidos, Estoque e Auditoria

class PedidoError extends Error {
  constructor(codigo, mensagem) {
    super(mensagem);
    this.name = "PedidoError";
    this.codigo = codigo;
  }
}

class MotorPedidos {
  #estoque = new Map();
  #recibos = [];
  #auditoria = [];

  constructor(catalogoInicial) {
    // TODO 1: Popule this.#estoque clonando cada item do catálogo indexado por item.sku
  }

  async processarPedido({ id, cliente, sku, qtd }) {
    // TODO 2: Valide assincronamente qtd, SKU e saldo; dê baixa no estoque e gere recibo congelado (Object.freeze)
  }

  async processarLote(pedidos) {
    // TODO 3: Processe todos os pedidos com try/catch gravando logs em #auditoria sem abortar o lote
  }

  imprimirRelatorio() {
    // TODO 4: Imprima a trilha de auditoria, o resumo financeiro (.reduce) e o estoque final
  }
}

const catalogo = [
  { sku: "NB-PRO", nome: "Notebook Pro", preco: 4500, saldo: 2 },
  { sku: "KB-MEC", nome: "Teclado Mecanico", preco: 350, saldo: 5 },
];

const lotePedidos = [
  { id: 101, cliente: "Alice", sku: "NB-PRO", qtd: 1 },
  { id: 102, cliente: "Bruno", sku: "NB-PRO", qtd: 2 },
  { id: 103, cliente: "Carla", sku: "KB-MEC", qtd: 3 },
  { id: 104, cliente: "Davi", sku: "SKU-999", qtd: 1 },
  { id: 105, cliente: "Elena", sku: "KB-MEC", qtd: 0 },
];

async function executar() {
  const motor = new MotorPedidos(catalogo);
  await motor.processarLote(lotePedidos);
  motor.imprimirRelatorio();
}

executar();
