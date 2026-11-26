// Exercício 22 — Desafio Caça-Bugs — Auditando um Checkout Cheio de Coerções Silenciosas
const precoUnitarioInput = "49.90";
const quantidadeInput = "2";
const fretePadraoInput = "15.00";
const cupomInput = "CUPOM_EXPIRADO";
const itensEmbalagemPresente = [];

// 🐛 BUG 1: Objeto wrapper new Boolean(false) é truthy e está dando frete grátis indevido!
const freteGratis = new Boolean(false);

// 🐛 BUG 2: descontoConvertido === NaN é sempre false e contamina o pedido com NaN!
const descontoConvertido = Number(cupomInput);
let descontoReais = 0;
if (descontoConvertido === NaN) {
  descontoReais = 0;
} else {
  descontoReais = descontoConvertido;
}

// 🐛 BUG 3: Array vazio [] é truthy e está cobrando R$ 5.00 sem nenhum item para presente!
let taxaPresenteReais = 0;
if (itensEmbalagemPresente) {
  taxaPresenteReais = 5;
}

// 🐛 BUG 4: Strings somadas com '+' concatenam e ponto flutuante perde precisão!
// TODO: Corrija os 4 bugs acima, opere em centavos inteiros e exiba o relatório de 4 linhas do README.
const freteCobrado = freteGratis ? 0 : fretePadraoInput;
const subtotal = precoUnitarioInput * quantidadeInput;
const total = subtotal + freteCobrado + taxaPresenteReais - descontoReais;

console.log("Subtotal itens: R$", subtotal);
console.log("Frete cobrado: R$", freteCobrado);
console.log("Taxa presente: R$", taxaPresenteReais);
console.log("Total auditado: R$", total);
